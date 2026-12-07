import { LS } from "../storage/migrate";

/**
 * Change feed for cloud sync. Local writes (repository, settings, garden, ledger) call
 * `markDirty`; the sync engine listens while a learner is signed in. Dirty marks and deletion
 * tombstones are kept in localStorage so changes made offline (or as a guest) survive a reload.
 */

export type RecordKind = "content" | "sentences" | "saved";
export type BlobKind = "garden" | "settings" | "stats" | "weeks" | "prefs" | "attempts" | "folders";
export type Change = { kind: RecordKind; id: string } | { kind: "deleteContent" | "deleteSaved"; id: string } | { kind: BlobKind };

export interface SyncLedger {
  dirty: { content: string[]; sentences: string[]; saved: string[]; blobs: BlobKind[] };
  tombstones: { content: string[]; saved: string[] };
  /** Edit times of single-record blobs (garden background prefs). */
  stamps: Partial<Record<BlobKind, string>>;
  lastSyncedAt: string | null;
  /** The account this browser last synced with (guest data is merged only into that account). */
  userId: string | null;
}

const EMPTY: SyncLedger = { dirty: { content: [], sentences: [], saved: [], blobs: [] }, tombstones: { content: [], saved: [] }, stamps: {}, lastSyncedAt: null, userId: null };

export function readLedger(): SyncLedger {
  if (typeof localStorage === "undefined") return structuredClone(EMPTY);
  try {
    const raw = JSON.parse(localStorage.getItem(LS.sync) ?? "null") as Partial<SyncLedger> | null;
    return {
      dirty: { ...EMPTY.dirty, ...(raw?.dirty ?? {}) },
      tombstones: { ...EMPTY.tombstones, ...(raw?.tombstones ?? {}) },
      stamps: raw?.stamps ?? {},
      lastSyncedAt: raw?.lastSyncedAt ?? null,
      userId: raw?.userId ?? null,
    };
  } catch {
    return structuredClone(EMPTY);
  }
}

export function writeLedger(l: SyncLedger) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(LS.sync, JSON.stringify(l));
  } catch {
    /* quota */
  }
}

export function updateLedger(fn: (l: SyncLedger) => void) {
  const l = readLedger();
  fn(l);
  writeLedger(l);
}

const add = <T,>(list: T[], v: T) => (list.includes(v) ? list : [...list, v]);

/** Pure: fold one change into the ledger. */
export function applyChange(l: SyncLedger, c: Change, at = new Date().toISOString()): SyncLedger {
  const next = structuredClone(l);
  switch (c.kind) {
    case "content":
    case "sentences":
    case "saved":
      next.dirty[c.kind] = add(next.dirty[c.kind], c.id);
      if (c.kind === "saved") next.tombstones.saved = next.tombstones.saved.filter((x) => x !== c.id);
      if (c.kind === "content") next.tombstones.content = next.tombstones.content.filter((x) => x !== c.id);
      break;
    case "deleteContent":
      next.dirty.content = next.dirty.content.filter((x) => x !== c.id);
      next.dirty.sentences = next.dirty.sentences.filter((x) => x !== c.id);
      next.tombstones.content = add(next.tombstones.content, c.id);
      break;
    case "deleteSaved":
      next.dirty.saved = next.dirty.saved.filter((x) => x !== c.id);
      next.tombstones.saved = add(next.tombstones.saved, c.id);
      break;
    default:
      next.dirty.blobs = add(next.dirty.blobs, c.kind);
      next.stamps[c.kind] = at;
  }
  return next;
}

const listeners = new Set<(c: Change) => void>();
export function onChange(fn: (c: Change) => void) {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

let quiet = 0;
/** Run local writes that came FROM the cloud without marking them dirty again. */
export async function quietly<T>(fn: () => Promise<T> | T): Promise<T> {
  quiet++;
  try {
    return await fn();
  } finally {
    quiet--;
  }
}

export function markDirty(c: Change) {
  if (quiet > 0 || typeof window === "undefined") return;
  writeLedger(applyChange(readLedger(), c));
  for (const fn of listeners) fn(c);
}
