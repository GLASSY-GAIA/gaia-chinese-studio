import { type DBSchema, type IDBPDatabase, openDB, unwrap } from "idb";
import { DB_NAMES, LEGACY_DB_NAMES, migrateFromLegacy } from "../storage/migrate";
import type { CoreDictionary } from "./core";
import type { DictionaryInfo, DictionaryTag, TermMetaRecord, TermRecord } from "./types";
import { openYomitanZip, type ParseProgress } from "./yomitan/parser";

/**
 * IndexedDB-backed local dictionary cache.
 *
 * Kept in its own database so that large dictionary imports never block or
 * bloat the user-content database, and can be cleared independently.
 */

interface DictDB extends DBSchema {
  dictionaries: { key: string; value: DictionaryInfo };
  terms: {
    key: number;
    value: TermRecord;
    indexes: { term: string; dictId: string; readingKey: string };
  };
  meta: {
    key: number;
    value: TermMetaRecord;
    indexes: { term: string; dictId: string };
  };
  tags: { key: [string, string]; value: DictionaryTag; indexes: { dictId: string } };
}

export const DICT_DB_NAME = DB_NAMES.dict;
const DICT_DB_VERSION = 1;

export interface ImportProgress extends Partial<ParseProgress> {
  phase: "reading" | "parsing" | "writing" | "done";
  terms: number;
  meta: number;
}

export class DictionaryStore {
  private dbPromise: Promise<IDBPDatabase<DictDB>> | null = null;
  private dictCache: DictionaryInfo[] | null = null;
  private listeners = new Set<() => void>();

  constructor(private readonly dbName: string = DICT_DB_NAME) {}

  private db() {
    if (!this.dbPromise) {
      let fresh = false;
      this.dbPromise = openDB<DictDB>(this.dbName, DICT_DB_VERSION, {
        upgrade(db) {
          fresh = true;
          db.createObjectStore("dictionaries", { keyPath: "id" });
          const terms = db.createObjectStore("terms", { autoIncrement: true });
          terms.createIndex("term", "term");
          terms.createIndex("dictId", "dictId");
          terms.createIndex("readingKey", "readingKey");
          const meta = db.createObjectStore("meta", { autoIncrement: true });
          meta.createIndex("term", "term");
          meta.createIndex("dictId", "dictId");
          const tags = db.createObjectStore("tags", { keyPath: ["dictId", "name"] });
          tags.createIndex("dictId", "dictId");
        },
      }).then(async (db) => {
        // A brand-new GAIA STUDIO dictionary DB picks up the learner's GAIA STUDIO imports.
        if (fresh && this.dbName === DB_NAMES.dict) await migrateFromLegacy(LEGACY_DB_NAMES.dict, unwrap(db) as IDBDatabase);
        return db;
      });
    }
    return this.dbPromise;
  }

  /** Subscribe to dictionary list changes (import, delete, reorder). */
  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    this.dictCache = null;
    for (const l of this.listeners) l();
  }

  async listDictionaries(): Promise<DictionaryInfo[]> {
    if (this.dictCache) return this.dictCache;
    const db = await this.db();
    const all = await db.getAll("dictionaries");
    all.sort((a, b) => a.priority - b.priority || a.title.localeCompare(b.title));
    this.dictCache = all;
    return all;
  }

  async enabledDictionaries(): Promise<Map<string, DictionaryInfo>> {
    const list = await this.listDictionaries();
    return new Map(list.filter((d) => d.enabled).map((d) => [d.id, d]));
  }

  async updateDictionary(id: string, patch: Partial<Omit<DictionaryInfo, "id">>): Promise<void> {
    const db = await this.db();
    const cur = await db.get("dictionaries", id);
    if (!cur) return;
    await db.put("dictionaries", { ...cur, ...patch });
    this.emit();
  }

  /** Persist a new priority order (index in array becomes priority). */
  async reorder(ids: string[]): Promise<void> {
    const db = await this.db();
    const tx = db.transaction("dictionaries", "readwrite");
    await Promise.all(
      ids.map(async (id, i) => {
        const cur = await tx.store.get(id);
        if (cur) await tx.store.put({ ...cur, priority: i });
      }),
    );
    await tx.done;
    this.emit();
  }

  /**
   * Register the bundled zh-vi-core sources in the dictionary list (once per version), so they can
   * be toggled and reordered above/below imported dictionaries like any other dictionary.
   */
  async registerCore(core: CoreDictionary): Promise<void> {
    const db = await this.db();
    const existing = await db.getAll("dictionaries");
    const builtins = await core.infos(0);
    const known = new Map(existing.map((d) => [d.id, d]));
    const fresh = builtins.filter((b) => !known.has(b.id));
    const stale = builtins.filter((b) => known.has(b.id) && known.get(b.id)!.revision !== b.revision);
    if (!fresh.length && !stale.length) return;
    const tx = db.transaction("dictionaries", "readwrite");
    if (fresh.length) {
      // First time: core goes on top, previously imported dictionaries keep their order below it.
      const users = existing.filter((d) => !d.builtin).sort((a, b) => a.priority - b.priority);
      users.forEach((d, i) => void tx.store.put({ ...d, priority: builtins.length + i }));
    }
    for (const b of fresh) void tx.store.put(b);
    // Updated bundle: keep the slots the built-in sources held, but put native sources above the English
    // CC-CEDICT stand-in (older versions could have ranked it first). Imported dictionaries keep their places.
    const slots = stale.map((b) => known.get(b.id)!.priority).sort((a, b) => a - b);
    const ordered = [...stale].sort((a, b) => Number(!!a.fallbackEnglish) - Number(!!b.fallbackEnglish) || known.get(a.id)!.priority - known.get(b.id)!.priority);
    ordered.forEach((b, i) => {
      const cur = known.get(b.id)!;
      void tx.store.put({ ...b, priority: slots[i], enabled: cur.enabled, role: cur.role });
    });
    await tx.done;
    this.emit();
  }

  async deleteDictionary(id: string): Promise<void> {
    const db = await this.db();
    if ((await db.get("dictionaries", id))?.builtin) return;
    for (const storeName of ["terms", "meta", "tags"] as const) {
      // Delete in chunks so huge dictionaries don't create one giant transaction.
      for (;;) {
        const tx = db.transaction(storeName, "readwrite");
        const index = tx.store.index("dictId");
        let cursor = await index.openKeyCursor(IDBKeyRange.only(id));
        let n = 0;
        while (cursor && n < 5000) {
          await tx.store.delete(cursor.primaryKey);
          n++;
          cursor = await cursor.continue();
        }
        await tx.done;
        if (n < 5000) break;
      }
    }
    await db.delete("dictionaries", id);
    this.emit();
  }

  /**
   * Import a Yomitan ZIP. Re-importing the same title+revision replaces it.
   * Returns the stored DictionaryInfo.
   */
  async importZip(
    file: Blob | ArrayBuffer | Uint8Array,
    onProgress?: (p: ImportProgress) => void,
  ): Promise<DictionaryInfo> {
    onProgress?.({ phase: "reading", terms: 0, meta: 0 });
    const existing = await this.listDictionaries();
    const opened = await openYomitanZip(file, { priority: existing.length });
    const info = opened.info;
    if (existing.some((d) => d.id === info.id)) {
      const prev = existing.find((d) => d.id === info.id)!;
      info.priority = prev.priority;
      info.role = prev.role;
      info.enabled = prev.enabled;
      await this.deleteDictionary(info.id);
    }
    const db = await this.db();
    let terms = 0;
    let meta = 0;
    let tags = 0;
    for await (const batch of opened.batches((p) => onProgress?.({ phase: "parsing", terms, meta, ...p }))) {
      if (batch.kind === "terms") {
        const tx = db.transaction("terms", "readwrite");
        for (const row of batch.rows) void tx.store.add(row);
        await tx.done;
        terms += batch.rows.length;
      } else if (batch.kind === "meta") {
        const tx = db.transaction("meta", "readwrite");
        for (const row of batch.rows) void tx.store.add(row);
        await tx.done;
        meta += batch.rows.length;
      } else {
        const tx = db.transaction("tags", "readwrite");
        for (const row of batch.rows) void tx.store.put(row);
        await tx.done;
        tags += batch.rows.length;
      }
      onProgress?.({ phase: "writing", terms, meta });
    }
    const stored: DictionaryInfo = { ...info, termCount: terms, metaCount: meta, tagCount: tags };
    await db.put("dictionaries", stored);
    onProgress?.({ phase: "done", terms, meta });
    this.emit();
    return stored;
  }

  /** Batched exact-term lookup across all dictionaries, in one transaction. */
  async getTerms(keys: readonly string[]): Promise<Map<string, TermRecord[]>> {
    const out = new Map<string, TermRecord[]>();
    const unique = [...new Set(keys)].filter(Boolean);
    if (unique.length === 0) return out;
    const db = await this.db();
    const tx = db.transaction("terms", "readonly");
    const index = tx.store.index("term");
    await Promise.all(
      unique.map(async (k) => {
        const rows = await index.getAll(IDBKeyRange.only(k));
        if (rows.length) out.set(k, rows);
      }),
    );
    await tx.done;
    return out;
  }

  /** Lightweight existence check used during segmentation refinement. */
  async hasTerms(keys: readonly string[], dictIds?: Set<string>): Promise<Set<string>> {
    const found = new Set<string>();
    const unique = [...new Set(keys)].filter(Boolean);
    if (unique.length === 0) return found;
    const db = await this.db();
    const tx = db.transaction("terms", "readonly");
    const index = tx.store.index("term");
    await Promise.all(
      unique.map(async (k) => {
        if (!dictIds) {
          if ((await index.count(IDBKeyRange.only(k))) > 0) found.add(k);
          return;
        }
        const rows = await index.getAll(IDBKeyRange.only(k));
        if (rows.some((r) => dictIds.has(r.dictId))) found.add(k);
      }),
    );
    await tx.done;
    return found;
  }

  async getMeta(keys: readonly string[]): Promise<Map<string, TermMetaRecord[]>> {
    const out = new Map<string, TermMetaRecord[]>();
    const unique = [...new Set(keys)].filter(Boolean);
    if (unique.length === 0) return out;
    const db = await this.db();
    const tx = db.transaction("meta", "readonly");
    const index = tx.store.index("term");
    await Promise.all(
      unique.map(async (k) => {
        const rows = await index.getAll(IDBKeyRange.only(k));
        if (rows.length) out.set(k, rows);
      }),
    );
    await tx.done;
    return out;
  }

  /** Search by toneless pinyin key (prefix match). */
  async searchByReading(key: string, limit = 50): Promise<TermRecord[]> {
    const db = await this.db();
    const range = IDBKeyRange.bound(key, `${key}￿`);
    return db.getAllFromIndex("terms", "readingKey", range, limit);
  }

  async getTags(dictId: string): Promise<DictionaryTag[]> {
    const db = await this.db();
    return db.getAllFromIndex("tags", "dictId", IDBKeyRange.only(dictId));
  }
}

let singleton: DictionaryStore | null = null;
export function getDictionaryStore(): DictionaryStore {
  if (!singleton) singleton = new DictionaryStore();
  return singleton;
}
