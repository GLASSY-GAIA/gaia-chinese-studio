import { L } from "@/i18n/messages";
/**
 * XP rules engine — pure and shared by the local ledger (IndexedDB) and the server route that
 * writes `user_xp_events` with the service role. XP is only ever ADDED: every award is ≥ 0 and a
 * bad attempt simply earns less.
 *
 *   practiced a sentence  +5     score 60–79  +2     score 80–89  +5     score 90–100  +8
 *   new personal best     +5     every 10 different sentences in a day   +10
 *   daily speaking goal   +20    7-day streak (and every 7 days after)   +30
 *   streak milestones     day 1 +5 · 3 +10 · 5 +15 · 14 +20 · 30 +50 (on top of the 7-day bonus)
 *
 * Anti-farming:
 *   - an attempt only counts if the learner actually spoke (completeness ≥ 50, ≥ 0.8 s of audio);
 *   - diminishing returns on the same sentence in one day: attempts 1–3 full, 4–5 half, then 0;
 *   - attempt XP (practice + score + best) is capped per day; milestones are one-off per day.
 */

export type XpSource =
  | "sentence_practiced"
  | "score_60_79"
  | "score_80_89"
  | "score_90_100"
  | "personal_best"
  | "ten_sentences"
  | "daily_goal"
  | "streak_7"
  | "streak_milestone"
  /** Speaking combo bonus (consecutive takes ≥ 80): +2 at ×2, +4 from ×3. */
  | "combo"
  /** A claimed daily quest (NHIỆM VỤ HÔM NAY). */
  | "quest";

export const XP_RULES: Record<XpSource, number> = {
  sentence_practiced: 5,
  score_60_79: 2,
  score_80_89: 5,
  score_90_100: 8,
  personal_best: 5,
  ten_sentences: 10,
  daily_goal: 20,
  streak_7: 30,
  /** Placeholder: the actual amount depends on the milestone (STREAK_MILESTONE_XP). */
  streak_milestone: 5,
  combo: 2,
  quest: 15,
};

/** Streak lengths that get a celebration card; 7 is paid by streak_7, the rest by streak_milestone. */
export const STREAK_MILESTONES = [1, 3, 5, 7, 14, 30] as const;
export const STREAK_MILESTONE_XP: Record<number, number> = { 1: 5, 3: 10, 5: 15, 14: 20, 30: 50 };

export const XP_LIMITS = {
  /** Max XP per day from attempt-level rewards (practice, score band, personal best). */
  dailyAttemptCap: 300,
  /** Multiplier for the n-th attempt (0-based) at the same sentence on the same day. */
  repeatMultipliers: [1, 1, 1, 0.5, 0.5] as number[],
  /** How many "10 sentences" bonuses a day can hold. */
  maxTenSentenceBonusesPerDay: 5,
  minCompleteness: 50,
  minDurationMs: 800,
};

export const XP_SOURCE_LABEL_VI: Record<XpSource, string> = {
  sentence_practiced: L("Luyện một câu", "Practised a sentence"),
  score_60_79: L("Điểm 60–79", "Score 60–79"),
  score_80_89: L("Điểm 80–89", "Score 80–89"),
  score_90_100: L("Điểm 90–100", "Score 90–100"),
  personal_best: L("Kỷ lục mới", "New best"),
  ten_sentences: L("10 câu khác nhau", "10 different sentences"),
  daily_goal: L("Đạt mục tiêu ngày", "Daily goal reached"),
  streak_7: L("Chuỗi 7 ngày", "7-day streak"),
  streak_milestone: L("Mốc chuỗi ngày", "Streak milestone"),
  combo: "Combo",
  quest: L("Nhiệm vụ hôm nay", "Today's quest"),
};

const ATTEMPT_SOURCES = new Set<XpSource>(["sentence_practiced", "score_60_79", "score_80_89", "score_90_100", "personal_best"]);

export interface XpAward {
  source: XpSource;
  xp: number;
}

export interface AttemptInput {
  sentenceKey: string;
  overallScore: number;
  completenessScore: number;
  durationMs: number;
}

/** Ledger state for the learner's current day, read BEFORE this attempt is recorded. */
export interface DayState {
  todayEvents: ReadonlyArray<XpAward>;
  todayAttempts: ReadonlyArray<{ sentenceKey: string }>;
  /** Best overall score on this sentence before now (any day), or null if never attempted. */
  previousBest: number | null;
  speakingSecondsBefore: number;
  dailyGoalSeconds: number;
  /** Streak length including today (see nextStreak). */
  streak: number;
}

export interface XpEvaluation {
  awards: XpAward[];
  counted: boolean;
  /** Repeat multiplier applied to attempt XP (1, 0.5 or 0). */
  multiplier: number;
  /** True if the daily attempt cap trimmed this award. */
  capped: boolean;
  speakingSecondsAfter: number;
}

export function scoreBand(score: number): XpSource | null {
  if (score >= 90) return "score_90_100";
  if (score >= 80) return "score_80_89";
  if (score >= 60) return "score_60_79";
  return null;
}

export function evaluateAttempt(a: AttemptInput, day: DayState): XpEvaluation {
  const speakingSecondsAfter = day.speakingSecondsBefore + Math.max(0, Math.round(a.durationMs / 1000));
  const counted = a.completenessScore >= XP_LIMITS.minCompleteness && a.durationMs >= XP_LIMITS.minDurationMs;
  const none: XpEvaluation = { awards: [], counted, multiplier: 0, capped: false, speakingSecondsAfter };
  if (!counted) return { ...none, speakingSecondsAfter: day.speakingSecondsBefore };

  const priorSame = day.todayAttempts.filter((x) => x.sentenceKey === a.sentenceKey).length;
  const multiplier = XP_LIMITS.repeatMultipliers[priorSame] ?? 0;

  // Attempt-level awards.
  const raw: XpAward[] = [{ source: "sentence_practiced", xp: XP_RULES.sentence_practiced }];
  const band = scoreBand(a.overallScore);
  if (band) raw.push({ source: band, xp: XP_RULES[band] });
  if (day.previousBest !== null && a.overallScore > day.previousBest && a.overallScore >= 60)
    raw.push({ source: "personal_best", xp: XP_RULES.personal_best });

  const usedToday = day.todayEvents.filter((e) => ATTEMPT_SOURCES.has(e.source)).reduce((s, e) => s + e.xp, 0);
  let room = Math.max(0, XP_LIMITS.dailyAttemptCap - usedToday);
  let capped = false;
  const awards: XpAward[] = [];
  for (const r of raw) {
    const want = Math.floor(r.xp * multiplier);
    const xp = Math.min(want, room);
    if (xp < want) capped = true;
    room -= xp;
    if (xp > 0) awards.push({ source: r.source, xp });
  }

  // Milestones — independent of repeat multiplier and attempt cap, each at most once per trigger.
  const has = (s: XpSource) => day.todayEvents.filter((e) => e.source === s).length;
  const distinctBefore = new Set(day.todayAttempts.map((x) => x.sentenceKey));
  const isNewSentence = !distinctBefore.has(a.sentenceKey);
  const distinctAfter = distinctBefore.size + (isNewSentence ? 1 : 0);
  if (isNewSentence && distinctAfter % 10 === 0 && has("ten_sentences") < XP_LIMITS.maxTenSentenceBonusesPerDay)
    awards.push({ source: "ten_sentences", xp: XP_RULES.ten_sentences });
  if (!has("daily_goal") && day.dailyGoalSeconds > 0 && speakingSecondsAfter >= day.dailyGoalSeconds)
    awards.push({ source: "daily_goal", xp: XP_RULES.daily_goal });
  if (!has("streak_7") && day.streak > 0 && day.streak % 7 === 0) awards.push({ source: "streak_7", xp: XP_RULES.streak_7 });
  const bonus = STREAK_MILESTONE_XP[day.streak];
  if (bonus && !has("streak_milestone")) awards.push({ source: "streak_milestone", xp: bonus });

  return { awards, counted, multiplier, capped, speakingSecondsAfter };
}

/** Local calendar day "YYYY-MM-DD" for a timestamp and a UTC offset in minutes (east positive). */
export function dayKey(at: Date = new Date(), offsetMinutes = -at.getTimezoneOffset()): string {
  return new Date(at.getTime() + offsetMinutes * 60_000).toISOString().slice(0, 10);
}

/** Whole days between two YYYY-MM-DD keys (b − a). */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** Streak after practising on `today`: same day keeps it, next day extends it, a gap resets to 1. */
export function nextStreak(lastActiveDate: string | null, today: string, current: number): number {
  if (!lastActiveDate) return 1;
  const gap = daysBetween(lastActiveDate, today);
  if (gap <= 0) return Math.max(1, current);
  if (gap === 1) return current + 1;
  return 1;
}

export const totalXp = (awards: ReadonlyArray<XpAward>) => awards.reduce((s, a) => s + a.xp, 0);
