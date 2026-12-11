"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { EDITION } from "@/config/appEdition";
import type { AssessmentResult } from "../providers/assessment/types";
import { finalizeAssessment } from "../speech/assess";
import type { RecognitionOutcome } from "../speech/recognition";
import { applyTranscript, isTargetLanguage } from "../speech/transcript-match";
import type { ContentSentence } from "../types/domain";
import { requestAssessment } from "../services/assess-client";
import { outcomeLabelVi, type SrsOutcome } from "../srs/speaking";
import type { SrsSchedule } from "../types/domain";
import { nextCombo } from "../gamify/quests";
import { awardBonusLocally, bestScores, recordAttemptLocally } from "../xp/local-ledger";
import type { XpAward } from "../xp/rules";
import type { PracticeTarget } from "./recorder";
import { useProgress } from "./progress";
import { useSaved } from "./saved";
import { useSettings } from "./settings";

/**
 * Speaking practice results, keyed by PRACTICE KEY (saved item id or sentence id — see
 * PracticeTarget). Evaluating target X only ever writes byKey[X], so sibling cards that show the
 * same sentence stay untouched. take → /api/assess → ledger (server or local) → HUD → SRS.
 */

export interface SentencePractice {
  /** noisy: the take was too noisy / quiet to score fairly; a tip is shown and nothing is recorded. */
  status: "assessing" | "done" | "error" | "noisy";
  /** Speech-to-noise ratio of the take (dB). */
  snrDb?: number;
  result?: AssessmentResult;
  awards?: XpAward[];
  /** Object URL of the learner's take, for "nghe lại". */
  takeUrl?: string;
  /** Best overall score for this sentence before this attempt. */
  previousBest?: number;
  /** Saved snippets: where the SRS scheduler put the card after this take. */
  srs?: SrsOutcome;
  srsLabel?: string;
  /** 🔥 Combo: consecutive takes scored ≥ 80 (0 or 1 = no combo yet). */
  combo?: number;
  error?: string;
  at: number;
}

interface SpeakingState {
  byKey: Record<string, SentencePractice>;
  /** Running combo across ĐỌC, VIDEO, ĐÃ LƯU and LUYỆN NÓI. */
  combo: number;
  /** Best score per sentence id (personal best is a property of the sentence, not the card). */
  best: Record<string, number>;
  assessTake(
    target: PracticeTarget,
    take: { blob: Blob; url: string; durationMs: number; snrDb?: number; noisy?: boolean; recognition?: RecognitionOutcome; audioSilent?: boolean },
  ): Promise<void>;
  loadBest(sentenceIds: string[]): Promise<void>;
  /** Close the result for a key and end its SRS "visit" (the next take counts as a new review). */
  dismiss(key: string): void;
  /** Close every result whose key matches (used when a list / stage unmounts). */
  dismissWhere(match: (key: string) => boolean): void;
}

/** SRS schedule of a saved item before the current visit; retries re-score from it. */
const visitBase = new Map<string, SrsSchedule | null>();

/**
 * Adds what the app's speech recognizer (Chinese zh-CN / Japanese ja-JP / Korean ko-KR) heard.
 * Azure already recognizes the speech itself, so its scores stay as they are; the on-device
 * estimate is checked against the transcript (words not heard, another language). With no
 * transcript (no recognizer, blocked network, Brave / Firefox) it stays an "Acoustic mode" score.
 */
export function withRecognition(
  result: AssessmentResult,
  sentence: Pick<ContentSentence, "tokens">,
  rec: RecognitionOutcome | undefined,
  weights?: AssessmentResult["weights"] | Partial<Record<keyof NonNullable<AssessmentResult["weights"]>, number>>,
): AssessmentResult {
  const lang = rec?.lang ?? EDITION.locale;
  const transcript = rec?.transcript?.trim() ?? "";
  if (!transcript) return { ...result, recognition: { mode: result.provider === "azure" ? "speech" : "acoustic", lang } };
  const languageOk = isTargetLanguage(transcript, EDITION.target);
  const recognition = { mode: "speech" as const, lang, transcript, languageOk };
  if (result.provider === "azure") return { ...result, recognition };
  const readings = result.words.map((w) => sentence.tokens.find((t) => t.start === w.start)?.pinyin?.join(""));
  const checked = finalizeAssessment(applyTranscript(result, transcript, EDITION.target, readings), weights ?? result.weights);
  return { ...checked, recognition };
}

/**
 * A neutral starting result built from the sentence (every word "correct" at 80): withRecognition
 * then marks what the recognizer did not hear. Used only when the audio itself was unusable.
 */
export function transcriptOnlyResult(sentence: Pick<ContentSentence, "tokens">, durationMs: number): AssessmentResult {
  const words = sentence.tokens
    .filter((t) => /[\p{L}\p{N}]/u.test(t.text))
    .map((t) => ({ text: t.text, start: t.start, end: t.end, status: "correct" as const, score: 80, syllables: [] }));
  const fluency = Math.max(40, Math.min(85, Math.round(85 - Math.max(0, durationMs / 1000 - words.length * 0.6) * 4)));
  return {
    overallScore: 80,
    pronunciationScore: 80,
    toneScore: 80,
    fluencyScore: fluency,
    completenessScore: 100,
    words,
    tips: [],
    provider: "transcript",
  };
}

export const useSpeaking = create<SpeakingState>((set, get) => ({
  byKey: {},
  combo: 0,
  best: {},
  async assessTake(target, take) {
    const { key, sentence, savedItemId } = target;
    const prevUrl = get().byKey[key]?.takeUrl;
    if (prevUrl && prevUrl !== take.url) URL.revokeObjectURL(prevUrl);
    // Too noisy (SNR < 6 dB) or almost no speech: a gentle tip, never a penalty (no score, XP or SRS change).
    // A take the recognizer understood is scored even when the audio looked noisy.
    if (take.noisy && !take.recognition?.transcript) {
      set((s) => ({ byKey: { ...s.byKey, [key]: { status: "noisy", takeUrl: take.url, snrDb: take.snrDb, at: Date.now() } } }));
      return;
    }
    await get().loadBest([sentence.id]).catch(() => undefined);
    const previousBest = get().best[sentence.id];
    set((s) => ({ byKey: { ...s.byKey, [key]: { status: "assessing", takeUrl: take.url, previousBest, at: Date.now() } } }));
    try {
      const settings = useSettings.getState().settings;
      // No usable audio but the recognizer heard the sentence: score from the transcript alone.
      const assessed =
        take.audioSilent && take.recognition?.transcript
          ? { result: transcriptOnlyResult(sentence, take.durationMs), ledger: null }
          : await requestAssessment(sentence, take, settings);
      const { ledger } = assessed;
      const result = withRecognition(assessed.result, sentence, take.recognition, settings.assessmentWeights);
      let awards: XpAward[];
      let combo = 0;
      if (ledger) {
        awards = ledger.awards;
        useProgress.getState().apply(ledger.stats, awards, { score: result.overallScore });
      } else {
        const local = await recordAttemptLocally(
          {
            sentenceKey: sentence.id,
            contentId: sentence.contentId,
            overallScore: result.overallScore,
            pronunciationScore: result.pronunciationScore,
            toneScore: result.toneScore,
            fluencyScore: result.fluencyScore,
            completenessScore: result.completenessScore,
            words: result.words,
            durationMs: take.durationMs,
            provider: result.provider,
          },
          { dailyGoalSeconds: settings.dailySpeakingGoalMin * 60 },
        );
        awards = local.awards;
        // A combo only grows on takes that earned XP (no farming one sentence).
        const step = nextCombo(get().combo, result.overallScore, local.evaluation.counted && awards.length > 0);
        combo = step.combo;
        let stats = local.stats;
        if (step.bonus > 0) {
          const bonus = await awardBonusLocally("combo", step.bonus, sentence.id);
          stats = bonus.stats;
          awards = [...awards, { source: "combo", xp: step.bonus }];
        }
        useProgress.getState().apply(stats, awards, { score: result.overallScore });
      }
      let srs: SrsOutcome | undefined;
      if (savedItemId) {
        const saved = useSaved.getState();
        if (!visitBase.has(savedItemId)) visitBase.set(savedItemId, saved.items.find((i) => i.id === savedItemId)?.srs ?? null);
        srs = (await saved.recordPractice(savedItemId, result.overallScore, visitBase.get(savedItemId))) ?? undefined;
      }
      set((s) => ({
        combo,
        byKey: {
          ...s.byKey,
          [key]: { status: "done", result, awards, takeUrl: take.url, previousBest, srs, srsLabel: srs && outcomeLabelVi(srs), combo, at: Date.now() },
        },
        best: { ...s.best, [sentence.id]: Math.max(previousBest ?? 0, result.overallScore) },
      }));
    } catch (err) {
      set((s) => ({
        byKey: {
          ...s.byKey,
          [key]: { status: "error", error: err instanceof Error ? err.message : L("Lỗi chấm điểm", "Scoring error"), takeUrl: take.url, at: Date.now() },
        },
      }));
    }
  },
  async loadBest(ids) {
    const missing = ids.filter((id) => !(id in get().best));
    if (!missing.length) return;
    const found = await bestScores(missing);
    set((s) => ({ best: { ...s.best, ...found } }));
  },
  dismissWhere(match) {
    for (const key of Object.keys(get().byKey)) if (match(key)) get().dismiss(key);
  },
  dismiss(key) {
    visitBase.delete(key);
    set((s) => {
      if (!(key in s.byKey)) return s;
      const { [key]: gone, ...rest } = s.byKey;
      if (gone?.takeUrl) URL.revokeObjectURL(gone.takeUrl);
      return { byKey: rest };
    });
  },
}));
