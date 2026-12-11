import { kv, KV_STATS, userDb } from "../storage/localdb";
import { newId } from "../storage/repository";
import { markDirty } from "../sync/hooks";
import { DEFAULT_STATS, type SpeakingAttempt, type UserStats, type XpEventRecord } from "../types/domain";
import { dayKey, evaluateAttempt, nextStreak, totalXp, type XpAward, type XpEvaluation } from "./rules";

/**
 * Local-first XP ledger (IndexedDB): append-only `speaking_attempts` + `xp_events`, with the
 * aggregate `stats` row in kv. Used when the learner isn't signed in to Supabase (where the server
 * route owns the ledger instead).
 */

export interface RecordResult {
  awards: XpAward[];
  evaluation: XpEvaluation;
  stats: UserStats;
  attempt: SpeakingAttempt;
}

/** Stats as they should be SHOWN today: daily counters belong to lastActiveDate, a broken streak shows 0. */
export function statsForToday(stats: UserStats, today = dayKey()): UserStats {
  if (stats.lastActiveDate === today) return stats;
  const yesterday = dayKey(new Date(Date.parse(`${today}T12:00:00Z`) - 86_400_000), 0);
  return {
    ...stats,
    dailyXp: 0,
    dailySpeakingSeconds: 0,
    currentStreak: stats.lastActiveDate === yesterday ? stats.currentStreak : 0,
  };
}

export async function loadStats(): Promise<UserStats> {
  return { ...DEFAULT_STATS, ...((await kv.get<UserStats>(KV_STATS)) ?? {}) };
}

export async function recordAttemptLocally(
  input: Omit<SpeakingAttempt, "id" | "dayKey" | "createdAt">,
  opts: { dailyGoalSeconds: number; now?: Date },
): Promise<RecordResult> {
  const now = opts.now ?? new Date();
  const today = dayKey(now);
  const db = await userDb();
  const [todayAttempts, todayEvents, sameSentence, stored] = await Promise.all([
    db.getAllFromIndex("speaking_attempts", "dayKey", today),
    db.getAllFromIndex("xp_events", "dayKey", today),
    db.getAllFromIndex("speaking_attempts", "sentenceKey", input.sentenceKey),
    loadStats(),
  ]);
  const before = statsForToday(stored, today);
  const previousBest = sameSentence.length ? Math.max(...sameSentence.map((a) => a.overallScore)) : null;
  const streak = nextStreak(stored.lastActiveDate, today, before.currentStreak);

  const evaluation = evaluateAttempt(
    { sentenceKey: input.sentenceKey, overallScore: input.overallScore, completenessScore: input.completenessScore, durationMs: input.durationMs },
    {
      todayEvents: todayEvents.map((e) => ({ source: e.source as XpAward["source"], xp: e.xp })),
      todayAttempts,
      previousBest,
      speakingSecondsBefore: before.dailySpeakingSeconds,
      dailyGoalSeconds: opts.dailyGoalSeconds,
      streak,
    },
  );

  const createdAt = now.toISOString();
  const attempt: SpeakingAttempt = { ...input, id: newId(), dayKey: today, createdAt };
  const events: XpEventRecord[] = evaluation.awards.map((a) => ({
    id: newId(),
    source: a.source,
    xp: Math.max(0, a.xp), // never deduct
    referenceId: input.sentenceKey,
    dayKey: today,
    createdAt,
  }));
  const gained = totalXp(evaluation.awards);
  const practicedToday = evaluation.counted;
  const stats: UserStats = {
    ...before,
    lifetimeXp: before.lifetimeXp + gained,
    dailyXp: before.dailyXp + gained,
    dailySpeakingSeconds: evaluation.speakingSecondsAfter,
    currentStreak: practicedToday ? streak : before.currentStreak,
    longestStreak: Math.max(before.longestStreak, practicedToday ? streak : 0),
    lastActiveDate: practicedToday ? today : stored.lastActiveDate,
  };
  // A take that doesn't count (silence) must not roll the day over and wipe today's display.
  const persisted = practicedToday ? stats : stored;

  const tx = db.transaction(["speaking_attempts", "xp_events", "kv"], "readwrite");
  void tx.objectStore("speaking_attempts").put(attempt);
  for (const e of events) void tx.objectStore("xp_events").put(e);
  void tx.objectStore("kv").put(persisted, KV_STATS);
  await tx.done;
  markDirty({ kind: "attempts" });
  markDirty({ kind: "stats" });
  return { awards: evaluation.awards, evaluation, stats: statsForToday(persisted, today), attempt };
}

export async function bestScores(sentenceKeys: string[]): Promise<Record<string, number>> {
  const db = await userDb();
  const out: Record<string, number> = {};
  await Promise.all(
    sentenceKeys.map(async (k) => {
      const all = await db.getAllFromIndex("speaking_attempts", "sentenceKey", k);
      if (all.length) out[k] = Math.max(...all.map((a) => a.overallScore));
    }),
  );
  return out;
}

/**
 * Bonus XP outside a take (combo hits, claimed daily quests). With `once`, the same source +
 * reference can only pay once per day, so a quest can't be claimed twice. Bonuses never touch the
 * streak: lastActiveDate only moves when the learner actually speaks.
 */
export async function awardBonusLocally(source: "combo" | "quest", xp: number, referenceId: string, opts: { once?: boolean; now?: Date } = {}): Promise<{ awarded: boolean; stats: UserStats }> {
  const now = opts.now ?? new Date();
  const today = dayKey(now);
  const db = await userDb();
  const stored = await loadStats();
  if (opts.once) {
    const todayEvents = await db.getAllFromIndex("xp_events", "dayKey", today);
    if (todayEvents.some((e) => e.source === source && e.referenceId === referenceId)) return { awarded: false, stats: statsForToday(stored, today) };
  }
  const gain = Math.max(0, Math.round(xp));
  const event: XpEventRecord = { id: newId(), source, xp: gain, referenceId, dayKey: today, createdAt: now.toISOString() };
  const stats: UserStats = {
    ...stored,
    lifetimeXp: stored.lifetimeXp + gain,
    dailyXp: stored.lastActiveDate === today ? stored.dailyXp + gain : stored.dailyXp,
  };
  const tx = db.transaction(["xp_events", "kv"], "readwrite");
  void tx.objectStore("xp_events").put(event);
  void tx.objectStore("kv").put(stats, KV_STATS);
  await tx.done;
  markDirty({ kind: "attempts" });
  markDirty({ kind: "stats" });
  return { awarded: true, stats: statsForToday(stats, today) };
}

/** Today's quest inputs from the local ledger: distinct sentences, best score, claimed quest ids. */
export async function questLedgerToday(now = new Date()): Promise<{ sentences: number; bestToday: number; claimed: string[] }> {
  const today = dayKey(now);
  const db = await userDb();
  const [attempts, events] = await Promise.all([db.getAllFromIndex("speaking_attempts", "dayKey", today), db.getAllFromIndex("xp_events", "dayKey", today)]);
  const counted = attempts.filter((a) => a.completenessScore >= 50 && a.durationMs >= 800);
  return {
    sentences: new Set(counted.map((a) => a.sentenceKey)).size,
    bestToday: counted.reduce((m, a) => Math.max(m, a.overallScore), 0),
    claimed: events.filter((e) => e.source === "quest" && e.referenceId).map((e) => e.referenceId!.split(":")[0]),
  };
}
