import { describe, expect, it } from "vitest";
import { annotateRaw, hasFullPinyin, sentenceFromItem, withPinyin } from "@/lib/nlp/ensure";
import type { ContentSentence } from "@/lib/types/domain";

const bare = (raw: string, tokens: ContentSentence["tokens"] = []): ContentSentence => ({
  id: "x",
  contentId: "c",
  seqIndex: 0,
  paragraphIndex: 0,
  rawText: raw,
  startChar: 0,
  endChar: raw.length,
  startMs: 1000,
  endMs: 2000,
  tokens,
  pinyinText: "",
  viTranslation: null,
});

describe("one pinyin path for TEXT and VIDEO", () => {
  it("annotates a subtitle cue that arrived without tokens", () => {
    const s = withPinyin(bare("我喜欢喝茶。"));
    expect(hasFullPinyin(s)).toBe(true);
    expect(s.pinyinText).toContain("xǐ");
    expect(s.tokens.map((t) => t.text).join("")).toBe("我喜欢喝茶。");
  });
  it("fills missing syllables without re-segmenting existing tokens", () => {
    const s = withPinyin(bare("你好", [{ text: "你好", start: 0, end: 2, isHan: true, pinyin: [], viGloss: "xin chào" }]));
    expect(s.tokens).toHaveLength(1);
    expect(s.tokens[0].viGloss).toBe("xin chào");
    expect(s.tokens[0].pinyin).toHaveLength(2);
  });
  it("returns an annotated sentence untouched", () => {
    const tokens = annotateRaw("谢谢");
    const s = bare("谢谢", tokens);
    expect(withPinyin(s)).toBe(s);
  });
  it("builds a stand-in for a saved snippet whose source is gone, matched by its clip range", () => {
    const s = sentenceFromItem({ id: "i1", contentId: "v", sentenceId: null, rawText: "加油", viTranslation: "Cố lên", clipStartMs: 5, clipEndMs: 9 });
    expect(s.pinyinText.replace(/\s/g, "")).toBe("jiāyóu");
    expect(s.mergedLineIds?.length).toBe(1);
    expect(s.startMs).toBe(5);
  });
});
