import type { ContentItem, ContentSentence, SavedItem } from "../types/domain";
import { userDb } from "./localdb";

/**
 * Data access contract. The app talks only to this interface:
 *  - LocalRepository: IndexedDB, works offline / without Supabase.
 *  - SupabaseRepository (./supabase-repository.ts): Postgres + RLS when configured and signed in.
 */
export interface DataRepository {
  readonly kind: "local" | "supabase";
  listContent(): Promise<ContentItem[]>;
  getContent(id: string): Promise<ContentItem | undefined>;
  putContent(item: ContentItem): Promise<void>;
  deleteContent(id: string): Promise<void>;
  putSentences(sentences: ContentSentence[]): Promise<void>;
  getSentences(contentId: string): Promise<ContentSentence[]>;
  updateProgress(contentId: string, cursor: number): Promise<void>;
  listSaved(): Promise<SavedItem[]>;
  putSaved(item: SavedItem): Promise<void>;
  deleteSaved(id: string): Promise<void>;
}

export class LocalRepository implements DataRepository {
  readonly kind = "local" as const;

  async listContent() {
    const all = await (await userDb()).getAll("content_items");
    return all.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }
  async getContent(id: string) {
    return (await userDb()).get("content_items", id);
  }
  async putContent(item: ContentItem) {
    await (await userDb()).put("content_items", item);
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
  }
  async putSentences(sentences: ContentSentence[]) {
    const db = await userDb();
    const tx = db.transaction("content_sentences", "readwrite");
    for (const s of sentences) void tx.store.put(s);
    await tx.done;
  }
  async getSentences(contentId: string) {
    const db = await userDb();
    return db.getAllFromIndex(
      "content_sentences",
      "byContentSeq",
      IDBKeyRange.bound([contentId, 0], [contentId, Number.MAX_SAFE_INTEGER]),
    );
  }
  async updateProgress(contentId: string, cursor: number) {
    const db = await userDb();
    const item = await db.get("content_items", contentId);
    if (item) await db.put("content_items", { ...item, progressCursor: cursor, updatedAt: new Date().toISOString() });
  }
  async listSaved() {
    const all = await (await userDb()).getAll("saved_items");
    return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async putSaved(item: SavedItem) {
    await (await userDb()).put("saved_items", item);
  }
  async deleteSaved(id: string) {
    await (await userDb()).delete("saved_items", id);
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
