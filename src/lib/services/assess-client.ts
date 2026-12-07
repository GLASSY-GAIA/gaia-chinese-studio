"use client";
import { finalizeAssessment } from "@/lib/speech/assess";
import { L } from "@/i18n/messages";
import type { AssessmentResult } from "../providers/assessment/types";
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
  // XP is always recorded by the on-device ledger (guest-first); signed-in learners sync it to the cloud.
  const res = await fetch("/api/assess", { method: "POST", body: form });
  if (!res.ok) throw new Error(L(`Chấm điểm thất bại (${res.status})`, `Scoring failed (${res.status})`));
  const out = (await res.json()) as AssessResponse;
  // The server writes coaching tips in Vietnamese; re-derive them here in the workspace language
  // (finalizeAssessment is idempotent, so the scores are unchanged).
  return out.result ? { ...out, result: finalizeAssessment(out.result, out.result.weights) } : out;
}
