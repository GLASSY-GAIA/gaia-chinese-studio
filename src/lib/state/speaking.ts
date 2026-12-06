"use client";
import { create } from "zustand";
import type { AssessmentResult } from "../providers/assessment/types";
import { requestAssessment } from "../services/assess-client";
import type { ContentSentence } from "../types/domain";
import { bestScores, recordAttemptLocally } from "../xp/local-ledger";
import type { XpAward } from "../xp/rules";
import { useProgress } from "./progress";
import { useSettings } from "./settings";

/**
 * Speaking practice results per sentence: take → /api/assess → ledger (server or local) → HUD.
 */

export interface SentencePractice {
  status: "assessing" | "done" | "error";
  result?: AssessmentResult;
  awards?: XpAward[];
  /** Object URL of the learner's take, for "nghe lại". */
  takeUrl?: string;
  /** Best overall score before this attempt. */
  previousBest?: number;
  error?: string;
  at: number;
}

interface SpeakingState {
  bySentence: Record<string, SentencePractice>;
  best: Record<string, number>;
  assessTake(sentence: ContentSentence, take: { blob: Blob; url: string; durationMs: number }): Promise<void>;
  loadBest(sentenceIds: string[]): Promise<void>;
  dismiss(sentenceId: string): void;
}

export const useSpeaking = create<SpeakingState>((set, get) => ({
  bySentence: {},
  best: {},
  async assessTake(sentence, take) {
    const prevUrl = get().bySentence[sentence.id]?.takeUrl;
    if (prevUrl && prevUrl !== take.url) URL.revokeObjectURL(prevUrl);
    await get().loadBest([sentence.id]).catch(() => undefined);
    const previousBest = get().best[sentence.id];
    set((s) => ({ bySentence: { ...s.bySentence, [sentence.id]: { status: "assessing", takeUrl: take.url, previousBest, at: Date.now() } } }));
    try {
      const settings = useSettings.getState().settings;
      const { result, ledger } = await requestAssessment(sentence, take, settings);
      let awards: XpAward[];
      if (ledger) {
        awards = ledger.awards;
        useProgress.getState().apply(ledger.stats, awards);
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
        useProgress.getState().apply(local.stats, awards);
      }
      set((s) => ({
        bySentence: { ...s.bySentence, [sentence.id]: { status: "done", result, awards, takeUrl: take.url, previousBest, at: Date.now() } },
        best: { ...s.best, [sentence.id]: Math.max(previousBest ?? 0, result.overallScore) },
      }));
    } catch (err) {
      set((s) => ({
        bySentence: {
          ...s.bySentence,
          [sentence.id]: { status: "error", error: err instanceof Error ? err.message : "Lỗi chấm điểm", takeUrl: take.url, at: Date.now() },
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
  dismiss(id) {
    set((s) => {
      const { [id]: gone, ...rest } = s.bySentence;
      if (gone?.takeUrl) URL.revokeObjectURL(gone.takeUrl);
      return { bySentence: rest };
    });
  },
}));
