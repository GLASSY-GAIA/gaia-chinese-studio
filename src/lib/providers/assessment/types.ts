/**
 * ISpeechAssessmentProvider — phoneme/syllable forced alignment + tone
 * evaluation. Interface and a deterministic mock ship in Phase 1 so the
 * contract is fixed; the recording UI + visualizers land in Phase 2.
 */

export type WordStatus = "correct" | "needs_improvement" | "mispronounced" | "undetected";

export interface SyllableResult {
  expected: string; // tone-marked pinyin
  heard?: string;
  initialOk: boolean;
  finalOk: boolean;
  toneExpected: number;
  toneHeard?: number;
  score: number; // 0–100
}

export interface WordResult {
  text: string;
  start: number;
  end: number;
  status: WordStatus;
  score: number;
  syllables: SyllableResult[];
  feedbackVi?: string;
}

export interface AssessmentWeights {
  pronunciation: number;
  tone: number;
  fluency: number;
  completeness: number;
}

export const DEFAULT_WEIGHTS: AssessmentWeights = {
  pronunciation: 0.4,
  tone: 0.3,
  fluency: 0.2,
  completeness: 0.1,
};

export interface AssessmentResult {
  overallScore: number;
  pronunciationScore: number;
  toneScore: number;
  fluencyScore: number;
  completenessScore: number;
  words: WordResult[];
  /** Aggregated, learner-facing tone/initial/final tips (Vietnamese). */
  tips: string[];
  provider: string;
}

export interface AssessmentRequest {
  referenceText: string;
  referenceTokens: Array<{ text: string; start: number; end: number; pinyin: string[] }>;
  audio: ArrayBuffer;
  mimeType: string;
  durationMs: number;
  weights?: AssessmentWeights;
}

export interface ISpeechAssessmentProvider {
  readonly id: string;
  assess(req: AssessmentRequest): Promise<AssessmentResult>;
}

export function compositeScore(
  s: Pick<AssessmentResult, "pronunciationScore" | "toneScore" | "fluencyScore" | "completenessScore">,
  w: AssessmentWeights = DEFAULT_WEIGHTS,
): number {
  const total = w.pronunciation + w.tone + w.fluency + w.completeness || 1;
  return Math.round(
    (s.pronunciationScore * w.pronunciation + s.toneScore * w.tone + s.fluencyScore * w.fluency + s.completenessScore * w.completeness) /
      total,
  );
}

export function statusForScore(score: number): WordStatus {
  if (score >= 80) return "correct";
  if (score >= 60) return "needs_improvement";
  if (score > 0) return "mispronounced";
  return "undetected";
}
