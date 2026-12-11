import type { HskStage, StoryChoice, StoryEvent } from "@/types/story";
import { PASS_SCORE } from "./storyEngine";

/*
 * Four-dimension feedback after a scene (美宜佳 and any story that opts in):
 *   听力 Listening   did the learner understand the NPC (wrong picks, replays)
 *   表达 Speaking    the pronunciation score of the reply they said
 *   词汇 Vocabulary  how many of the scene's words they looked at (hotspots, store walk)
 *   语用 Pragmatics  the register of the reply they chose (natural/polite vs merely OK)
 * Each dimension is 1–3 stars with one short tip. Pure function: unit-tested, no UI.
 */

export type Dimension = "listening" | "speaking" | "vocabulary" | "pragmatics" | "communicative" | "grammar" | "naturalness" | "pronunciation";

export const DIMENSION_LABEL: Record<Dimension, { zh: string; en: string; vi: string }> = {
  listening: { zh: "听力", en: "Listening", vi: "Nghe" },
  speaking: { zh: "表达", en: "Speaking", vi: "Diễn đạt" },
  vocabulary: { zh: "词汇", en: "Vocabulary", vi: "Từ vựng" },
  pragmatics: { zh: "语用礼貌", en: "Pragmatics", vi: "Lịch sự & ngữ dụng" },
  communicative: { zh: "沟通", en: "Communicative success", vi: "Giao tiếp thành công" },
  grammar: { zh: "语法", en: "Grammar", vi: "Ngữ pháp" },
  naturalness: { zh: "自然", en: "Naturalness", vi: "Tự nhiên" },
  pronunciation: { zh: "发音", en: "Pronunciation", vi: "Phát âm" },
};

export interface FeedbackInput {
  level: HskStage;
  /** Wrong replies picked before the right one. */
  wrongPicks: number;
  /** Times the learner replayed the NPC (normal or 🐢 slow). */
  replays: number;
  /** Best pronunciation score of the reply (null when the scene auto-advanced unscored). */
  score: number | null;
  needsPractice: boolean;
  /** The reply that was spoken. */
  chosen: Pick<StoryChoice, "isOptimal" | "pragmaticNoteByLang"> | null;
  /** The most natural reply of the turn (its note is the pragmatics tip). */
  optimal: Pick<StoryChoice, "chineseTemplate" | "pragmaticNoteByLang"> | null;
  /** Distinct words the learner opened in the scene (hotspots, surfaces, store-walk products). */
  wordsSeen: string[];
  event: Pick<StoryEvent, "hotspots" | "keyWords">;
}

export interface DimensionResult {
  dim: Dimension;
  stars: 1 | 2 | 3;
  tip: { en: string; vi: string };
}

export interface Feedback {
  dims: DimensionResult[];
  /** 1–3 overall (rounded mean). */
  overall: 1 | 2 | 3;
}

const clamp = (n: number): 1 | 2 | 3 => (n >= 3 ? 3 : n <= 1 ? 1 : 2);

/** The scene's key words: authored keyWords, else the non-NPC hotspot words. */
export function keyWordsOf(event: FeedbackInput["event"]): string[] {
  return event.keyWords?.length ? event.keyWords : event.hotspots.filter((h) => !h.isNpc).map((h) => h.word);
}

export function feedbackFor(f: FeedbackInput): Feedback {
  // Listening: no wrong picks and at most one replay is full marks; slow replays are fine at HSK 1–2.
  const replayAllowance = f.level <= 2 ? 2 : 1;
  const listening = clamp(3 - f.wrongPicks - (f.replays > replayAllowance ? 1 : 0));
  // Speaking: the score bands of the speaking engine.
  const speaking = f.needsPractice || f.score == null ? 1 : f.score >= 85 ? 3 : f.score >= PASS_SCORE ? 2 : 1;
  // Vocabulary: distinct words opened in the scene (two or more is full marks).
  const keys = keyWordsOf(f.event);
  const vocabulary = clamp(1 + Math.min(2, new Set(f.wordsSeen).size));
  // Pragmatics: the most natural reply is full marks; a fitting but plainer one is good.
  const pragmatics = clamp((f.chosen?.isOptimal ? 3 : f.chosen ? 2 : 1) - (f.wrongPicks >= 2 ? 1 : 0));

  const keyList = keys.slice(0, 3).join(" · ");
  const dims: DimensionResult[] = [
    {
      dim: "listening",
      stars: listening,
      tip:
        listening === 3
          ? { en: "You understood them first time.", vi: "Bạn hiểu ý người nói ngay lần đầu." }
          : { en: "Replay the line with 🐢 0.75× and listen for the question word before choosing.", vi: "Nghe lại câu bằng 🐢 0.75× và chú ý từ để hỏi trước khi chọn." },
    },
    {
      dim: "speaking",
      stars: speaking,
      tip:
        speaking === 3
          ? { en: "Clear and natural. Keep that rhythm.", vi: "Rõ ràng và tự nhiên. Giữ nhịp như vậy nhé." }
          : speaking === 2
            ? { en: "Understood. Open Details to see which tones slipped.", vi: "Đã hiểu được. Mở Chi tiết để xem thanh điệu nào bị lệch." }
            : { en: "This line went to SPEAKING review. Practise it with Hear it first.", vi: "Câu này đã vào LUYỆN NÓI. Hãy nghe mẫu rồi luyện lại." },
    },
    {
      dim: "vocabulary",
      stars: vocabulary,
      tip:
        vocabulary === 3
          ? { en: `Good exploring. Key words here: ${keyList}.`, vi: `Khám phá tốt. Từ khoá ở đây: ${keyList}.` }
          : { en: `Tap things in the scene to learn them. Try: ${keyList}.`, vi: `Chạm vào đồ vật trong cảnh để học từ. Thử: ${keyList}.` },
    },
    {
      dim: "pragmatics",
      stars: pragmatics,
      tip:
        f.chosen?.pragmaticNoteByLang
          ? { en: f.chosen.pragmaticNoteByLang.en, vi: f.chosen.pragmaticNoteByLang.vi }
          : pragmatics === 3
            ? { en: "That's exactly how people say it in China.", vi: "Đúng kiểu người ta nói ở Trung Quốc." }
            : f.optimal
              ? { en: `It works. Even more natural: ${f.optimal.chineseTemplate}`, vi: `Câu này được. Tự nhiên hơn nữa: ${f.optimal.chineseTemplate}` }
              : { en: "It works. Polite openers like 请问 / 麻烦您 help too.", vi: "Câu này được. Mở đầu lịch sự như 请问 / 麻烦您 cũng giúp ích." },
    },
  ];
  const overall = clamp(Math.round(dims.reduce((s, d) => s + d.stars, 0) / dims.length));
  return { dims, overall };
}

/**
 * 瑞幸咖啡: five facets. Getting the message across is scored on its own, apart from small slips:
 *   沟通 Communicative success  picked a reply that works here (wrong picks lower it)
 *   语法 Grammar               the reply was said through (every authored reply is grammatical; an
 *                             auto-advanced scene means the sentence still needs practice)
 *   自然 Naturalness           the most natural wording vs. a plainer one that still works
 *   发音 Pronunciation         the speaking score
 *   语用 Pragmatics            register and politeness for this person and moment, and listening first
 */
export function facetsFor(f: FeedbackInput): Feedback {
  const base = feedbackFor(f);
  const get = (d: Dimension) => base.dims.find((x) => x.dim === d)!;
  const communicative = clamp(3 - f.wrongPicks);
  const grammar: 1 | 2 | 3 = f.needsPractice ? 1 : f.score != null && f.score >= PASS_SCORE ? 3 : 2;
  const naturalness: 1 | 2 | 3 = f.chosen?.isOptimal ? 3 : f.chosen ? 2 : 1;
  const listening = get("listening").stars;
  const pragmatics = clamp(Math.round((get("pragmatics").stars + listening) / 2));
  const dims: DimensionResult[] = [
    {
      dim: "communicative",
      stars: communicative,
      tip: communicative === 3 ? { en: "Message across first time.", vi: "Truyền đạt được ngay lần đầu." } : { en: "Listen for what they're asking, then answer that exactly.", vi: "Nghe họ đang hỏi gì, rồi trả lời đúng điều đó." },
    },
    {
      dim: "grammar",
      stars: grammar,
      tip: grammar === 3 ? { en: "Sentence said cleanly.", vi: "Câu nói trọn vẹn, rõ ràng." } : { en: "Say the whole sentence once more, slowly: structure first, speed later.", vi: "Nói lại cả câu một lần, chậm thôi: cấu trúc trước, tốc độ sau." },
    },
    {
      dim: "naturalness",
      stars: naturalness,
      tip: naturalness === 3 ? { en: "That's how a local would say it.", vi: "Đúng kiểu người bản xứ nói." } : f.optimal ? { en: `Even more natural: ${f.optimal.chineseTemplate}`, vi: `Tự nhiên hơn: ${f.optimal.chineseTemplate}` } : { en: "It works; there's a smoother way too.", vi: "Câu này được; còn cách nói mượt hơn." },
    },
    { dim: "pronunciation", stars: get("speaking").stars, tip: get("speaking").tip },
    { dim: "pragmatics", stars: pragmatics, tip: get("pragmatics").tip },
  ];
  const overall = clamp(Math.round(dims.reduce((s, d) => s + d.stars, 0) / dims.length));
  return { dims, overall };
}
