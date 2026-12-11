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
/** In-memory LRU in front of IndexedDB: replaying or stepping back to a sentence costs no disk read. */
const MEMORY_MAX = 60;
const memory = new Map<string, SentenceAudio>();
function remember(a: SentenceAudio): SentenceAudio {
  memory.delete(a.hash);
  memory.set(a.hash, a);
  while (memory.size > MEMORY_MAX) memory.delete(memory.keys().next().value!);
  return a;
}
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

export async function synthesizeRemote(req: TTSRequest): Promise<Omit<TTSAssetRecord, "hash" | "createdAt">> {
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
  const hot = memory.get(hash);
  if (hot) {
    // Most recently used goes to the end of the Map (the eviction order).
    memory.delete(hash);
    memory.set(hash, hot);
    return hot;
  }
  const p = (async () => {
    const db = await userDb();
    const cached = await db.get("tts_assets", hash);
    if (cached && cached.audio.byteLength > 0 && cached.provider !== "mock") {
      // Least-recently-used pruning: a replayed sentence counts as fresh.
      void db.put("tts_assets", { ...cached, createdAt: Date.now() }).catch(() => undefined);
      return remember(toAudio(cached));
    }
    const out = await synthesizeRemote(req);
    const rec: TTSAssetRecord = { ...out, hash, createdAt: Date.now() };
    await db.put("tts_assets", rec);
    void pruneTtsCache();
    return remember(toAudio(rec));
  })();
  inflight.set(hash, p);
  try {
    return await p;
  } finally {
    inflight.delete(hash);
  }
}
// ── Decoded sentences, ready to start in the same task ─────────────────────────────────────────
// Sentences are decoded once (decodeAudioData on the shared engine's context, at the device's own
// rate, so there is no forced low sample rate and no second resample) and kept as AudioBuffers:
// ▶ / R / Space on a prefetched sentence starts an AudioBufferSourceNode with no await at all.

export interface DecodedSentence {
  audio: SentenceAudio;
  buffer: AudioBuffer;
}

/** At most 250 sentences, and at most ~6 minutes of decoded audio (about 70 MB at 48 kHz). */
const DECODED_MAX = 250;
const DECODED_MAX_SECONDS = 360;
const decoded = new Map<string, DecodedSentence>();
const decoding = new Map<string, Promise<DecodedSentence>>();
let decodedSeconds = 0;

export const sentenceKey = (req: TTSRequest) => voiceConfigHash(req.text, req.voice, CACHE_NS);

function keepDecoded(hash: string, d: DecodedSentence) {
  const old = decoded.get(hash);
  if (old) {
    decoded.delete(hash);
    decodedSeconds -= old.buffer.duration;
  }
  decoded.set(hash, d);
  decodedSeconds += d.buffer.duration;
  while (decoded.size > DECODED_MAX || (decodedSeconds > DECODED_MAX_SECONDS && decoded.size > 1)) {
    const [k, v] = decoded.entries().next().value!;
    decoded.delete(k);
    decodedSeconds -= v.buffer.duration;
  }
}

/** A decoded sentence that can start right now (synchronous; refreshes its LRU place). */
export function peekDecodedSentence(req: TTSRequest): DecodedSentence | undefined {
  if (!sanitizeForTts(req.text)) return undefined;
  const hash = sentenceKey(req);
  const hit = decoded.get(hash);
  if (hit) {
    decoded.delete(hash);
    decoded.set(hash, hit);
  }
  return hit;
}

/** True while this sentence is being fetched or decoded (a prefetch already asked for it). */
export function sentenceInFlight(req: TTSRequest): boolean {
  const hash = sentenceKey(req);
  return decoding.has(hash) || inflight.has(hash);
}

/** Fetch (memory → IndexedDB → /api/tts) and decode a sentence on `ctx`, once. */
export function getDecodedSentence(req: TTSRequest, ctx: BaseAudioContext): Promise<DecodedSentence> {
  const hot = peekDecodedSentence(req);
  if (hot) return Promise.resolve(hot);
  const hash = sentenceKey(req);
  const pending = decoding.get(hash);
  if (pending) return pending;
  const p = (async () => {
    const audio = await getSentenceAudio(req);
    const buffer = await ctx.decodeAudioData(await audio.blob.arrayBuffer());
    if (!buffer.duration) throw new TtsUnavailableError("empty audio");
    const d = { audio, buffer };
    keepDecoded(hash, d);
    return d;
  })();
  decoding.set(hash, p);
  void p.finally(() => decoding.delete(hash)).catch(() => undefined);
  return p;
}

// Background prefetch: the newest request list replaces the queue; two downloads at a time.
const PREFETCH_CONCURRENCY = 2;
let prefetchQueue: TTSRequest[] = [];
let prefetchRunning = 0;
let prefetchCtx: BaseAudioContext | null = null;

function pumpPrefetch() {
  while (prefetchRunning < PREFETCH_CONCURRENCY && prefetchQueue.length && prefetchCtx) {
    const req = prefetchQueue.shift()!;
    if (peekDecodedSentence(req)) continue;
    prefetchRunning++;
    void getDecodedSentence(req, prefetchCtx)
      .catch(() => undefined)
      .finally(() => {
        prefetchRunning--;
        pumpPrefetch();
      });
  }
}

/** Fetch and decode these sentences in the background, in order (current first), two at a time. */
export function prefetchSentences(reqs: TTSRequest[], ctx: BaseAudioContext) {
  prefetchCtx = ctx;
  prefetchQueue = reqs.filter((r) => sanitizeForTts(r.text) && !decoded.has(sentenceKey(r)));
  pumpPrefetch();
}

/** Test hook. */
export function _resetDecodedSentences() {
  decoded.clear();
  decoding.clear();
  decodedSeconds = 0;
  prefetchQueue = [];
  prefetchRunning = 0;
}
