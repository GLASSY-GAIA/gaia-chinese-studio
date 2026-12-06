import type { AssessmentResult, AssessmentWeights } from "../providers/assessment/types";
import { buildFeedback } from "./feedback";
import { compositeScore, normalizeWeights, statusForScore } from "./scoring";

/**
 * Provider-agnostic finishing stage: re-derive word colours from scores (one set of thresholds for
 * every provider), recompute the composite with the learner's weights, attach Vietnamese coaching.
 */
export function finalizeAssessment(raw: AssessmentResult, weights?: Partial<AssessmentWeights>): AssessmentResult {
  const w = normalizeWeights(weights ?? raw.weights);
  const words = raw.words.map((word) => ({ ...word, status: word.status === "undetected" ? word.status : statusForScore(word.score) }));
  const fb = buildFeedback(words);
  const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
  const scores = {
    pronunciationScore: clamp(raw.pronunciationScore),
    toneScore: clamp(raw.toneScore),
    fluencyScore: clamp(raw.fluencyScore),
    completenessScore: clamp(raw.completenessScore),
  };
  return {
    ...raw,
    ...scores,
    overallScore: compositeScore(scores, w),
    words: fb.words,
    tips: fb.tips,
    weights: w,
  };
}
