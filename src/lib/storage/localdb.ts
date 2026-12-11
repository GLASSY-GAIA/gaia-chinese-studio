import { STORAGE_NS as NS } from "@/config/storageNs";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import { DB_NAMES, LEGACY_DB_NAMES, openExisting } from "./migrate";
import { mergeWorkspaceDumps, type WorkspaceDump } from "./sharedMigration";
import { scoped, WORKSPACES, type WorkspaceId } from "../workspace/workspace";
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
const MIGRATED = "migratedShared:v1";
let dbp: Promise<IDBPDatabase<UserDB>> | null = null;

/**
 * GAIA STUDIO's database, shared by every workspace. On first use it merges in what each workspace
 * kept in its own database before (and, for vi, the pre-workspace "glassy-gaia" one).
 */
export function userDb() {
  if (!dbp) dbp = openUserDb().then(async (db) => {
    if (typeof indexedDB !== "undefined" && !(await db.get("kv", MIGRATED))) {
      try {
        const n = await migrateWorkspacesToShared(db);
        if (n) console.info(`[gaia-studio] merged ${n} records from the per-workspace databases`);
        await db.put("kv", new Date().toISOString(), MIGRATED);
      } catch (err) {
        // Old databases are untouched; the merge runs again on the next visit.
        console.warn("[gaia-studio] shared-data migration failed", err);
      }
    }
    return db;
  });
  return dbp;
}

const SOURCE_STORES = ["content_items", "content_sentences", "saved_items", "speaking_attempts", "xp_events", "tts_assets", "media_blobs", "kv"] as const;

/** Every record of the stores we merge, kv with its keys. */
async function dumpDatabase(db: IDBDatabase, ws: WorkspaceId): Promise<WorkspaceDump> {
  const read = (name: string) =>
    new Promise<Array<{ key: IDBValidKey; value: unknown }>>((resolve, reject) => {
      if (!db.objectStoreNames.contains(name)) return resolve([]);
      const out: Array<{ key: IDBValidKey; value: unknown }> = [];
      const cur = db.transaction(name, "readonly").objectStore(name).openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (!c) return resolve(out);
        out.push({ key: c.primaryKey, value: c.value });
        c.continue();
      };
      cur.onerror = () => reject(cur.error);
    });
  const [content, sentences, saved, attempts, xp, tts, media, kvRows] = await Promise.all(SOURCE_STORES.map(read));
  const v = <T,>(rows: Array<{ value: unknown }>) => rows.map((r) => r.value as T);
  return {
    ws,
    content: v(content),
    sentences: v(sentences),
    saved: v(saved),
    attempts: v(attempts),
    xp: v(xp),
    tts: v(tts),
    media: v(media),
    kv: kvRows.filter((r) => typeof r.key === "string").map((r) => ({ key: r.key as string, value: r.value })),
  };
}

/** Merge each workspace's old database into the shared one. Returns the number of records written. */
async function migrateWorkspacesToShared(db: IDBPDatabase<UserDB>): Promise<number> {
  const dumps: WorkspaceDump[] = [];
  // vi first: it is the original workspace, so its copy of a shared lesson is the one kept.
  for (const ws of ["vi", ...WORKSPACES.filter((w) => w !== "vi")] as WorkspaceId[]) {
    let src = await openExisting(scoped(`${NS}_db`, ws));
    if (!src && ws === "vi") src = await openExisting(LEGACY_DB_NAMES.user);
    if (!src) continue;
    try {
      dumps.push(await dumpDatabase(src, ws));
    } finally {
      src.close();
    }
  }
  if (!dumps.length) return 0;
  const m = mergeWorkspaceDumps(dumps);
  let n = 0;
  const put = async <S extends "content_items" | "content_sentences" | "saved_items" | "speaking_attempts" | "xp_events" | "tts_assets" | "media_blobs">(store: S, rows: unknown[]) => {
    for (let i = 0; i < rows.length; i += 1000) {
      const tx = db.transaction(store, "readwrite");
      for (const r of rows.slice(i, i + 1000)) void tx.store.put(r as never);
      await tx.done;
    }
    n += rows.length;
  };
  await put("content_items", m.content);
  await put("content_sentences", m.sentences);
  await put("saved_items", m.saved);
  await put("speaking_attempts", m.attempts);
  await put("xp_events", m.xp);
  await put("tts_assets", m.tts);
  await put("media_blobs", m.media);
  const tx = db.transaction("kv", "readwrite");
  for (const { key, value } of m.kv) void tx.store.put(value, key);
  await tx.done;
  return n + m.kv.length;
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

/** Settings stay per workspace (the database is shared): "settings" in vi, "en:settings" in en… */
export const KV_SETTINGS = scoped("settings");
export const KV_STATS = "stats";
export type { UserSettings, UserStats };

/** Keep the TTS cache bounded (least recently used first: createdAt is refreshed on every replay). */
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
