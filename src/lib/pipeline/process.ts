import { annotateTokens, applyReadingChoice, sentencePinyin } from "../nlp/annotate";
import { refineSegmentation, type LexiconSource } from "../nlp/refine";
import type { ISegmenter } from "../nlp/segmenter";
import { isHan, normalizeForLookup, wordsToSpans, type SentenceSpan } from "../nlp/text";
import type { ILLMProvider } from "../providers/llm/types";
import { newId } from "../storage/repository";
import type { ContentSentence, Token } from "../types/domain";

/**
 * The multi-stage, deterministic-first sentence pipeline:
 *
 *   1. normalize (offset-preserving)
 *   2. jieba segmentation           — ISegmenter (never an LLM)
 *   3. dictionary refinement        — chengyu merge / unknown-word split
 *   4. layers                       — pinyin, Hán-Việt, Vietnamese word gloss, HSK
 *   5. LLM tie-break                — only for tokens whose readings truly conflict
 *   6. LLM sentence translation     — natural Vietnamese (mock composes glosses offline)
 */

export interface PipelineDeps {
  segmenter: ISegmenter;
  lexicon: LexiconSource;
  llm: ILLMProvider;
}

export interface ProcessOptions {
  contentId: string;
  /** Global seq index of the first span in this batch. */
  startSeq: number;
  translate: boolean;
  context?: string;
}

export async function processSentences(
  spans: SentenceSpan[],
  deps: PipelineDeps,
  opts: ProcessOptions,
): Promise<ContentSentence[]> {
  if (spans.length === 0) return [];
  const normalized = spans.map((s) => normalizeForLookup(s.text));

  // 2. Segment (one batched call).
  const cuts = await deps.segmenter.cutMany(normalized);

  // 3. Refine each sentence with the dictionaries.
  const refined = await Promise.all(
    normalized.map((n, i) => refineSegmentation(wordsToSpans(n, cuts[i]), deps.lexicon)),
  );

  // 4. One batched dictionary query for every token + every Han character.
  const keys = new Set<string>();
  for (const r of refined)
    for (const t of r) {
      if (!isHan(t.text)) continue;
      keys.add(t.text);
      for (const c of t.text) if (isHan(c)) keys.add(c);
    }
  const entries = await deps.lexicon.entriesFor([...keys]);

  const annotated = refined.map((r, i) => annotateTokens(normalized[i], r, entries));
  // Restore raw surface text in tokens (normalization is 1:1 so offsets are identical).
  annotated.forEach((a, i) => {
    a.tokens = a.tokens.map((t) => ({ ...t, text: spans[i].text.slice(t.start, t.end) }));
  });

  // 5. LLM tie-break for genuinely ambiguous readings.
  const ambiguousItems = annotated.flatMap((a, si) =>
    a.ambiguous.map((amb) => ({
      id: `${si}:${amb.tokenIndex}`,
      sentence: spans[si].text,
      token: amb.text,
      candidates: amb.candidates,
      contextualReading: amb.contextualReading,
    })),
  );
  if (ambiguousItems.length) {
    try {
      const res = await deps.llm.disambiguate({ items: ambiguousItems });
      for (const choice of res.choices) {
        const [si, ti] = choice.id.split(":").map(Number);
        const item = ambiguousItems.find((x) => x.id === choice.id);
        const cand = item?.candidates[choice.index];
        if (cand && annotated[si]?.tokens[ti])
          annotated[si].tokens[ti] = applyReadingChoice(annotated[si].tokens[ti], cand.reading, cand.gloss);
      }
    } catch (err) {
      console.warn("[pipeline] disambiguation failed; keeping contextual readings", err);
    }
  }

  // 6. Sentence translation.
  const translations = new Map<number, { vi: string; source: string }>();
  if (opts.translate) {
    try {
      const res = await deps.llm.translate({
        context: opts.context,
        items: annotated.map((a, i) => ({
          id: String(i),
          text: spans[i].text,
          tokens: a.tokens.map((t: Token) => ({ text: t.text, pinyin: t.pinyin.join(" "), gloss: t.viGloss })),
        })),
      });
      // The offline mock only strings word glosses together: keep the sentence untranslated instead
      // (the UI shows "Chưa có bản dịch câu" and per-word lookups still work).
      if (res.provider !== "mock") for (const t of res.translations) translations.set(Number(t.id), { vi: t.vi, source: res.provider });
    } catch (err) {
      console.warn("[pipeline] translation failed", err);
    }
  }

  return spans.map((s, i) => ({
    id: newId(),
    contentId: opts.contentId,
    seqIndex: opts.startSeq + i,
    paragraphIndex: s.paragraphIndex,
    rawText: s.text,
    startChar: s.start,
    endChar: s.end,
    startMs: null,
    endMs: null,
    tokens: annotated[i].tokens,
    pinyinText: sentencePinyin(annotated[i].tokens),
    viTranslation: translations.get(i)?.vi ?? null,
    viTranslationSource: translations.get(i)?.source,
  }));
}
