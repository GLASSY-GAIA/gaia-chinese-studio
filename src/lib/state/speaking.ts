"use client";
import { create } from "zustand";
import type { AssessmentResult } from "../providers/assessment/types";
import { requestAssessment } from "../services/assess-client";
import { outcomeLabelVi, type SrsOutcome } from "../srs/speaking";
import type { SrsSchedule } from "../types/domain";
import { bestScores, recordAttemptLocally } from "../xp/local-ledger";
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
  status: "assessing" | "done" | "error";
  result?: AssessmentResult;
  awards?: XpAward[];
  /** Object URL of the learner's take, for "nghe lại". */
  takeUrl?: string;
  /** Best overall score for this sentence before this attempt. */
  previousBest?: number;
  /** Saved snippets: where the SRS scheduler put the card after this take. */
  srs?: SrsOutcome;
  srsLabel?: string;
  error?: string;
  at: number;
}

interface SpeakingState {
  byKey: Record<string, SentencePractice>;
  /** Best score per sentence id (personal best is a property of the sentence, not the card). */
  best: Record<string, number>;
  assessTake(target: PracticeTarget, take: { blob: Blob; url: string; durationMs: number }): Promise<void>;
  loadBest(sentenceIds: string[]): Promise<void>;
  /** Close the result for a key and end its SRS "visit" (the next take counts as a new review). */
  dismiss(key: string): void;
  /** Close every result whose key matches (used when a list / stage unmounts). */
  dismissWhere(match: (key: string) => boolean): void;
}

/** SRS schedule of a saved item before the current visit; retries re-score from it. */
const visitBase = new Map<string, SrsSchedule | null>();

export const useSpeaking = create<SpeakingState>((set, get) => ({
  byKey: {},
  best: {},
  async assessTake(target, take) {
    const { key, sentence, savedItemId } = target;
    const prevUrl = get().byKey[key]?.takeUrl;
    if (prevUrl && prevUrl !== take.url) URL.revokeObjectURL(prevUrl);
    await get().loadBest([sentence.id]).catch(() => undefined);
    const previousBest = get().best[sentence.id];
    set((s) => ({ byKey: { ...s.byKey, [key]: { status: "assessing", takeUrl: take.url, previousBest, at: Date.now() } } }));
    try {
      const settings = useSettings.getState().settings;
      const { result, ledger } = await requestAssessment(sentence, take, settings);
      let awards: XpAward[];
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
        useProgress.getState().apply(local.stats, awards, { score: result.overallScore });
      }
      let srs: SrsOutcome | undefined;
      if (savedItemId) {
        const saved = useSaved.getState();
        if (!visitBase.has(savedItemId)) visitBase.set(savedItemId, saved.items.find((i) => i.id === savedItemId)?.srs ?? null);
        srs = (await saved.recordPractice(savedItemId, result.overallScore, visitBase.get(savedItemId))) ?? undefined;
      }
      set((s) => ({
        byKey: {
          ...s.byKey,
          [key]: { status: "done", result, awards, takeUrl: take.url, previousBest, srs, srsLabel: srs && outcomeLabelVi(srs), at: Date.now() },
        },
        best: { ...s.best, [sentence.id]: Math.max(previousBest ?? 0, result.overallScore) },
      }));
    } catch (err) {
      set((s) => ({
        byKey: {
          ...s.byKey,
          [key]: { status: "error", error: err instanceof Error ? err.message : "Lỗi chấm điểm", takeUrl: take.url, at: Date.now() },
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
