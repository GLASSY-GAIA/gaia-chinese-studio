import type { WordResult } from "../providers/assessment/types";
import type { ContentSentence, HskLevel, SavedItem, SpeakingAttempt } from "../types/domain";

/**
 * Personal Vocabulary Intelligence: the words YOU keep meeting in your own texts and videos,
 * ranked by how much they would pay off to practise:
 *   priority = log2(1 + encounters) × weakness
 * where weakness comes from your word-level speaking scores (and the SRS average of the word if you
 * saved it). Words met often but never spoken are listed separately so they don't drown out real
 * weak spots.
 */

export interface VocabInsight {
  word: string;
  pinyin: string;
  gloss: string | null;
  hsk: HskLevel | null;
  encounters: number;
  /** Distinct content items the word appears in. */
  sources: number;
  /** Average word-level speaking score (null = never spoken). */
  speakScore: number | null;
  speakSamples: number;
  /** SRS average of the saved vocab card, if any. */
  recallScore: number | null;
  savedId: string | null;
  priority: number;
  /** A sentence containing the word (for saving / context). */
  example: ContentSentence | null;
}

export interface VocabReport {
  weak: VocabInsight[];
  unspoken: VocabInsight[];
  distinctWords: number;
}

/** Score at or above which a word is not "weak". */
export const WEAK_BELOW = 75;
const MIN_UNSPOKEN_ENCOUNTERS = 3;
/** Grammar particles and pronouns: too common to be useful suggestions. */
const STOP = new Set(["的", "了", "是", "在", "我", "你", "他", "她", "它", "们", "和", "也", "就", "都", "吗", "呢", "吧", "啊", "这", "那", "有", "不", "个", "一", "很", "着", "过", "说", "要", "会", "上", "到", "我们", "你们", "他们"]);

export function analyzeVocab(
  sentences: ReadonlyArray<ContentSentence>,
  attempts: ReadonlyArray<Pick<SpeakingAttempt, "words">>,
  saved: ReadonlyArray<SavedItem>,
  limit = 12,
): VocabReport {
  const words = new Map<string, { n: number; sources: Set<string>; pinyin: string; gloss: string | null; hsk: HskLevel | null; example: ContentSentence }>();
  for (const s of sentences)
    for (const t of s.tokens) {
      if (!t.isHan || STOP.has(t.text)) continue;
      const w = words.get(t.text);
      if (w) {
        w.n++;
        w.sources.add(s.contentId);
        if (!w.gloss && t.viGloss) w.gloss = t.viGloss;
      } else
        words.set(t.text, { n: 1, sources: new Set([s.contentId]), pinyin: t.pinyin.join(" "), gloss: t.viGloss ?? null, hsk: t.hsk ?? null, example: s });
    }

  const spoken = new Map<string, number[]>();
  for (const a of attempts)
    for (const w of (a.words ?? []) as WordResult[]) {
      if (!w?.text || w.status === "undetected") continue;
      spoken.set(w.text, [...(spoken.get(w.text) ?? []), w.score]);
    }

  const savedVocab = new Map(saved.filter((i) => i.itemType === "vocab" && i.headword).map((i) => [i.headword!, i]));

  const all: VocabInsight[] = [...words.entries()].map(([word, w]) => {
    const scores = spoken.get(word) ?? [];
    const speakScore = scores.length ? Math.round(scores.reduce((s, x) => s + x, 0) / scores.length) : null;
    const sv = savedVocab.get(word);
    const recallScore = sv?.srs?.averageScore ?? null;
    const known = [speakScore, recallScore].filter((x): x is number => x != null);
    const weakness = known.length ? (100 - Math.min(...known)) / 100 : 0.5;
    return {
      word,
      pinyin: w.pinyin,
      gloss: w.gloss,
      hsk: w.hsk,
      encounters: w.n,
      sources: w.sources.size,
      speakScore,
      speakSamples: scores.length,
      recallScore,
      savedId: sv?.id ?? null,
      priority: Math.round(Math.log2(1 + w.n) * weakness * 100) / 100,
      example: w.example,
    };
  });

  const weak = all
    .filter((v) => (v.speakScore != null && v.speakScore < WEAK_BELOW) || (v.recallScore != null && v.recallScore < WEAK_BELOW))
    .sort((a, b) => b.priority - a.priority || b.encounters - a.encounters)
    .slice(0, limit);
  const unspoken = all
    .filter((v) => v.speakScore == null && v.recallScore == null && v.encounters >= MIN_UNSPOKEN_ENCOUNTERS)
    .sort((a, b) => b.encounters - a.encounters || b.sources - a.sources)
    .slice(0, limit);
  return { weak, unspoken, distinctWords: words.size };
}
