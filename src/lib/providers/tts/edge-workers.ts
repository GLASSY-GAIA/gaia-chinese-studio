import { EDITION } from "@/config/appEdition";
import "server-only";
import { MsEdgeTTS } from "msedge-tts";

/**
 * Edge "Read Aloud" synthesis over a Cloudflare Workers WebSocket.
 *
 * msedge-tts talks through the Node `ws` package, which needs raw TCP sockets that Workers don't
 * have. Workers open outbound WebSockets with `fetch(url, { headers: { Upgrade: "websocket" } })`
 * instead, so this speaks the same small protocol (speech.config → ssml → audio frames → turn.end)
 * over that socket. The signed URL (Sec-MS-GEC token) still comes from msedge-tts.
 */

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
  Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
};

/** Minimal surface of a Workers WebSocket (keeps this file free of @cloudflare/workers-types). */
export interface SocketLike {
  accept(): void;
  send(data: string): void;
  close(code?: number, reason?: string): void;
  addEventListener(type: "message", fn: (ev: { data: string | ArrayBuffer }) => void): void;
  addEventListener(type: "close" | "error", fn: (ev: unknown) => void): void;
}

/** True inside workerd (Cloudflare Workers), where Node's `ws` can't connect. */
export const isWorkersRuntime = () => typeof (globalThis as { WebSocketPair?: unknown }).WebSocketPair === "function";

export interface EdgeFrames {
  audio: Uint8Array[];
  /** Raw JSON bodies of audio.metadata messages ({"Metadata":[…]}). */
  metadata: string[];
}

const xmlEscape = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]!);

export function buildSsml(text: string, voice: string, rate: string, pitch: string) {
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${EDITION.locale}">` +
    `<voice name="${voice}"><prosody pitch="${pitch}" rate="${rate}" volume="+0%">${xmlEscape(text)}</prosody></voice></speak>`
  );
}

const reqId = () => crypto.randomUUID().replace(/-/g, "");
const stamp = () => new Date().toISOString();

/** Splits a binary frame: 2-byte big-endian header length, header text, then payload. */
export function splitBinaryFrame(buf: ArrayBuffer): { header: string; body: Uint8Array } {
  const bytes = new Uint8Array(buf);
  const len = (bytes[0] << 8) | bytes[1];
  return { header: new TextDecoder().decode(bytes.subarray(2, 2 + len)), body: bytes.subarray(2 + len) };
}

/** Runs one synthesis on an already-open socket. Exported for tests (with a fake socket). */
export function runEdgeSession(ws: SocketLike, ssml: string, timeoutMs: number): Promise<EdgeFrames> {
  const id = reqId();
  const frames: EdgeFrames = { audio: [], metadata: [] };
  return new Promise<EdgeFrames>((resolve, reject) => {
    let done = false;
    const finish = (err?: Error) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try {
        ws.close(1000, "done");
      } catch {
        /* already closed */
      }
      if (err) reject(err);
      else resolve(frames);
    };
    const timer = setTimeout(() => finish(new Error("edge tts timeout")), timeoutMs);

    ws.addEventListener("message", (ev) => {
      if (typeof ev.data === "string") {
        const sep = ev.data.indexOf("\r\n\r\n");
        const header = sep < 0 ? ev.data : ev.data.slice(0, sep);
        if (header.includes("Path:turn.end")) finish();
        else if (header.includes("Path:audio.metadata") && sep >= 0) frames.metadata.push(ev.data.slice(sep + 4));
      } else {
        const { header, body } = splitBinaryFrame(ev.data);
        if (header.includes("Path:audio") && body.byteLength) frames.audio.push(body.slice());
      }
    });
    ws.addEventListener("close", () => finish(frames.audio.length ? undefined : new Error("edge tts closed before audio")));
    ws.addEventListener("error", (e) => finish(new Error(`edge tts socket error: ${String((e as { message?: string })?.message ?? e)}`)));

    ws.accept();
    ws.send(
      `X-Timestamp:${stamp()}\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "true" },
                outputFormat: "audio-24khz-48kbitrate-mono-mp3",
              },
            },
          },
        }),
    );
    ws.send(`X-RequestId:${id}\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:${stamp()}\r\nPath:ssml\r\n\r\n${ssml}`);
  });
}

/** Opens the Edge socket with Workers' fetch-upgrade and synthesizes `ssml`. */
// getSynthUrl / _clockOffsetMs are runtime-public statics that msedge-tts types as private.
const Edge = MsEdgeTTS as unknown as { getSynthUrl(): Promise<string>; _clockOffsetMs: number };

export async function synthesizeEdgeOnWorkers(ssml: string, timeoutMs = 20000): Promise<EdgeFrames> {
  for (let attempt = 0; ; attempt++) {
    const url = (await Edge.getSynthUrl()).replace(/^wss:/, "https:");
    const res = await fetch(url, { headers: { ...HEADERS, Upgrade: "websocket" } });
    const ws = (res as Response & { webSocket?: SocketLike | null }).webSocket;
    if (ws) return runEdgeSession(ws, ssml, timeoutMs);
    // The signed token is time-based: on 403, sync to the server clock once and retry (as msedge-tts does).
    const serverTime = Date.parse(res.headers.get("date") ?? "");
    if (res.status === 403 && attempt === 0 && Number.isFinite(serverTime)) {
      Edge._clockOffsetMs = serverTime - Date.now();
      continue;
    }
    throw new Error(`edge tts handshake failed: HTTP ${res.status}`);
  }
}
