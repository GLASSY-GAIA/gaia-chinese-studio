import { LS } from "../storage/migrate";
import { markDirty } from "../sync/hooks";
import type { UserStats } from "../types/domain";
import type { XpAward } from "../xp/rules";
import { dayKey } from "../xp/rules";
import type { GardenCatalogId, GardenEntityType, GardenStage } from "./catalog";

/**
 * Weekly garden archive. Each ISO week ("2026-W49") keeps the learner's speaking minutes, sentences,
 * XP and best streak, plus a snapshot of the garden as it stood at the end of that week, so the
 * Khu vườn Gaia diorama can show past weeks. Stored in localStorage (Supabase: weekly_gardens).
 */

export interface GardenSnap {
  catalogId: GardenCatalogId;
  type: GardenEntityType;
  stage: GardenStage;
  xp: number;
  nickname: string | null;
  active: boolean;
  completed: boolean;
}

/** The scenery a week was decorated with (🎨 Đổi cảnh nền saves to the week being viewed). */
export interface WeekScene {
  backgroundId: string;
  light?: "day" | "dusk" | "night";
  fx?: "off" | "petals" | "fireflies" | "bubbles";
  updatedAt: string;
}

export interface WeekRecord {
  week: string;
  /** Per local day: that day's speaking seconds and XP (latest totals reported by the ledger). */
  days: Record<string, { seconds: number; xp: number }>;
  sentences: number;
  bestStreak: number;
  garden: GardenSnap[];
  /** Background (+ light / weather) for this week; weeks without one inherit the last earlier one. */
  scene?: WeekScene;
  updatedAt: string;
}

export const WEEKLY_KEY = LS.weeklyGardens;

/** ISO-8601 week key ("YYYY-Www") of a local day key "YYYY-MM-DD". */
export function isoWeekKey(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  const dow = d.getUTCDay() || 7; // Mon=1 … Sun=7
  d.setUTCDate(d.getUTCDate() + 4 - dow); // Thursday decides the year
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - yearStart) / 86_400_000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

/** Monday and Sunday (YYYY-MM-DD) of an ISO week key. */
export function weekRange(week: string): [string, string] {
  const [y, w] = week.split("-W").map(Number);
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const monday = new Date(jan4.getTime() - ((jan4.getUTCDay() || 7) - 1) * 86_400_000 + (w - 1) * 7 * 86_400_000);
  const sunday = new Date(monday.getTime() + 6 * 86_400_000);
  return [monday.toISOString().slice(0, 10), sunday.toISOString().slice(0, 10)];
}

/** "01/12 – 07/12/2026" */
export function weekLabel(week: string): string {
  const [a, b] = weekRange(week);
  const dm = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
  return `${dm(a)} – ${dm(b)}/${b.slice(0, 4)}`;
}

export function previousWeek(week: string): string {
  const [mon] = weekRange(week);
  return isoWeekKey(new Date(Date.parse(`${mon}T00:00:00Z`) - 86_400_000).toISOString().slice(0, 10));
}

export const weekMinutes = (r: WeekRecord) => Math.floor(Object.values(r.days).reduce((s, d) => s + d.seconds, 0) / 60);
export const weekXp = (r: WeekRecord) => Object.values(r.days).reduce((s, d) => s + d.xp, 0);

const blank = (week: string): WeekRecord => ({ week, days: {}, sentences: 0, bestStreak: 0, garden: [], updatedAt: new Date(0).toISOString() });

/** Pure update: fold one ledger report into the week it belongs to. */
export function foldWeek(weeks: Record<string, WeekRecord>, stats: UserStats, awards: ReadonlyArray<XpAward>, today = stats.lastActiveDate ?? dayKey()): Record<string, WeekRecord> {
  const week = isoWeekKey(today);
  const cur = weeks[week] ?? blank(week);
  const practiced = awards.filter((a) => a.source === "sentence_practiced").length;
  const next: WeekRecord = {
    ...cur,
    days: { ...cur.days, [today]: { seconds: stats.dailySpeakingSeconds, xp: stats.dailyXp } },
    sentences: cur.sentences + practiced,
    bestStreak: Math.max(cur.bestStreak, stats.currentStreak),
    updatedAt: new Date().toISOString(),
  };
  return { ...weeks, [week]: next };
}

export function foldGarden(weeks: Record<string, WeekRecord>, garden: GardenSnap[], today = dayKey()): Record<string, WeekRecord> {
  const week = isoWeekKey(today);
  const cur = weeks[week] ?? blank(week);
  return { ...weeks, [week]: { ...cur, garden, updatedAt: new Date().toISOString() } };
}

export function loadWeeks(): Record<string, WeekRecord> {
  if (typeof localStorage === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(WEEKLY_KEY) ?? "{}") as Record<string, WeekRecord>;
  } catch {
    return {};
  }
}

const listeners = new Set<() => void>();
export const onWeeksChange = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

function save(weeks: Record<string, WeekRecord>, local = true) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(WEEKLY_KEY, JSON.stringify(weeks));
  } catch {
    /* storage full: the archive is a nicety */
  }
  if (local) markDirty({ kind: "weeks" });
  listeners.forEach((f) => f());
}

/** Replace the archive with a merged copy from the cloud (not marked for upload again). */
export function replaceWeeks(weeks: Record<string, WeekRecord>) {
  save(weeks, false);
}

export function recordWeek(stats: UserStats, awards: ReadonlyArray<XpAward>) {
  save(foldWeek(loadWeeks(), stats, awards));
}

export function snapshotGarden(garden: GardenSnap[]) {
  const weeks = loadWeeks();
  const cur = weeks[isoWeekKey(dayKey())];
  if (cur && JSON.stringify(cur.garden) === JSON.stringify(garden)) return;
  save(foldGarden(weeks, garden));
}

/** The scene to show for a week: its own, else the latest earlier week's. */
export function sceneForWeek(weeks: Record<string, WeekRecord>, week: string): WeekScene | undefined {
  if (weeks[week]?.scene) return weeks[week].scene;
  const earlier = Object.keys(weeks)
    .filter((w) => w < week && weeks[w].scene)
    .sort();
  return earlier.length ? weeks[earlier[earlier.length - 1]].scene : undefined;
}

const sameScene = (a: WeekScene | undefined, b: Omit<WeekScene, "updatedAt">) => Boolean(a) && a!.backgroundId === b.backgroundId && a!.light === b.light && a!.fx === b.fx;

/** Pure: set a week's scene (the record's own updatedAt is left alone; the scene carries its own). */
export function foldScene(weeks: Record<string, WeekRecord>, week: string, scene: Omit<WeekScene, "updatedAt">, at = new Date().toISOString()): Record<string, WeekRecord> {
  const cur = weeks[week] ?? blank(week);
  if (sameScene(cur.scene, scene)) return weeks;
  return { ...weeks, [week]: { ...cur, scene: { ...scene, updatedAt: at } } };
}

export function setWeekScene(week: string, scene: Omit<WeekScene, "updatedAt">) {
  const weeks = loadWeeks();
  const next = foldScene(weeks, week, scene);
  if (next !== weeks) save(next);
}

/**
 * What the learner achieved in a week: plants and companions that are new since the previous
 * week's snapshot, or that grew a stage.
 */
export function weekAchievements(rec: WeekRecord | undefined, prev: WeekRecord | undefined): { plants: GardenSnap[]; companions: GardenSnap[] } {
  const before = new Map<string, number>();
  for (const g of prev?.garden ?? []) before.set(g.catalogId, Math.max(before.get(g.catalogId) ?? -1, g.stage));
  const got = (rec?.garden ?? []).filter((g) => (before.get(g.catalogId) ?? -1) < g.stage && (g.xp > 0 || g.stage > 0 || !before.has(g.catalogId)));
  return { plants: got.filter((g) => g.type === "tree"), companions: got.filter((g) => g.type === "animal") };
}
