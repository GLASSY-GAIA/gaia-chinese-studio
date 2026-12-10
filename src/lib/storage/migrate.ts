import { STORAGE_NS as NS } from "@/config/storageNs";
/*
 * GLASSY-GAIA → GAIA STUDIO storage migration (non-destructive).
 *
 *   IndexedDB  "glassy-gaia"       → `${NS}_db`       (content, saved items, attempts, XP, garden, media…)
 *              "glassy-gaia-dict"  → `${NS}_dict`     (imported Yomitan dictionaries)
 *              "glassy-gaia-dict-core" is a re-downloadable cache: the new one starts empty.
 *   localStorage  gg.* / gg:* / celebratedMilestones → gaia_studio_* (see LS below)
 *
 * Old data is copied, never deleted, so going back to an older build loses nothing. A copy runs
 * once: only when the new database was just created and the old one exists.
 */

import { migrateSharedLocalStorage } from "./sharedMigration";
import { activeWorkspace, scoped, shared, WORKSPACES } from "../workspace/workspace";

/*
 * Workspace scoping (see lib/workspace). Learning data is shared by every workspace
 * (gaia_studio_shared_*); dictionaries and settings stay per workspace ("scoped": the vi workspace
 * keeps the names below unchanged, en uses gaia_studio_en_*, …).
 */
export const DB_NAMES = {
  /** shared: content, saved items, attempts, SRS, XP, garden, media (+ per-workspace settings mirror keys). */
  user: shared(`${NS}_db`),
  /** scoped: imported Yomitan dictionaries and dictionary order. */
  dict: scoped(`${NS}_dict`),
  /** scoped: downloaded shards of the workspace's bundled dictionary (zh-vi-core / zh-en-yomitan). */
  dictCore: scoped(`${NS}_dict_core`),
  /** Tatoeba example shards + live results (cache only, safe to drop). */
  examples: scoped(`${NS}_examples`),
} as const;

export const LEGACY_DB_NAMES = {
  user: "glassy-gaia",
  dict: "glassy-gaia-dict",
  dictCore: "glassy-gaia-dict-core",
} as const;

/** localStorage keys (new name ← legacy names, first match wins). Scoped unless noted. */
export const LS = {
  /** Shared: sidebar layout. */
  layout: `${NS}_layout`,
  /** Shared (all workspaces): weekly garden archive. */
  weeklyGardens: shared(`${NS}_weekly_gardens`),
  /** Shared: garden scenery. */
  gardenBg: shared(`${NS}_garden_bg`),
  /** Scoped: show the translation while practising. */
  practiceVi: scoped(`${NS}_practice_vi`),
  /** Shared: milestones already celebrated. */
  celebrated: shared(`${NS}_celebrated`),
  goalCelebrated: shared(`${NS}_goal_celebrated`),
  /** Scoped: reading / voice / speaking settings (mirror of IndexedDB kv "settings"). */
  settings: scoped(`${NS}_settings`),
  /** Shared: cloud sync bookkeeping (last pull, pending deletes). */
  sync: shared(`${NS}_sync`),
  /** Shared: local profile ("Đăng nhập nhanh trên máy này"). */
  profile: `${NS}_profile`,
  /** Shared: THƯ VIỆN content folders (ContentFolder[]). */
  folders: shared(`${NS}_folders`),
  /** Shared: speak a word as soon as it is picked for the dictionary (on unless turned off). */
  wordAutoPlay: shared(`${NS}_word_autoplay`),
} as const;

/* Pre-workspace names → the vi workspace's own names (from there they merge into the shared keys). */
const LEGACY_LS: Record<string, string[]> = {
  [LS.layout]: ["glassy_gaia_layout", "gg:layout:v1"],
  [`${NS}_weekly_gardens`]: ["glassy_gaia_weekly_gardens", "gg.weeklyGardens"],
  [`${NS}_garden_bg`]: ["glassy_gaia_garden_bg", "gg.garden.bg"],
  [`${NS}_practice_vi`]: ["glassy_gaia_practice_vi", "gg.practice.vi"],
  [`${NS}_celebrated`]: ["glassy_gaia_celebrated", "celebratedMilestones"],
};

/** Copy legacy localStorage entries to their new keys (only where the new key is still empty). */
export function migrateLocalStorage(store: Pick<Storage, "getItem" | "setItem"> | undefined = typeof localStorage === "undefined" ? undefined : localStorage): number {
  // Pre-workspace data belongs to the vi workspace.
  if (!store) return 0;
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

// Runs once, the first time any module asks for a storage key: legacy → vi names → shared keys.
migrateLocalStorage();
migrateSharedLocalStorage();

/** Open an existing database without creating it; null when it doesn't exist. */
export function openExisting(name: string): Promise<IDBDatabase | null> {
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
export const ALL_DB_NAMES = [...Object.values(DB_NAMES), ...Object.values(LEGACY_DB_NAMES), ...WORKSPACES.map((ws) => scoped(`${NS}_db`, ws))];
