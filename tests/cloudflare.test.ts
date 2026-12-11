import { describe, expect, it } from "vitest";
import { buildSsml, runEdgeSession, splitBinaryFrame, type SocketLike } from "@/lib/providers/tts/edge-workers";
import { publicFileExists, readPublicFile } from "@/lib/server/public-file";
import { lookupCoreTerms } from "@/lib/dictionary/core-server";
import { POST as segment } from "@/app/api/segment/route";
import { GET as gardenImages } from "@/app/api/garden-images/route";

/** A scripted stand-in for a Workers WebSocket: replies like the Edge service once SSML arrives. */
class FakeSocket implements SocketLike {
  sent: string[] = [];
  closed = false;
  private on: Record<string, ((ev: never) => void)[]> = {};
  constructor(private readonly script: (Array<string | ArrayBuffer>) | "close-early") {}
  accept() {}
  addEventListener(type: string, fn: (ev: never) => void) {
    (this.on[type] ??= []).push(fn);
  }
  private emit(type: string, ev: unknown) {
    for (const fn of this.on[type] ?? []) fn(ev as never);
  }
  send(data: string) {
    this.sent.push(data);
    if (!data.includes("Path:ssml")) return;
    queueMicrotask(() => {
      if (this.script === "close-early") return this.emit("close", {});
      for (const d of this.script) this.emit("message", { data: d });
    });
  }
  close() {
    this.closed = true;
  }
}

function binaryFrame(header: string, body: number[]): ArrayBuffer {
  const h = new TextEncoder().encode(header);
  const out = new Uint8Array(2 + h.length + body.length);
  out[0] = h.length >> 8;
  out[1] = h.length & 0xff;
  out.set(h, 2);
  out.set(body, 2 + h.length);
  return out.buffer;
}

describe("Edge TTS over a Workers WebSocket", () => {
  it("escapes the text and sets voice + prosody in the SSML", () => {
    const ssml = buildSsml("你<好>&", "zh-CN-XiaoxiaoNeural", "+5%", "-2%");
    expect(ssml).toContain('<voice name="zh-CN-XiaoxiaoNeural">');
    expect(ssml).toContain('pitch="-2%" rate="+5%"');
    expect(ssml).toContain("你&lt;好&gt;&amp;");
  });

  it("splits a binary frame into header and audio payload", () => {
    const { header, body } = splitBinaryFrame(binaryFrame("X-RequestId:1\r\nPath:audio\r\n", [1, 2, 3]));
    expect(header).toContain("Path:audio");
    expect([...body]).toEqual([1, 2, 3]);
  });

  it("collects audio and word-boundary metadata until turn.end, then closes", async () => {
    const meta = JSON.stringify({ Metadata: [{ Type: "WordBoundary", Data: { Offset: 1_000_000, text: { Text: "你好" } } }] });
    const ws = new FakeSocket([
      "X-RequestId:1\r\nPath:turn.start\r\n\r\n{}",
      `X-RequestId:1\r\nPath:audio.metadata\r\n\r\n${meta}`,
      binaryFrame("X-RequestId:1\r\nPath:audio\r\n", [9, 8]),
      binaryFrame("X-RequestId:1\r\nPath:audio\r\n", [7]),
      "X-RequestId:1\r\nPath:turn.end\r\n\r\n{}",
    ]);
    const frames = await runEdgeSession(ws, buildSsml("你好", "v", "+0%", "+0%"), 2000);
    expect(ws.sent[0]).toContain("Path:speech.config");
    expect(ws.sent[0]).toContain("audio-24khz-48kbitrate-mono-mp3");
    expect(ws.sent[1]).toContain("Path:ssml");
    expect(frames.audio.map((a) => [...a])).toEqual([[9, 8], [7]]);
    expect(frames.metadata).toEqual([meta]);
    expect(ws.closed).toBe(true);
  });

  it("fails (so the fallback chain moves on) when the socket closes without audio", async () => {
    await expect(runEdgeSession(new FakeSocket("close-early"), "<speak/>", 2000)).rejects.toThrow(/closed before audio/);
  });
});

describe("server reads of public/ (Node path; Workers use the ASSETS binding)", () => {
  it("reads and probes files under public/", async () => {
    expect(await readPublicFile("dictionaries/zh-vi-core/manifest.json")).toContain('"shardCount"');
    expect(await publicFileExists("images/garden/README.md")).toBe(true);
    expect(await readPublicFile("nope/missing.json")).toBeNull();
    expect(await publicFileExists("nope/missing.json")).toBe(false);
  });

  it("zh-vi-core lookups still resolve through the shared reader", async () => {
    const { terms } = await lookupCoreTerms(["学习"]);
    expect(terms["学习"]).not.toBe(0);
  });

  it("garden-images lists only presets that exist", async () => {
    expect(await (await gardenImages()).json()).toEqual({});
  });
});

describe("/api/segment", () => {
  it("segments with native jieba where it can load", async () => {
    const res = await segment(new Request("http://x/api/segment", { method: "POST", body: JSON.stringify({ texts: ["我喜欢学习中文"] }) }));
    expect(res.status).toBe(200);
    const json = (await res.json()) as { words: string[][] };
    expect(json.words[0].join("")).toBe("我喜欢学习中文");
  });
});
