"use client";
import { type IDBPDatabase, openDB } from "idb";
import { voiceConfigHash } from "../providers/tts/types";
import type { VoiceConfig } from "../types/domain";
import { synthesizeRemote } from "./tts-client";

/**
 * Word-level pronunciation cache for the dictionary (click a word → hear it).
 *
 *   1. In-memory Map of decoded AudioBuffers: a repeat click starts playback synchronously,
 *      with no fetch, no IndexedDB read and no decode (well under 15 ms).
 *   2. IndexedDB `gaia_studio_word_tts_cache`: the encoded audio survives reloads, so a word heard
 *      yesterday only needs a decode (a few ms) today.
 *   3. /api/tts (the same neural voice as sentences), stored in both layers.
 *
 * Sentence audio keeps its own cache (tts_assets); words live apart so a long reading session
 * can't evict them.
 */

const DB_NAME = "gaia_studio_word_tts_cache";
const STORE = "audio";
const NS = "word-v1";
const MEMORY_MAX = 300;
const DISK_MAX = 3000;

interface WordAudioRecord {
  key: string;
  audio: ArrayBuffer;
  mimeType: string;
  usedAt: number;
}

let dbP: Promise<IDBPDatabase> | null = null;
function wordDb(): Promise<IDBPDatabase> {
  return (dbP ??= openDB(DB_NAME, 1, {
    upgrade(db) {
      const s = db.createObjectStore(STORE, { keyPath: "key" });
      s.createIndex("usedAt", "usedAt");
    },
  }));
}

const memory = new Map<string, AudioBuffer>();
const inflight = new Map<string, Promise<AudioBuffer>>();
/** Keys stored in IndexedDB (loaded once at startup), so a click knows at once whether disk can serve it. */
let diskKeys: Set<string> | null = null;
let diskKeysP: Promise<void> | null = null;

/** Open the word cache and read its key list in the background (idempotent). */
export function warmWordAudioDisk(): Promise<void> {
  return (diskKeysP ??= wordDb()
    .then((db) => db.getAllKeys(STORE))
    .then((keys) => {
      const set = new Set(keys.map(String));
      // Keys written before the index finished loading.
      for (const k of diskKeys ?? []) set.add(k);
      diskKeys = set;
    })
    .catch(() => {
      diskKeys ??= new Set();
    }));
}

/** true / false once the key index is loaded; undefined while it is still loading. */
export function wordAudioOnDisk(key: string): boolean | undefined {
  return diskKeys ? diskKeys.has(key) : undefined;
}

export const wordAudioKey = (text: string, voice: VoiceConfig) => voiceConfigHash(text, voice, NS);

function remember(key: string, buf: AudioBuffer) {
  memory.delete(key);
  memory.set(key, buf);
  while (memory.size > MEMORY_MAX) memory.delete(memory.keys().next().value!);
}

/** The decoded word audio if it is already in memory (the instant path), else undefined. */
export function wordAudioHot(key: string): AudioBuffer | undefined {
  const hit = memory.get(key);
  if (hit) remember(key, hit);
  return hit;
}

let prunes = 0;
async function prune(db: IDBPDatabase) {
  const n = await db.count(STORE);
  if (n <= DISK_MAX) return;
  let cur = await db.transaction(STORE, "readwrite").store.index("usedAt").openCursor();
  let drop = n - Math.floor(DISK_MAX * 0.9);
  while (cur && drop-- > 0) {
    diskKeys?.delete(String(cur.primaryKey));
    await cur.delete();
    cur = await cur.continue();
  }
}

/** Word audio, decoded: memory → IndexedDB → /api/tts. Throws when the server voice is unavailable. */
export function loadWordAudio(text: string, voice: VoiceConfig, ctx: BaseAudioContext): Promise<AudioBuffer> {
  const key = wordAudioKey(text, voice);
  const hot = wordAudioHot(key);
  if (hot) return Promise.resolve(hot);
  const running = inflight.get(key);
  if (running) return running;
  const p = (async () => {
    let rec: WordAudioRecord | undefined;
    const db = await wordDb().catch(() => null);
    try {
      rec = (await db?.get(STORE, key)) as WordAudioRecord | undefined;
    } catch {
      rec = undefined;
    }
    if (!rec || !rec.audio.byteLength) {
      const out = await synthesizeRemote({ text, voice });
      rec = { key, audio: out.audio, mimeType: out.mimeType, usedAt: Date.now() };
      if (db)
        void db
          .put(STORE, rec)
          .then((v) => {
            diskKeys?.add(key);
            return v;
          })
          .then(() => (++prunes % 50 === 0 ? prune(db) : undefined))
          .catch(() => undefined);
    } else if (db) void db.put(STORE, { ...rec, usedAt: Date.now() }).catch(() => undefined);
    // decodeAudioData detaches its input: decode a copy so the stored record stays intact.
    const buf = await ctx.decodeAudioData(rec.audio.slice(0));
    remember(key, buf);
    return buf;
  })();
  inflight.set(key, p);
  return p.finally(() => inflight.delete(key));
}

/** Test hook. */
export function _clearWordAudioMemory() {
  memory.clear();
  inflight.clear();
  diskKeys = null;
  diskKeysP = null;
}
