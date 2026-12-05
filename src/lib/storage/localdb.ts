import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import type { ContentItem, ContentSentence, SavedItem, UserSettings, UserStats } from "../types/domain";

/**
 * Local-first user data (IndexedDB). Mirrors the Supabase tables so the
 * SupabaseRepository can sync the same shapes when configured.
 */

export interface TTSAssetRecord {
  hash: string;
  audio: ArrayBuffer;
  mimeType: string;
  durationMs: number;
  marks: Array<{ charIndex: number; timeMs: number }>;
  provider: string;
  createdAt: number;
}

interface UserDB extends DBSchema {
  content_items: { key: string; value: ContentItem; indexes: { updatedAt: string } };
  content_sentences: { key: string; value: ContentSentence; indexes: { contentId: string; byContentSeq: [string, number] } };
  saved_items: { key: string; value: SavedItem; indexes: { sentenceId: string; createdAt: string } };
  tts_assets: { key: string; value: TTSAssetRecord; indexes: { createdAt: number } };
  kv: { key: string; value: unknown };
}

const NAME = "glassy-gaia";
let dbp: Promise<IDBPDatabase<UserDB>> | null = null;

export function userDb() {
  if (!dbp)
    dbp = openDB<UserDB>(NAME, 1, {
      upgrade(db) {
        const ci = db.createObjectStore("content_items", { keyPath: "id" });
        ci.createIndex("updatedAt", "updatedAt");
        const cs = db.createObjectStore("content_sentences", { keyPath: "id" });
        cs.createIndex("contentId", "contentId");
        cs.createIndex("byContentSeq", ["contentId", "seqIndex"]);
        const si = db.createObjectStore("saved_items", { keyPath: "id" });
        si.createIndex("sentenceId", "sentenceId");
        si.createIndex("createdAt", "createdAt");
        const tts = db.createObjectStore("tts_assets", { keyPath: "hash" });
        tts.createIndex("createdAt", "createdAt");
        db.createObjectStore("kv");
      },
    });
  return dbp;
}

export const kv = {
  async get<T>(key: string): Promise<T | undefined> {
    return (await (await userDb()).get("kv", key)) as T | undefined;
  },
  async set<T>(key: string, value: T): Promise<void> {
    await (await userDb()).put("kv", value, key);
  },
};

export const KV_SETTINGS = "settings";
export const KV_STATS = "stats";
export type { UserSettings, UserStats };

/** Keep the TTS cache bounded (LRU by creation time). */
export async function pruneTtsCache(max = 800) {
  const db = await userDb();
  const count = await db.count("tts_assets");
  if (count <= max) return;
  const tx = db.transaction("tts_assets", "readwrite");
  let cursor = await tx.store.index("createdAt").openCursor();
  let toDelete = count - max;
  while (cursor && toDelete > 0) {
    await cursor.delete();
    toDelete--;
    cursor = await cursor.continue();
  }
  await tx.done;
}
