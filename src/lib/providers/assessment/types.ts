/**
 * ISpeechAssessmentProvider — syllable-level forced alignment + tone evaluation.
 *
 * Pipeline (see src/lib/speech/assess.ts):
 *   audio ─► provider.assess()  (raw word/syllable judgements + fluency/completeness)
 *         ─► finalizeAssessment()  (user weights → composite, status colours, Vietnamese feedback)
 * Real adapters (Azure, SpeechSuper, …) only need to fill the raw fields; scoring and feedback are
 * provider-agnostic.
 */

import type { SandhiRule } from "../../speech/tones";

export type WordStatus = "correct" | "needs_improvement" | "mispronounced" | "undetected";

export interface SyllableResult {
  expected: string; // tone-marked pinyin as written
  /** What the learner seemed to say (pinyin), when it differs. */
  heard?: string;
  initialOk: boolean;
  finalOk: boolean;
  /** Tone the learner should SAY (after sandhi). */
  toneExpected: number;
  /** Tone as written in the dictionary, when sandhi changed it. */
  toneWritten?: number;
  sandhi?: SandhiRule;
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
  /** Weights the overall score was computed with (normalised to sum 1). */
  weights?: AssessmentWeights;
  /** What the app's speech recognizer (zh-CN / ja-JP / ko-KR) heard, set in the browser. */
  recognition?: {
    /** speech: checked against the recognizer's transcript. acoustic: scored from the audio alone. */
    mode: "speech" | "acoustic";
    lang: string;
    transcript?: string;
    /** False when the recognizer heard a language other than the app's. */
    languageOk?: boolean;
  };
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

export { compositeScore, DEFAULT_WEIGHTS, normalizeWeights, statusForScore } from "../../speech/scoring";
