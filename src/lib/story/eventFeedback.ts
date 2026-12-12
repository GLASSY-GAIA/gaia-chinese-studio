import type { PlayerChoiceOption, StoryEventState } from "@/types/story";
import { PASS_SCORE } from "./storyEngine";

/*
 * Four-dimension feedback after a scene: 听力 listening, 表达 expression, 词汇 vocabulary,
 * 语用礼貌 pragmatics & politeness, each 1–3 stars. Several replies can be right; the stars say
 * how well the chosen one fit, not whether it matched one answer key.
 */

export type FeedbackDim = "listening" | "expression" | "vocabulary" | "pragmatics";

export interface DimScore {
  dim: FeedbackDim;
  zh: string;
  en: string;
  vi: string;
  stars: 1 | 2 | 3;
}

const clamp = (n: number) => Math.max(1, Math.min(3, n)) as 1 | 2 | 3;

export function eventFeedback(state: Pick<StoryEventState, "wrongPicks" | "lastScore" | "needsPractice" | "consecutiveFails">, option: Pick<PlayerChoiceOption, "isOptimal" | "chineseTemplate" | "pragmaticNoteByLang"> | null): DimScore[] {
  const wrong = state.wrongPicks.length;
  const score = state.lastScore;
  const listening = clamp(3 - wrong);
  const expression = state.needsPractice ? 1 : score == null ? 2 : clamp(score >= 85 ? 3 : score >= PASS_SCORE ? 2 : 1);
  // Longer, fuller replies (or ones carrying the picked dish/sauce) use more of the scene's words.
  const len = option ? option.chineseTemplate.replace(/\{\w+\}/g, "菜菜").replace(/[，。？！、\s]/g, "").length : 0;
  const vocabulary = clamp(len >= 10 ? 3 : len >= 5 ? 2 : 1);
  const pragmatics = clamp(option?.isOptimal ? (wrong === 0 ? 3 : 2) : 1 + (wrong === 0 ? 1 : 0));
  return [
    { dim: "listening", zh: "听力", en: "Listening", vi: "Nghe", stars: listening },
    { dim: "expression", zh: "表达", en: "Speaking", vi: "Diễn đạt", stars: expression },
    { dim: "vocabulary", zh: "词汇", en: "Vocabulary", vi: "Từ vựng", stars: vocabulary },
    { dim: "pragmatics", zh: "语用礼貌", en: "Politeness", vi: "Lịch sự", stars: pragmatics },
  ];
}
