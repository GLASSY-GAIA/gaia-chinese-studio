"use client";
import { EDITION } from "@/config/appEdition";
import type { GardenProject } from "./garden/engine";
import { loadWeeks, replaceWeeks, type WeekRecord } from "./garden/weekly";
import { kv, KV_STATS, userDb } from "./storage/localdb";
import { LS } from "./storage/migrate";
import { getRepository, KV_GARDEN } from "./storage/repository";
import { useSettings } from "./state/settings";
import { markDirty } from "./sync/hooks";
import { mergeContent, mergeGarden, mergeSaved, mergeStats, mergeWeeks, unionById } from "./sync/merge";
import { reloadStores } from "./sync/reload";
import { DEFAULT_STATS, type ContentItem, type ContentSentence, type SavedItem, type SpeakingAttempt, type UserSettings, type UserStats, type XpEventRecord } from "./types/domain";

/**
 * "⬇ Xuất sao lưu JSON" / "⬆ Khôi phục JSON": everything a learner owns in one file, so work can be
 * kept or moved to another browser without any account. Restoring MERGES (same rules as cloud
 * sync): nothing already on this device is lost, counters keep the larger value.
 */

export const BACKUP_KIND = "gaia-studio-backup";

export interface Backup {
  kind: typeof BACKUP_KIND;
  version: 1;
  exportedAt: string;
  content: ContentItem[];
  sentences: ContentSentence[];
  saved: SavedItem[];
  attempts: SpeakingAttempt[];
  xpEvents: XpEventRecord[];
  garden: GardenProject[];
  stats: UserStats;
  weeks: Record<string, WeekRecord>;
  settings: UserSettings;
  gardenBg: unknown;
}

export async function buildBackup(): Promise<Backup> {
  const repo = getRepository();
  const db = await userDb();
  const [content, saved, attempts, xpEvents, garden, stats] = await Promise.all([
    repo.listContent({ includeArchived: true }),
    repo.listSaved(),
    repo.listAttempts(),
    repo.listXpEvents(),
    repo.listGarden(),
    kv.get<UserStats>(KV_STATS),
  ]);
  const sentences = (await Promise.all(content.map((c) => db.getAllFromIndex("content_sentences", "byContentSeq", IDBKeyRange.bound([c.id, 0], [c.id, Number.MAX_SAFE_INTEGER]))))).flat();
  let gardenBg: unknown = null;
  try {
    gardenBg = JSON.parse(localStorage.getItem(LS.gardenBg) ?? "null");
  } catch {
    /* ignore */
  }
  return {
    kind: BACKUP_KIND,
    version: 1,
    exportedAt: new Date().toISOString(),
    content,
    sentences,
    saved,
    attempts,
    xpEvents,
    garden,
    stats: { ...DEFAULT_STATS, ...(stats ?? {}) },
    weeks: loadWeeks(),
    settings: useSettings.getState().settings,
    gardenBg,
  };
}

export async function downloadBackup() {
  const data = await buildBackup();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${EDITION.slug}-${data.exportedAt.slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** Accepts this format and the older THƯ VIỆN export (content / sentences / saved / attempts / xpEvents / garden). */
export function parseBackup(text: string): Partial<Backup> {
  const raw = JSON.parse(text) as Partial<Backup> & { kind?: string };
  if (!raw || typeof raw !== "object" || (raw.kind && raw.kind !== BACKUP_KIND && raw.kind !== "gaia-chinese-studio-backup")) throw new Error("not a backup");
  if (!Array.isArray(raw.content) && !Array.isArray(raw.saved)) throw new Error("not a backup");
  return raw;
}

export interface RestoreSummary {
  content: number;
  saved: number;
  attempts: number;
}

export async function restoreBackup(text: string): Promise<RestoreSummary> {
  return mergeBackupIntoDevice(parseBackup(text));
}

/** Merges a backup (or a cloud progress snapshot) into this device: unions by id, counters keep the larger value. */
export async function mergeBackupIntoDevice(b: Partial<Backup>): Promise<RestoreSummary> {
  const repo = getRepository();
  const db = await userDb();

  const content = mergeContent(await db.getAll("content_items"), b.content ?? []);
  for (const c of content.pull) await repo.putContent({ ...c, userId: null });
  const pulled = new Set(content.pull.map((c) => c.id));
  const sentences = (b.sentences ?? []).filter((s) => pulled.has(s.contentId));
  if (sentences.length) await repo.putSentences(sentences);

  const saved = mergeSaved(await db.getAll("saved_items"), b.saved ?? []);
  for (const id of saved.dropLocal) await repo.deleteSaved(id);
  const before = new Map((await db.getAll("saved_items")).map((s) => [s.id, s]));
  let savedAdded = 0;
  for (const s of saved.items) {
    if (before.get(s.id) === undefined) savedAdded++;
    if (!before.has(s.id) || JSON.stringify(before.get(s.id)) !== JSON.stringify(s)) await repo.putSaved({ ...s, userId: null });
  }

  const attempts = unionById(await db.getAll("speaking_attempts"), b.attempts ?? []);
  const events = unionById(await db.getAll("xp_events"), b.xpEvents ?? []);
  {
    const tx = db.transaction(["speaking_attempts", "xp_events"], "readwrite");
    for (const a of attempts.onlyB) void tx.objectStore("speaking_attempts").put(a);
    for (const e of events.onlyB) void tx.objectStore("xp_events").put(e);
    await tx.done;
  }
  const localStats = { ...DEFAULT_STATS, ...((await kv.get<UserStats>(KV_STATS)) ?? {}) };
  await kv.set(KV_STATS, mergeStats(localStats, b.stats ?? null, events.all.reduce((s, e) => s + e.xp, 0)));
  markDirty({ kind: "stats" });
  markDirty({ kind: "attempts" });

  if (b.garden?.length) await repo.saveGarden(mergeGarden((await kv.get<GardenProject[]>(KV_GARDEN)) ?? [], b.garden));
  if (b.weeks) {
    replaceWeeks(mergeWeeks(loadWeeks(), b.weeks));
    markDirty({ kind: "weeks" });
  }
  if (b.gardenBg && !localStorage.getItem(LS.gardenBg)) {
    localStorage.setItem(LS.gardenBg, JSON.stringify(b.gardenBg));
    markDirty({ kind: "prefs" });
  }
  await reloadStores();
  return { content: content.pull.length, saved: savedAdded, attempts: attempts.onlyB.length };
}
