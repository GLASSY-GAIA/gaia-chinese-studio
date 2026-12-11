import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { AssessmentResult } from "../providers/assessment/types";
import { DEFAULT_STATS, type UserStats } from "../types/domain";
import { dayKey, evaluateAttempt, nextStreak, type XpAward, type XpEvaluation, type XpSource } from "./rules";

/**
 * Server-side ledger for signed-in learners. Reads today's ledger with the service role, runs the
 * shared rules engine, then writes attempt + events + stats atomically through
 * `public.record_speaking_attempt` (security definer, service_role only — see migration 0004).
 */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface ServerAttemptInput {
  userId: string;
  sentenceId: string;
  durationMs: number;
  dailyGoalSeconds: number;
  /** Learner's UTC offset in minutes (east positive) so "today" is their local day. */
  tzOffsetMinutes: number;
  result: AssessmentResult;
}

export async function recordAttemptOnServer(
  sb: SupabaseClient,
  input: ServerAttemptInput,
): Promise<{ awards: XpAward[]; evaluation: XpEvaluation; stats: UserStats }> {
  const now = new Date();
  const today = dayKey(now, input.tzOffsetMinutes);
  const dayStart = new Date(Date.parse(`${today}T00:00:00Z`) - input.tzOffsetMinutes * 60_000).toISOString();
  const sentenceId = UUID_RE.test(input.sentenceId) ? input.sentenceId : null;

  const [statsRow, todayEvents, todayAttempts, best] = await Promise.all([
    sb.from("user_stats").select("*").eq("user_id", input.userId).maybeSingle(),
    sb.from("user_xp_events").select("source_type, xp_amount").eq("user_id", input.userId).gte("created_at", dayStart),
    sb.from("speaking_attempts").select("sentence_id").eq("user_id", input.userId).gte("created_at", dayStart),
    sentenceId
      ? sb.from("speaking_attempts").select("overall_score").eq("user_id", input.userId).eq("sentence_id", sentenceId).order("overall_score", { ascending: false }).limit(1)
      : Promise.resolve({ data: [] as Array<{ overall_score: number }>, error: null }),
  ]);
  for (const r of [statsRow, todayEvents, todayAttempts, best]) if (r.error) throw r.error;

  const row = statsRow.data as Record<string, unknown> | null;
  const lastActive = (row?.last_active_date as string | null) ?? null;
  const sameDay = lastActive === today;
  const currentStreak = (row?.current_streak as number) ?? 0;
  const streak = nextStreak(lastActive, today, currentStreak);
  const speakingBefore = sameDay ? ((row?.daily_speaking_seconds as number) ?? 0) : 0;

  const evaluation = evaluateAttempt(
    { sentenceKey: input.sentenceId, overallScore: input.result.overallScore, completenessScore: input.result.completenessScore, durationMs: input.durationMs },
    {
      todayEvents: (todayEvents.data ?? []).map((e) => ({ source: e.source_type as XpSource, xp: e.xp_amount as number })),
      todayAttempts: (todayAttempts.data ?? []).map((a) => ({ sentenceKey: (a.sentence_id as string) ?? "" })),
      previousBest: best.data?.[0]?.overall_score ?? null,
      speakingSecondsBefore: speakingBefore,
      dailyGoalSeconds: input.dailyGoalSeconds,
      streak,
    },
  );

  const r = input.result;
  const { data, error } = await sb.rpc("record_speaking_attempt", {
    p_user_id: input.userId,
    p_sentence_id: sentenceId,
    p_scores: {
      overall: r.overallScore,
      pronunciation: r.pronunciationScore,
      tone: r.toneScore,
      fluency: r.fluencyScore,
      completeness: r.completenessScore,
    },
    p_words: r.words,
    p_duration_ms: Math.round(input.durationMs),
    p_provider: r.provider,
    p_events: evaluation.awards.map((a) => ({ source: a.source, xp: a.xp })),
    p_counted: evaluation.counted,
    p_day: today,
    p_streak: streak,
    p_speaking_seconds: evaluation.speakingSecondsAfter - speakingBefore,
  });
  if (error) throw error;
  const s = (Array.isArray(data) ? data[0] : data) as Record<string, unknown>;
  const stats: UserStats = {
    ...DEFAULT_STATS,
    lifetimeXp: Number(s.lifetime_xp ?? 0),
    dailyXp: Number(s.daily_xp ?? 0),
    dailySpeakingSeconds: Number(s.daily_speaking_seconds ?? 0),
    currentStreak: Number(s.current_streak ?? 0),
    longestStreak: Number(s.longest_streak ?? 0),
    lastActiveDate: (s.last_active_date as string) ?? null,
    currentHsk: Number(s.current_hsk ?? 3) as UserStats["currentHsk"],
  };
  return { awards: evaluation.awards, evaluation, stats };
}
