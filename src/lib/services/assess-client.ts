"use client";
import type { AssessmentResult } from "../providers/assessment/types";
import { getSupabase } from "../supabase/client";
import type { ContentSentence, UserSettings, UserStats } from "../types/domain";
import type { XpAward } from "../xp/rules";

export interface AssessResponse {
  result: AssessmentResult;
  /** Present when the server recorded the attempt + XP (signed-in learners). */
  ledger: { awards: XpAward[]; stats: UserStats } | null;
}

/** Send a take to /api/assess with the sentence's reference tokens and the learner's weights. */
export async function requestAssessment(
  sentence: ContentSentence,
  take: { blob: Blob; durationMs: number },
  settings: Pick<UserSettings, "assessmentWeights" | "dailySpeakingGoalMin">,
): Promise<AssessResponse> {
  const form = new FormData();
  form.append("audio", take.blob, "take.wav");
  form.append(
    "meta",
    JSON.stringify({
      sentenceId: sentence.id,
      referenceText: sentence.rawText,
      referenceTokens: sentence.tokens.map((t) => ({ text: t.text, start: t.start, end: t.end, pinyin: t.isHan ? t.pinyin : [] })),
      durationMs: Math.round(take.durationMs),
      weights: settings.assessmentWeights,
      dailyGoalSeconds: settings.dailySpeakingGoalMin * 60,
      tzOffsetMinutes: -new Date().getTimezoneOffset(),
    }),
  );
  const headers: Record<string, string> = {};
  const session = await getSupabase()?.auth.getSession();
  const token = session?.data.session?.access_token;
  if (token) headers.authorization = `Bearer ${token}`;
  const res = await fetch("/api/assess", { method: "POST", body: form, headers });
  if (!res.ok) throw new Error(`Chấm điểm thất bại (${res.status})`);
  return res.json();
}
