import { EDITION } from "@/config/appEdition";
import "server-only";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { sanitizeForTts } from "../../nlp/text";
import { alignOffsets } from "./align";
import { buildSsml, isWorkersRuntime, synthesizeEdgeOnWorkers } from "./edge-workers";
import { type ITTSProvider, type TTSMark, type TTSRequest, type TTSResult, VOICES } from "./types";
import { planVoice } from "./voices";

/**
 * Microsoft Edge "Read Aloud" neural voices (the same zh-CN voices as Azure, no API key).
 * Returns MP3 + per-word timing marks. Used whenever Azure Speech isn't configured.
 */

interface Boundary {
  offsetMs: number;
  text: string;
}

function parseMetadata(chunks: Buffer[]): Boundary[] {
  const out: Boundary[] = [];
  for (const c of chunks) {
    const s = c.toString("utf8");
    // A chunk can hold one JSON object (newer versions) or several concatenated.
    for (const part of s.split(/(?<=\})\s*(?=\{"Metadata")/)) {
      try {
        const j = JSON.parse(part) as { Metadata?: Array<{ Type: string; Data: { Offset: number; text?: { Text: string } } }> };
        for (const m of j.Metadata ?? [])
          if (m.Type === "WordBoundary" && m.Data?.text?.Text) out.push({ offsetMs: m.Data.Offset / 10_000, text: m.Data.text.Text });
      } catch {
        /* partial / non-JSON chunk */
      }
    }
  }
  return out;
}

async function collect(stream: NodeJS.ReadableStream | null, timeoutMs: number): Promise<Buffer[]> {
  if (!stream) return [];
  const chunks: Buffer[] = [];
  await new Promise<void>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("edge tts timeout")), timeoutMs);
    stream.on("data", (d: Buffer) => chunks.push(Buffer.from(d)));
    stream.on("end", () => {
      clearTimeout(t);
      resolve();
    });
    stream.on("close", () => {
      clearTimeout(t);
      resolve();
    });
    stream.on("error", (e) => {
      clearTimeout(t);
      reject(e);
    });
  });
  return chunks;
}

export function boundariesToMarks(original: string, spoken: string, boundaries: Boundary[]): TTSMark[] {
  const map = alignOffsets(original, spoken);
  const marks: TTSMark[] = [];
  let cursor = 0;
  for (const b of boundaries) {
    const at = spoken.indexOf(b.text, cursor);
    if (at < 0) continue;
    // One mark per character of the word so karaoke highlighting walks through it.
    const chars = [...b.text];
    const step = chars.length > 1 ? 60 : 0;
    let off = at;
    chars.forEach((ch, i) => {
      marks.push({ charIndex: map[off] ?? 0, timeMs: Math.round(b.offsetMs + i * step) });
      off += ch.length;
    });
    cursor = at + b.text.length;
  }
  return marks;
}

export class EdgeTTSProvider implements ITTSProvider {
  readonly id = "edge";
  listVoices() {
    return VOICES;
  }

  async synthesize(req: TTSRequest): Promise<TTSResult> {
    const spoken = sanitizeForTts(req.text);
    if (!spoken) throw new Error("nothing to speak after sanitization");
    const plan = planVoice(req.voice, "edge");
    if (isWorkersRuntime()) return this.synthesizeOnWorkers(req, spoken, plan);
    const tts = new MsEdgeTTS({ connectionTimeoutMs: 8000, synthesisTimeoutMs: 15000 });
    try {
      await tts.setMetadata(plan.voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, { wordBoundaryEnabled: true, voiceLocale: EDITION.locale });
      const { audioStream, metadataStream } = tts.toStream(spoken, { rate: plan.rate, pitch: plan.pitch });
      const [audio, meta] = await Promise.all([collect(audioStream, 20000), collect(metadataStream, 20000).catch(() => [])]);
      const buf = Buffer.concat(audio);
      if (buf.byteLength === 0) throw new Error("edge tts returned no audio");
      const boundaries = parseMetadata(meta);
      const marks = boundariesToMarks(req.text, spoken, boundaries);
      // 48 kbit/s CBR → duration from size.
      const durationMs = Math.round((buf.byteLength * 8) / 48);
      const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
      return { audio: ab, mimeType: "audio/mpeg", durationMs, marks, provider: `edge:${plan.voice}` };
    } finally {
      tts.close();
    }
  }

  /** Cloudflare Workers: same voices and output, over a fetch-upgraded WebSocket (see edge-workers.ts). */
  private async synthesizeOnWorkers(req: TTSRequest, spoken: string, plan: ReturnType<typeof planVoice>): Promise<TTSResult> {
    const frames = await synthesizeEdgeOnWorkers(buildSsml(spoken, plan.voice, plan.rate, plan.pitch));
    const size = frames.audio.reduce((n, a) => n + a.byteLength, 0);
    if (size === 0) throw new Error("edge tts returned no audio");
    const out = new Uint8Array(size);
    let at = 0;
    for (const a of frames.audio) {
      out.set(a, at);
      at += a.byteLength;
    }
    const meta = frames.metadata.map((m) => Buffer.from(m, "utf8"));
    const marks = boundariesToMarks(req.text, spoken, parseMetadata(meta));
    return { audio: out.buffer, mimeType: "audio/mpeg", durationMs: Math.round((size * 8) / 48), marks, provider: `edge:${plan.voice}` };
  }
}
