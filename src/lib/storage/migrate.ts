/*
 * GLASSY-GAIA → GAIA STUDIO storage migration (non-destructive).
 *
 *   IndexedDB  "glassy-gaia"       → "gaia_studio_db"       (content, saved items, attempts, XP, garden, media…)
 *              "glassy-gaia-dict"  → "gaia_studio_dict"     (imported Yomitan dictionaries)
 *              "glassy-gaia-dict-core" is a re-downloadable cache: the new one starts empty.
 *   localStorage  gg.* / gg:* / celebratedMilestones → gaia_studio_* (see LS below)
 *
 * Old data is copied, never deleted, so going back to an older build loses nothing. A copy runs
 * once: only when the new database was just created and the old one exists.
 */

import { activeWorkspace, scoped } from "../workspace/workspace";

/*
 * Workspace scoping (see lib/workspace): stores marked "scoped" are per workspace. In the vi
 * workspace they keep the names below unchanged; in en they become gaia_studio_en_*.
 */
export const DB_NAMES = {
  /** scoped: content, saved items, attempts, SRS, XP, garden, media, settings mirror. */
  user: scoped("gaia_studio_db"),
  /** scoped: imported Yomitan dictionaries and dictionary order. */
  dict: scoped("gaia_studio_dict"),
  /** scoped: downloaded shards of the workspace's bundled dictionary (zh-vi-core / zh-en-yomitan). */
  dictCore: scoped("gaia_studio_dict_core"),
  /** Tatoeba example shards + live results (cache only, safe to drop). */
  examples: scoped("gaia_studio_examples"),
} as const;

export const LEGACY_DB_NAMES = {
  user: "glassy-gaia",
  dict: "glassy-gaia-dict",
  dictCore: "glassy-gaia-dict-core",
} as const;

/** localStorage keys (new name ← legacy names, first match wins). Scoped unless noted. */
export const LS = {
  /** Shared: sidebar layout. */
  layout: "gaia_studio_layout",
  weeklyGardens: scoped("gaia_studio_weekly_gardens"),
  gardenBg: scoped("gaia_studio_garden_bg"),
  practiceVi: scoped("gaia_studio_practice_vi"),
  celebrated: scoped("gaia_studio_celebrated"),
  goalCelebrated: scoped("gaia_studio_goal_celebrated"),
  /** Reading / voice / speaking settings (mirror of IndexedDB kv "settings"). */
  settings: scoped("gaia_studio_settings"),
  /** Cloud sync bookkeeping (last pull, pending deletes). */
  sync: scoped("gaia_studio_sync"),
  /** Shared: local profile ("Đăng nhập nhanh trên máy này"). */
  profile: "gaia_studio_profile",
  /** THƯ VIỆN content folders (ContentFolder[]). */
  folders: scoped("gaia_studio_folders"),
} as const;

const LEGACY_LS: Record<string, string[]> = {
  [LS.layout]: ["glassy_gaia_layout", "gg:layout:v1"],
  [LS.weeklyGardens]: ["glassy_gaia_weekly_gardens", "gg.weeklyGardens"],
  [LS.gardenBg]: ["glassy_gaia_garden_bg", "gg.garden.bg"],
  [LS.practiceVi]: ["glassy_gaia_practice_vi", "gg.practice.vi"],
  [LS.celebrated]: ["glassy_gaia_celebrated", "celebratedMilestones"],
};

/** Copy legacy localStorage entries to their new keys (only where the new key is still empty). */
export function migrateLocalStorage(store: Pick<Storage, "getItem" | "setItem"> | undefined = typeof localStorage === "undefined" ? undefined : localStorage): number {
  // Pre-workspace data belongs to the vi workspace only; the en workspace starts empty.
  if (!store || activeWorkspace() !== "vi") return 0;
  let moved = 0;
  try {
    for (const [key, legacy] of Object.entries(LEGACY_LS)) {
      if (store.getItem(key) !== null) continue;
      for (const old of legacy) {
        const v = store.getItem(old);
        if (v !== null) {
          store.setItem(key, v);
          moved++;
          break;
        }
      }
    }
  } catch {
    /* private mode */
  }
  return moved;
}

// Runs once, the first time any module asks for a storage key.
migrateLocalStorage();

/** Open an existing database without creating it; null when it doesn't exist. */
function openExisting(name: string): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    let req: IDBOpenDBRequest;
    try {
      req = indexedDB.open(name);
    } catch {
      return resolve(null);
    }
    let created = false;
    req.onupgradeneeded = () => {
      // Version 0 → the database didn't exist; abort so nothing is created.
      created = true;
      req.transaction?.abort();
    };
    req.onsuccess = () => {
      if (created) {
        req.result.close();
        resolve(null);
      } else resolve(req.result);
    };
    req.onerror = () => resolve(null);
    req.onblocked = () => resolve(null);
  });
}

const done = (r: IDBRequest | IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    if ("oncomplete" in r) {
      r.oncomplete = () => resolve();
      r.onerror = () => reject(r.error);
      r.onabort = () => reject(r.error);
    } else {
      (r as IDBRequest).onsuccess = () => resolve();
      (r as IDBRequest).onerror = () => reject((r as IDBRequest).error);
    }
  });

/**
 * Copy every record of every store the two databases share, keys included (so auto-increment and
 * out-of-line keys survive). Returns the number of records copied.
 */
export async function copyDatabase(from: IDBDatabase, to: IDBDatabase): Promise<number> {
  const stores = [...from.objectStoreNames].filter((s) => to.objectStoreNames.contains(s));
  let copied = 0;
  for (const name of stores) {
    const rows: Array<{ key: IDBValidKey; value: unknown }> = [];
    await new Promise<void>((resolve, reject) => {
      const cur = from.transaction(name, "readonly").objectStore(name).openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (!c) return resolve();
        rows.push({ key: c.primaryKey, value: c.value });
        c.continue();
      };
      cur.onerror = () => reject(cur.error);
    });
    // Write in batches so a large dictionary doesn't build one giant transaction.
    for (let i = 0; i < rows.length; i += 2000) {
      const tx = to.transaction(name, "readwrite");
      const st = tx.objectStore(name);
      for (const { key, value } of rows.slice(i, i + 2000)) {
        if (st.keyPath === null) st.put(value, key);
        else st.put(value);
      }
      await done(tx);
    }
    copied += rows.length;
  }
  return copied;
}

/** Called right after a new database is created: pull everything over from its legacy name. */
export async function migrateFromLegacy(legacyName: string, target: IDBDatabase): Promise<number> {
  // Only the vi workspace inherits pre-workspace databases.
  if (typeof indexedDB === "undefined" || activeWorkspace() !== "vi") return 0;
  const old = await openExisting(legacyName);
  if (!old) return 0;
  try {
    const n = await copyDatabase(old, target);
    if (n) console.info(`[gaia-studio] migrated ${n} records from "${legacyName}"`);
    return n;
  } catch (err) {
    console.warn(`[gaia-studio] migration from "${legacyName}" failed`, err);
    return 0;
  } finally {
    old.close();
  }
}

/** Every database name this app has used (for "delete all my data"). */
export const ALL_DB_NAMES = [...Object.values(DB_NAMES), ...Object.values(LEGACY_DB_NAMES)];
