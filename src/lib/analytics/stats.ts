import { masteryFor } from "../srs/speaking";
import type { SavedItem, SpeakingAttempt, UserStats, XpEventRecord } from "../types/domain";
import { dayKey } from "../xp/rules";

/**
 * STAT: keeps the two kinds of numbers apart.
 *   XP:          lifetime vs today (from the ledger, never recomputed from scores)
 *   Activity:    speaking minutes today / total, streaks, sessions, active days  — "did I show up?"
 *   Performance: average score, score progression, personal bests, mastered items — "am I improving?"
 */

/** Two takes more than this far apart belong to different study sessions. */
export const SESSION_GAP_MS = 30 * 60_000;

export interface DayScore {
  day: string; // YYYY-MM-DD (local)
  avg: number;
  best: number;
  attempts: number;
}

export interface StatsReport {
  xp: { lifetime: number; today: number; last7: Array<{ day: string; xp: number }> };
  activity: {
    todaySeconds: number;
    totalSeconds: number;
    currentStreak: number;
    longestStreak: number;
    sessions: number;
    sessionsThisWeek: number;
    activeDays: number;
    attempts: number;
  };
  performance: {
    averageScore: number | null;
    /** Average of the last 7 calendar days minus the 7 days before (null without both windows). */
    trend: number | null;
    bestScore: number | null;
    sentencesPracticed: number;
    mastered: number;
    needsPractice: number;
    byDay: DayScore[];
    components: { pronunciation: number; tone: number; fluency: number; completeness: number } | null;
  };
}

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((s, x) => s + x, 0) / xs.length) : null);

/** Attempts that count (the learner actually spoke): mirrors the XP rules' threshold. */
export const countedAttempt = (a: Pick<SpeakingAttempt, "completenessScore" | "durationMs">) => a.completenessScore >= 50 && a.durationMs >= 800;

export function countSessions(times: number[]): number {
  const sorted = [...times].sort((a, b) => a - b);
  let n = 0;
  let last = -Infinity;
  for (const t of sorted) {
    if (t - last > SESSION_GAP_MS) n++;
    last = t;
  }
  return n;
}

export function buildStats(
  attempts: ReadonlyArray<SpeakingAttempt>,
  events: ReadonlyArray<XpEventRecord>,
  stats: UserStats,
  saved: ReadonlyArray<SavedItem>,
  opts: { now?: Date; days?: number; totalSpeakingSeconds?: number } = {},
): StatsReport {
  const now = opts.now ?? new Date();
  const today = dayKey(now);
  const counted = attempts.filter(countedAttempt);
  const dayOf = (a: SpeakingAttempt) => a.dayKey || dayKey(new Date(a.createdAt));

  // XP per day, last 7 days.
  const last7Days = Array.from({ length: 7 }, (_, i) => dayKey(new Date(now.getTime() - (6 - i) * 86_400_000)));
  const xpByDay = new Map<string, number>();
  for (const e of events) xpByDay.set(e.dayKey, (xpByDay.get(e.dayKey) ?? 0) + e.xp);

  // Scores per day (most recent `days` active days).
  const byDayMap = new Map<string, number[]>();
  for (const a of counted) byDayMap.set(dayOf(a), [...(byDayMap.get(dayOf(a)) ?? []), a.overallScore]);
  const byDay: DayScore[] = [...byDayMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-(opts.days ?? 30))
    .map(([day, xs]) => ({ day, avg: avg(xs)!, best: Math.max(...xs), attempts: xs.length }));

  // Trend: the last 7 calendar days vs the 7 before them.
  const cut1 = dayKey(new Date(now.getTime() - 7 * 86_400_000));
  const cut2 = dayKey(new Date(now.getTime() - 14 * 86_400_000));
  const recent = counted.filter((a) => dayOf(a) > cut1).map((a) => a.overallScore);
  const before = counted.filter((a) => dayOf(a) > cut2 && dayOf(a) <= cut1).map((a) => a.overallScore);
  const trend = recent.length && before.length ? avg(recent)! - avg(before)! : null;

  const weekStart = now.getTime() - 7 * 86_400_000;
  const times = counted.map((a) => Date.parse(a.createdAt));
  const practiceable = saved.filter((i) => i.srs && i.srs.attempts > 0);

  return {
    xp: { lifetime: stats.lifetimeXp, today: stats.lastActiveDate === today ? stats.dailyXp : 0, last7: last7Days.map((day) => ({ day, xp: xpByDay.get(day) ?? 0 })) },
    activity: {
      todaySeconds: stats.lastActiveDate === today ? stats.dailySpeakingSeconds : 0,
      totalSeconds: opts.totalSpeakingSeconds ?? Math.round(counted.reduce((s, a) => s + a.durationMs, 0) / 1000),
      currentStreak: stats.currentStreak,
      longestStreak: stats.longestStreak,
      sessions: countSessions(times),
      sessionsThisWeek: countSessions(times.filter((t) => t >= weekStart)),
      activeDays: byDayMap.size,
      attempts: counted.length,
    },
    performance: {
      averageScore: avg(counted.map((a) => a.overallScore)),
      trend,
      bestScore: counted.length ? Math.max(...counted.map((a) => a.overallScore)) : null,
      sentencesPracticed: new Set(counted.map((a) => a.sentenceKey)).size,
      mastered: saved.filter((i) => masteryFor(i.srs) === "strong").length,
      needsPractice: practiceable.filter((i) => masteryFor(i.srs) === "needs_practice").length,
      byDay,
      components: counted.length
        ? {
            pronunciation: avg(counted.map((a) => a.pronunciationScore))!,
            tone: avg(counted.map((a) => a.toneScore))!,
            fluency: avg(counted.map((a) => a.fluencyScore))!,
            completeness: avg(counted.map((a) => a.completenessScore))!,
          }
        : null,
    },
  };
}
