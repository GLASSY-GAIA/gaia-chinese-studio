import type { GardenProject } from "../garden/engine";
import type { WeekRecord } from "../garden/weekly";
import type { ContentItem, SavedItem, UserStats } from "../types/domain";

/**
 * Pure merge rules for guest ⇄ cloud reconciliation. Nothing here deletes learner progress:
 * counters take the larger value, collections are unions, and an edited record keeps its newest copy.
 */

const stamp = (x: { updatedAt?: string; createdAt: string }) => x.updatedAt ?? x.createdAt;

/** One saved thing = same text from the same source at the same clip start (vocab: same headword). */
export function savedKey(s: Pick<SavedItem, "itemType" | "rawText" | "headword" | "youtubeVideoId" | "sourceTitle" | "clipStartMs"> & { bilibiliBvid?: string | null }): string {
  if (s.itemType === "vocab" && s.headword) return `vocab|${s.headword}`;
  return `${s.rawText.trim()}|${s.youtubeVideoId || s.bilibiliBvid || s.sourceTitle || ""}|${s.clipStartMs || 0}`;
}

/** Same item found on both sides under different ids: keep the cloud id, the richer practice history and all tags. */
function combine(cloud: SavedItem, local: SavedItem): SavedItem {
  const srs = (local.srs?.attempts ?? 0) > (cloud.srs?.attempts ?? 0) ? local.srs : cloud.srs;
  const newer = stamp(local) > stamp(cloud) ? local : cloud;
  return {
    ...newer,
    id: cloud.id,
    srs: srs ?? null,
    masteryStatus: srs === local.srs ? local.masteryStatus : cloud.masteryStatus,
    tags: [...new Set([...cloud.tags, ...local.tags])],
    notes: newer.notes || local.notes || cloud.notes,
    createdAt: cloud.createdAt < local.createdAt ? cloud.createdAt : local.createdAt,
    updatedAt: newer === local ? stamp(local) : stamp(cloud),
  };
}

export interface SavedMerge {
  /** The full saved list both sides should hold. */
  items: SavedItem[];
  /** Items the cloud is missing or holds an older copy of. */
  push: SavedItem[];
  /** Local ids replaced by a matching cloud item. */
  dropLocal: string[];
}

export function mergeSaved(local: SavedItem[], cloud: SavedItem[]): SavedMerge {
  const byId = new Map(cloud.map((c) => [c.id, c]));
  const byKey = new Map(cloud.map((c) => [savedKey(c), c]));
  const out = new Map(cloud.map((c) => [c.id, c]));
  const push: SavedItem[] = [];
  const dropLocal: string[] = [];
  for (const l of local) {
    const same = byId.get(l.id);
    if (same) {
      if (stamp(l) > stamp(same)) {
        out.set(l.id, l);
        push.push(l);
      }
      continue;
    }
    const twin = byKey.get(savedKey(l));
    if (twin) {
      const merged = combine(out.get(twin.id) ?? twin, l);
      out.set(twin.id, merged);
      dropLocal.push(l.id);
      const changed = merged.srs !== twin.srs || merged.tags.length !== twin.tags.length || merged.notes !== twin.notes;
      if (changed) {
        const i = push.findIndex((p) => p.id === twin.id);
        if (i >= 0) push[i] = merged;
        else push.push(merged);
      }
      continue;
    }
    out.set(l.id, l);
    byKey.set(savedKey(l), l);
    push.push(l);
  }
  return { items: [...out.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), push, dropLocal };
}

/** Content: newer edit wins; reading position never moves backwards. */
export function mergeContent(local: ContentItem[], cloud: ContentItem[]): { pull: ContentItem[]; push: ContentItem[] } {
  const cl = new Map(cloud.map((c) => [c.id, c]));
  const pull: ContentItem[] = [];
  const push: ContentItem[] = [];
  for (const l of local) {
    const c = cl.get(l.id);
    cl.delete(l.id);
    if (!c) push.push(l);
    else if (l.updatedAt > c.updatedAt) push.push({ ...l, progressCursor: Math.max(l.progressCursor, c.progressCursor) });
    else if (c.updatedAt > l.updatedAt) pull.push({ ...c, progressCursor: Math.max(l.progressCursor, c.progressCursor), mediaUrl: l.mediaUrl ?? c.mediaUrl });
  }
  pull.push(...cl.values());
  return { pull, push };
}

/** Garden projects: union by id, XP never shrinks, the one active project is this device's if it has one. */
export function mergeGarden(local: GardenProject[], cloud: GardenProject[]): GardenProject[] {
  const out = new Map<string, GardenProject>();
  for (const p of [...cloud, ...local]) {
    const prev = out.get(p.id);
    out.set(
      p.id,
      prev
        ? { ...p, xp: Math.max(prev.xp, p.xp), seenStage: Math.max(prev.seenStage, p.seenStage) as GardenProject["seenStage"], completedAt: p.completedAt ?? prev.completedAt, nickname: p.nickname ?? prev.nickname }
        : p,
    );
  }
  const activeId = local.find((p) => p.isActive)?.id ?? cloud.find((p) => p.isActive)?.id ?? null;
  return [...out.values()].map((p) => ({ ...p, isActive: p.id === activeId && !p.completedAt })).sort((a, b) => a.startedAt.localeCompare(b.startedAt));
}

/** Stats: every counter takes the larger value; lifetime XP is at least the sum of all known XP events. */
export function mergeStats(local: UserStats, cloud: UserStats | null, eventXp = 0): UserStats {
  if (!cloud) return { ...local, lifetimeXp: Math.max(local.lifetimeXp, eventXp) };
  const ld = local.lastActiveDate ?? "";
  const cd = cloud.lastActiveDate ?? "";
  const day = ld === cd ? { dailyXp: Math.max(local.dailyXp, cloud.dailyXp), dailySpeakingSeconds: Math.max(local.dailySpeakingSeconds, cloud.dailySpeakingSeconds), currentStreak: Math.max(local.currentStreak, cloud.currentStreak) } : ld > cd ? local : cloud;
  return {
    ...cloud,
    ...local,
    lifetimeXp: Math.max(local.lifetimeXp, cloud.lifetimeXp, eventXp),
    dailyXp: day.dailyXp,
    dailySpeakingSeconds: day.dailySpeakingSeconds,
    currentStreak: day.currentStreak,
    longestStreak: Math.max(local.longestStreak, cloud.longestStreak),
    lastActiveDate: ld > cd ? local.lastActiveDate : cloud.lastActiveDate,
  };
}

/** Union by id (attempts, XP events). */
export function unionById<T extends { id: string }>(a: T[], b: T[]): { all: T[]; onlyA: T[]; onlyB: T[] } {
  const ia = new Set(a.map((x) => x.id));
  const ib = new Set(b.map((x) => x.id));
  return { all: [...a, ...b.filter((x) => !ia.has(x.id))], onlyA: a.filter((x) => !ib.has(x.id)), onlyB: b.filter((x) => !ia.has(x.id)) };
}

/** Weekly archive: per-day max, the newer garden snapshot. */
export function mergeWeeks(local: Record<string, WeekRecord>, cloud: Record<string, WeekRecord>): Record<string, WeekRecord> {
  const out: Record<string, WeekRecord> = { ...cloud };
  for (const [k, l] of Object.entries(local)) {
    const c = cloud[k];
    if (!c) {
      out[k] = l;
      continue;
    }
    const days: WeekRecord["days"] = { ...c.days };
    for (const [d, v] of Object.entries(l.days)) {
      const cv = c.days[d];
      days[d] = cv ? { seconds: Math.max(v.seconds, cv.seconds), xp: Math.max(v.xp, cv.xp) } : v;
    }
    const newer = l.updatedAt >= c.updatedAt ? l : c;
    // The scene carries its own timestamp: the newer pick wins, whichever side it is on.
    const scene = !l.scene ? c.scene : !c.scene ? l.scene : l.scene.updatedAt >= c.scene.updatedAt ? l.scene : c.scene;
    out[k] = { week: k, days, sentences: Math.max(l.sentences, c.sentences), bestStreak: Math.max(l.bestStreak, c.bestStreak), garden: newer.garden, ...(scene ? { scene } : {}), updatedAt: newer.updatedAt };
  }
  return out;
}
