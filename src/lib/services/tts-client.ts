import { MockTTSProvider } from "../providers/tts/mock";
import { type TTSMark, type TTSRequest, voiceConfigHash } from "../providers/tts/types";
import { pruneTtsCache, type TTSAssetRecord, userDb } from "../storage/localdb";

/**
 * Fetches sentence audio from /api/tts, caching it in IndexedDB (local mirror
 * of the tts_assets table) keyed by hash(text + voice config). Falls back to
 * synthesizing in the browser with the same deterministic mock.
 */

export interface SentenceAudio {
  hash: string;
  blob: Blob;
  durationMs: number;
  marks: TTSMark[];
  provider: string;
}

const inflight = new Map<string, Promise<SentenceAudio>>();
const localMock = new MockTTSProvider();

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
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error(`tts ${res.status}`);
  const audio = await res.arrayBuffer();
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
  const hash = voiceConfigHash(req.text, req.voice, "default");
  const existing = inflight.get(hash);
  if (existing) return existing;
  const p = (async () => {
    const db = await userDb();
    const cached = await db.get("tts_assets", hash);
    if (cached) return toAudio(cached);
    let out: Omit<TTSAssetRecord, "hash" | "createdAt">;
    try {
      out = await synthesizeRemote(req);
    } catch {
      const r = await localMock.synthesize(req);
      out = { audio: r.audio, mimeType: r.mimeType, durationMs: r.durationMs, marks: r.marks, provider: r.provider };
    }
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
