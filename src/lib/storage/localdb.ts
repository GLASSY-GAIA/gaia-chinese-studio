import { type DBSchema, type IDBPDatabase, openDB, unwrap } from "idb";
import { DB_NAMES, LEGACY_DB_NAMES, migrateFromLegacy } from "./migrate";
import type { ContentItem, ContentSentence, SavedItem, SpeakingAttempt, UserSettings, UserStats, XpEventRecord } from "../types/domain";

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

/** An uploaded video kept in the browser. Saved clips reference it by time range; it is never copied. */
export interface MediaBlobRecord {
  contentId: string;
  blob: Blob;
  name: string;
  mime: string;
  size: number;
  createdAt: number;
}

interface UserDB extends DBSchema {
  content_items: { key: string; value: ContentItem; indexes: { updatedAt: string } };
  content_sentences: { key: string; value: ContentSentence; indexes: { contentId: string; byContentSeq: [string, number] } };
  saved_items: { key: string; value: SavedItem; indexes: { sentenceId: string; createdAt: string } };
  tts_assets: { key: string; value: TTSAssetRecord; indexes: { createdAt: number } };
  kv: { key: string; value: unknown };
  speaking_attempts: { key: string; value: SpeakingAttempt; indexes: { dayKey: string; sentenceKey: string } };
  xp_events: { key: string; value: XpEventRecord; indexes: { dayKey: string } };
  media_blobs: { key: string; value: MediaBlobRecord };
}

const NAME = DB_NAMES.user;
const MIGRATED = "migratedFrom:glassy-gaia";
let dbp: Promise<IDBPDatabase<UserDB>> | null = null;

/** GAIA STUDIO's database. On first use it copies everything over from the GAIA STUDIO one. */
export function userDb() {
  if (!dbp) dbp = openUserDb().then(async (db) => {
    if (typeof indexedDB !== "undefined" && !(await db.get("kv", MIGRATED))) {
      await migrateFromLegacy(LEGACY_DB_NAMES.user, unwrap(db) as IDBDatabase);
      await db.put("kv", new Date().toISOString(), MIGRATED);
    }
    return db;
  });
  return dbp;
}

function openUserDb() {
  return openDB<UserDB>(NAME, 3, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) createV1(db);
        if (oldVersion < 2) {
          // Phase 2: speaking attempts + XP ledger (append-only).
          const sa = db.createObjectStore("speaking_attempts", { keyPath: "id" });
          sa.createIndex("dayKey", "dayKey");
          sa.createIndex("sentenceKey", "sentenceKey");
          const xp = db.createObjectStore("xp_events", { keyPath: "id" });
          xp.createIndex("dayKey", "dayKey");
        }
        if (oldVersion < 3) {
          // Phase 3: uploaded videos (one per VIDEO content item).
          db.createObjectStore("media_blobs", { keyPath: "contentId" });
        }
      },
    });
}

function createV1(db: IDBPDatabase<UserDB>) {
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
