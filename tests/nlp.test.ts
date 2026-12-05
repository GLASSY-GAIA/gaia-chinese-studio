import { describe, expect, it } from "vitest";
import { numberedToMarked, readingKey, sameReading, splitSyllables, stripTones, toneOf } from "@/lib/nlp/pinyin-utils";
import { normalizeForLookup, splitSentences, wordsToSpans } from "@/lib/nlp/text";
import { contextualPinyin } from "@/lib/nlp/annotate";

describe("pinyin utils", () => {
  it("strips tones and builds search keys", () => {
    expect(stripTones("nǐ hǎo")).toBe("ni hao");
    expect(readingKey("Nǐ hǎo")).toBe("nihao");
    expect(readingKey("lǜ")).toBe("lv");
    expect(readingKey("lv̀")).toBe("lv");
  });
  it("reads tones", () => {
    expect(toneOf("mā")).toBe(1);
    expect(toneOf("má")).toBe(2);
    expect(toneOf("mǎ")).toBe(3);
    expect(toneOf("mà")).toBe(4);
    expect(toneOf("ma")).toBe(5);
    expect(toneOf("hao3")).toBe(3);
  });
  it("converts numbered pinyin", () => {
    expect(numberedToMarked("hao3")).toBe("hǎo");
    expect(numberedToMarked("lv4")).toBe("lǜ");
    expect(numberedToMarked("gou3")).toBe("gǒu");
    expect(numberedToMarked("ma5")).toBe("ma");
  });
  it("splits joined syllables", () => {
    expect(splitSyllables("lǎotàiyé", 3)).toEqual(["lǎo", "tài", "yé"]);
    expect(splitSyllables("ān jìng", 2)).toEqual(["ān", "jìng"]);
    expect(splitSyllables("xī'ān", 2)).toEqual(["xī", "ān"]);
  });
  it("compares readings", () => {
    expect(sameReading("háng", "háng")).toBe(true);
    expect(sameReading("xíng", "háng")).toBe(false);
  });
});

describe("text", () => {
  it("normalization preserves length/offsets", () => {
    const raw = "ＡＢＣ　１２３，你好";
    const n = normalizeForLookup(raw);
    expect(n.length).toBe(raw.length);
    expect(n.startsWith("ABC 123")).toBe(true);
  });
  it("splits sentences with exact offsets and paragraphs", () => {
    const raw = "  他说：“你好！”我们走吧。\n\n第二段？是的…\n";
    const s = splitSentences(raw);
    expect(s.map((x) => x.text)).toEqual(["他说：“你好！”", "我们走吧。", "第二段？", "是的…"]);
    for (const x of s) expect(raw.slice(x.start, x.end)).toBe(x.text);
    expect(s.map((x) => x.paragraphIndex)).toEqual([0, 0, 1, 1]);
  });
  it("re-aligns segmenter output", () => {
    const spans = wordsToSpans("我爱北京", ["我", "爱", "北京"]);
    expect(spans).toEqual([
      { text: "我", start: 0, end: 1 },
      { text: "爱", start: 1, end: 2 },
      { text: "北京", start: 2, end: 4 },
    ]);
  });
  it("contextual pinyin is keyed by offset", () => {
    const m = contextualPinyin("银行");
    expect(m.get(0)).toBe("yín");
    expect(m.get(1)).toBe("háng");
  });
});
