import { L } from "@/i18n/messages";
import type { AssessmentResult, AssessmentWeights, WordStatus } from "../providers/assessment/types";

export const DEFAULT_WEIGHTS: AssessmentWeights = { pronunciation: 0.4, tone: 0.3, fluency: 0.2, completeness: 0.1 };

/** Clamp negatives to 0 and rescale so the weights sum to 1 (all-zero falls back to the defaults). */
export function normalizeWeights(w: Partial<AssessmentWeights> | undefined): AssessmentWeights {
  const raw = { ...DEFAULT_WEIGHTS, ...(w ?? {}) };
  const c = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
  const clean = { pronunciation: c(raw.pronunciation), tone: c(raw.tone), fluency: c(raw.fluency), completeness: c(raw.completeness) };
  const total = clean.pronunciation + clean.tone + clean.fluency + clean.completeness;
  if (!total) return { ...DEFAULT_WEIGHTS };
  return {
    pronunciation: clean.pronunciation / total,
    tone: clean.tone / total,
    fluency: clean.fluency / total,
    completeness: clean.completeness / total,
  };
}

export function compositeScore(
  s: Pick<AssessmentResult, "pronunciationScore" | "toneScore" | "fluencyScore" | "completenessScore">,
  w: Partial<AssessmentWeights> = DEFAULT_WEIGHTS,
): number {
  const n = normalizeWeights(w);
  const v = s.pronunciationScore * n.pronunciation + s.toneScore * n.tone + s.fluencyScore * n.fluency + s.completenessScore * n.completeness;
  return Math.max(0, Math.min(100, Math.round(v)));
}

/** Word colour thresholds: ≥80 correct (sage), 60–79 needs work (amber), >0 mispronounced (rose), 0 undetected (grey). */
export function statusForScore(score: number): WordStatus {
  if (score >= 80) return "correct";
  if (score >= 60) return "needs_improvement";
  if (score > 0) return "mispronounced";
  return "undetected";
}

export const STATUS_LABEL_VI: Record<WordStatus, string> = {
  correct: L("Chuẩn", "Correct"),
  needs_improvement: L("Cần luyện thêm", "Needs practice"),
  mispronounced: L("Phát âm sai", "Mispronounced"),
  undetected: L("Chưa nghe thấy", "Not heard"),
};
