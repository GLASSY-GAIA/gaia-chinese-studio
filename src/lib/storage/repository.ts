import type { GardenProject } from "../garden/engine";
import type { ContentItem, ContentSentence, SavedItem, SpeakingAttempt, UserStats, XpEventRecord } from "../types/domain";
import { markDirty } from "../sync/hooks";
import { kv, userDb } from "./localdb";
import { storeSaved, storeSentence, viewSaved, viewSentence } from "./languageView";
import { activeWorkspace } from "../workspace/workspace";

/**
 * Data access contract. The app talks only to this interface:
 *  - LocalRepository: IndexedDB, works offline / without Supabase.
 *  - SupabaseRepository (./supabase-repository.ts): Postgres + RLS when configured and signed in.
 */
export interface DataRepository {
  readonly kind: "local" | "supabase";
  /** Newest first. Archived items are left out unless asked for. */
  listContent(opts?: { includeArchived?: boolean }): Promise<ContentItem[]>;
  getContent(id: string): Promise<ContentItem | undefined>;
  putContent(item: ContentItem): Promise<void>;
  deleteContent(id: string): Promise<void>;
  putSentences(sentences: ContentSentence[]): Promise<void>;
  getSentences(contentId: string): Promise<ContentSentence[]>;
  updateProgress(contentId: string, cursor: number): Promise<void>;
  listSaved(): Promise<SavedItem[]>;
  putSaved(item: SavedItem): Promise<void>;
  deleteSaved(id: string): Promise<void>;
  /** Store an uploaded video for a content item; returns the item's media_url. */
  putMedia(contentId: string, file: Blob, name: string): Promise<string>;
  /** A URL the <video> element can play, plus a cleanup callback. */
  mediaSource(item: ContentItem): Promise<{ url: string; release(): void } | null>;
  /** The original media bytes (for on-demand clip export). */
  mediaBlob(item: ContentItem): Promise<Blob | null>;
  /** Speaking history (Phase 5 analytics), oldest first. */
  listAttempts(sinceIso?: string): Promise<SpeakingAttempt[]>;
  /** XP ledger events, oldest first. */
  listXpEvents(sinceIso?: string): Promise<XpEventRecord[]>;
  /** Server-side stats row (signed in). Local mode returns null: the local ledger is the source. */
  remoteStats(): Promise<{ stats: UserStats; totalSpeakingSeconds: number } | null>;
  /** Gaia World projects. */
  listGarden(): Promise<GardenProject[]>;
  saveGarden(projects: GardenProject[]): Promise<void>;
}

export const KV_GARDEN = "garden";

/** Local media cache shared by both repositories (Supabase also keeps a copy for offline playback). */
export const localMedia = {
  async put(contentId: string, blob: Blob, name: string) {
    await (await userDb()).put("media_blobs", { contentId, blob, name, mime: blob.type, size: blob.size, createdAt: Date.now() });
  },
  async get(contentId: string): Promise<Blob | null> {
    const rec = await (await userDb()).get("media_blobs", contentId);
    if (!rec) return null;
    return rec.blob instanceof File ? rec.blob : new File([rec.blob], rec.name, { type: rec.mime });
  },
  async delete(contentId: string) {
    await (await userDb()).delete("media_blobs", contentId);
  },
};

export const LOCAL_MEDIA_PREFIX = "idb:";

export class LocalRepository implements DataRepository {
  readonly kind = "local" as const;

  async listContent(opts?: { includeArchived?: boolean }) {
    const all = await (await userDb()).getAll("content_items");
    return all.filter((c) => opts?.includeArchived || !c.archivedAt).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }
  async getContent(id: string) {
    return (await userDb()).get("content_items", id);
  }
  async putContent(item: ContentItem) {
    await (await userDb()).put("content_items", item);
    markDirty({ kind: "content", id: item.id });
  }
  async deleteContent(id: string) {
    const db = await userDb();
    const tx = db.transaction(["content_items", "content_sentences"], "readwrite");
    const idx = tx.objectStore("content_sentences").index("contentId");
    let cursor = await idx.openKeyCursor(IDBKeyRange.only(id));
    while (cursor) {
      await tx.objectStore("content_sentences").delete(cursor.primaryKey);
      cursor = await cursor.continue();
    }
    await tx.objectStore("content_items").delete(id);
    await tx.done;
    await localMedia.delete(id);
    markDirty({ kind: "deleteContent", id });
  }
  async putSentences(sentences: ContentSentence[]) {
    const db = await userDb();
    const ws = activeWorkspace();
    const tx = db.transaction("content_sentences", "readwrite");
    // Each language's translation lives side by side: write this workspace's, keep the others.
    const prev = await Promise.all(sentences.map((s) => tx.store.get(s.id)));
    for (let i = 0; i < sentences.length; i++) void tx.store.put(storeSentence(sentences[i], ws, prev[i]));
    await tx.done;
    for (const id of new Set(sentences.map((s) => s.contentId))) markDirty({ kind: "sentences", id });
  }
  async getSentences(contentId: string) {
    const db = await userDb();
    const ws = activeWorkspace();
    const rows = await db.getAllFromIndex(
      "content_sentences",
      "byContentSeq",
      IDBKeyRange.bound([contentId, 0], [contentId, Number.MAX_SAFE_INTEGER]),
    );
    return rows.map((s) => viewSentence(s, ws));
  }
  async updateProgress(contentId: string, cursor: number) {
    const db = await userDb();
    const item = await db.get("content_items", contentId);
    if (item) await db.put("content_items", { ...item, progressCursor: cursor, updatedAt: new Date().toISOString() });
    if (item) markDirty({ kind: "content", id: contentId });
  }
  async listSaved() {
    const ws = activeWorkspace();
    const all = await (await userDb()).getAll("saved_items");
    return all.map((i) => viewSaved(i, ws)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async putSaved(item: SavedItem) {
    const db = await userDb();
    const prev = await db.get("saved_items", item.id);
    await db.put("saved_items", storeSaved({ ...item, updatedAt: new Date().toISOString() }, activeWorkspace(), prev));
    markDirty({ kind: "saved", id: item.id });
  }
  async deleteSaved(id: string) {
    await (await userDb()).delete("saved_items", id);
    markDirty({ kind: "deleteSaved", id });
  }
  async putMedia(contentId: string, file: Blob, name: string) {
    await localMedia.put(contentId, file, name);
    return `${LOCAL_MEDIA_PREFIX}${contentId}`;
  }
  async mediaSource(item: ContentItem) {
    const blob = await localMedia.get(item.id);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    return { url, release: () => URL.revokeObjectURL(url) };
  }
  async mediaBlob(item: ContentItem) {
    return localMedia.get(item.id);
  }
  async listAttempts(sinceIso?: string) {
    const all = await (await userDb()).getAll("speaking_attempts");
    return all.filter((a) => !sinceIso || a.createdAt >= sinceIso).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }
  async listXpEvents(sinceIso?: string) {
    const all = await (await userDb()).getAll("xp_events");
    return all.filter((e) => !sinceIso || e.createdAt >= sinceIso).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }
  async remoteStats() {
    return null;
  }
  async listGarden() {
    return (await kv.get<GardenProject[]>(KV_GARDEN)) ?? [];
  }
  async saveGarden(projects: GardenProject[]) {
    await kv.set(KV_GARDEN, projects);
    markDirty({ kind: "garden" });
  }
}

let repo: DataRepository | null = null;
export function getRepository(): DataRepository {
  if (!repo) repo = new LocalRepository();
  return repo;
}
export function setRepository(r: DataRepository) {
  repo = r;
}

export const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
