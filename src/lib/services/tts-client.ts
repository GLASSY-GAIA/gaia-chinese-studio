import { sanitizeForTts } from "../nlp/text";
import { type TTSMark, type TTSRequest, voiceConfigHash } from "../providers/tts/types";
import { pruneTtsCache, type TTSAssetRecord, userDb } from "../storage/localdb";

/**
 * Fetches sentence audio from /api/tts ("Máy chủ TTS": Azure or Edge zh-CN neural voices), caching
 * it in IndexedDB (local mirror of the tts_assets table) keyed by hash(text + voice config).
 * Failures are thrown, never cached: the player then falls back to the device's zh-CN voice.
 */

export interface SentenceAudio {
  hash: string;
  blob: Blob;
  durationMs: number;
  marks: TTSMark[];
  provider: string;
}

const inflight = new Map<string, Promise<SentenceAudio>>();
/** Bumped when providers change so old cached audio (e.g. the Phase 1 hummed mock) is not reused. */
const CACHE_NS = "zh-neural-v2";

export class TtsUnavailableError extends Error {}

function toAudio(rec: TTSAssetRecord): SentenceAudio {
  return {
    hash: rec.hash,
    blob: new Blob([rec.audio], { type: rec.mimeType }),
    durationMs: rec.durationMs,
    marks: rec.marks,
    provider: rec.provider,
  };
}

async function synthesizeRemote(req: TTSRequest): Promise<Omit<TTSAssetRecord, "hash" | "createdAt">> {
  const res = await fetch("/api/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...req, text: req.text }),
  });
  if (!res.ok) throw new TtsUnavailableError(`tts ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("audio/")) throw new TtsUnavailableError(`tts returned ${type}`);
  const audio = await res.arrayBuffer();
  if (audio.byteLength === 0) throw new TtsUnavailableError("tts returned empty audio");
  let marks: TTSMark[] = [];
  try {
    marks = JSON.parse(res.headers.get("x-tts-marks") ?? "[]");
  } catch {
    /* ignore */
  }
  return {
    audio,
    mimeType: res.headers.get("content-type") ?? "audio/wav",
    durationMs: Number(res.headers.get("x-tts-duration-ms") ?? 0),
    marks,
    provider: res.headers.get("x-tts-provider") ?? "remote",
  };
}

export async function getSentenceAudio(req: TTSRequest): Promise<SentenceAudio> {
  if (!sanitizeForTts(req.text)) throw new TtsUnavailableError("no Mandarin text");
  const hash = voiceConfigHash(req.text, req.voice, CACHE_NS);
  const existing = inflight.get(hash);
  if (existing) return existing;
  const p = (async () => {
    const db = await userDb();
    const cached = await db.get("tts_assets", hash);
    if (cached && cached.audio.byteLength > 0 && cached.provider !== "mock") return toAudio(cached);
    const out = await synthesizeRemote(req);
    const rec: TTSAssetRecord = { ...out, hash, createdAt: Date.now() };
    await db.put("tts_assets", rec);
    void pruneTtsCache();
    return toAudio(rec);
  })();
  inflight.set(hash, p);
  try {
    return await p;
  } finally {
    inflight.delete(hash);
  }
}
