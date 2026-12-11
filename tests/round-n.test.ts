import { describe, expect, it } from "vitest";
import { fixCompatChars, needsNormalizing, normalizeChineseText, normalizeSameLength } from "@/lib/chinese/normalizeChineseText";
import { contextualPinyin } from "@/lib/nlp/annotate";
import { sanitizeForTts } from "@/lib/nlp/text";
import { biliFrameCell, parseYtStoryboardSpec, snippetFrameSec, ytFrameCell } from "@/lib/video/frames";
import { cleanOcrText } from "@/lib/ocr/chineseOcr";
import { medianPath, strokeMatches } from "@/components/sentence/StrokeOrder";

describe("normalizeChineseText", () => {
  it("maps Kangxi radicals and compatibility ideographs to standard characters", () => {
    expect(fixCompatChars("⼯作没有价值，⼤家先想想看：⼈原本")).toBe("工作没有价值，大家先想想看：人原本");
    expect(fixCompatChars("⼀")).toBe("一");
    expect(fixCompatChars("豈")).toBe("豈");
    // Chinese punctuation is never turned into ASCII.
    expect(normalizeChineseText("你好，世界！（测试）：；？", { simplify: false })).toBe("你好，世界！（测试）：；？");
    expect(normalizeChineseText("ＡＢＣ１２３")).toBe("ABC123");
  });
  it("strips zero-width / control characters and odd spaces, keeps paragraphs", () => {
    expect(normalizeChineseText("你​好﻿­吗　　\n\n\n\n再见 朋友", { simplify: false })).toBe("你好吗\n\n再见 朋友");
    expect(needsNormalizing("你好")).toBe(false);
    expect(needsNormalizing("⼤家")).toBe(true);
    expect(needsNormalizing("a​b")).toBe(true);
  });
  it("converts Traditional to Simplified (auto for passages, always for OCR)", () => {
    expect(normalizeChineseText("我們今天在學校裡學習中文，這個問題很難。")).toBe("我们今天在学校里学习中文，这个问题很难。");
    // OCR line breaks inside a paragraph are joined (formatChineseParagraphs).
    expect(cleanOcrText("我 們 今 天\n學 習 中 文 。")).toBe("我们今天学习中文。");
  });
  it("keeps offsets when used for pinyin and TTS", () => {
    const s = "⼯作​好";
    expect(normalizeSameLength(s)).toHaveLength(s.length);
    const py = contextualPinyin("⼯作");
    expect(py.get(0)).toBe("gōng");
    expect(py.get(1)).toBe("zuò");
    expect(sanitizeForTts("⼤家​好")).toBe("大家好");
  });
  it("gives a pinyin syllable to rare CJK Extension A characters", () => {
    expect(contextualPinyin("㐀").get(0)).toBe("qiū");
  });
});

describe("stroke order (medians only)", () => {
  const median = [
    [100, 500],
    [500, 500],
    [900, 500],
  ];
  it("draws a median as a polyline path", () => {
    expect(medianPath(median)).toBe("M 100 500 L 500 500 L 900 500");
  });
  it("accepts a traced stroke along the median and rejects a reversed or distant one", () => {
    const along: Array<[number, number]> = [
      [120, 520],
      [400, 490],
      [880, 510],
    ];
    expect(strokeMatches(along, median)).toBe(true);
    expect(strokeMatches([...along].reverse() as Array<[number, number]>, median)).toBe(false);
    expect(strokeMatches([[100, 100], [900, 100]], median)).toBe(false);
  });
});

describe("snippet frames", () => {
  const spec =
    "https://i.ytimg.com/sb/abcdefghijk/storyboard3_L$L/$N.jpg?sqp=XYZ|48#27#100#10#10#0#default#rs$A|80#45#100#10#10#2000#M$M#rs$B|160#90#100#5#5#2000#M$M#rs$C";
  it("finds the YouTube storyboard cell at a timestamp", () => {
    expect(parseYtStoryboardSpec(spec)?.levels).toHaveLength(3);
    // t=61s → frame 30 at 2s each → page 1 (25 per page), cell 5 → col 0, row 1.
    expect(ytFrameCell(spec, 200, 61)).toEqual({ url: "https://i.ytimg.com/sb/abcdefghijk/storyboard3_L2/M1.jpg?sqp=XYZ&sigh=rs$C", x: 0, y: 90, w: 160, h: 90 });
  });
  it("finds the Bilibili videoshot cell at a timestamp", () => {
    const d = { img_x_len: 10, img_y_len: 10, img_x_size: 160, img_y_size: 90, image: ["//i0.hdslb.com/a.jpg", "//i0.hdslb.com/b.jpg"], index: Array.from({ length: 150 }, (_, i) => i * 3) };
    expect(biliFrameCell(d, 34)).toEqual({ url: "https://i0.hdslb.com/a.jpg", x: 160, y: 90, w: 160, h: 90 });
    expect(biliFrameCell(d, 330)).toEqual({ url: "https://i0.hdslb.com/b.jpg", x: 0, y: 90, w: 160, h: 90 });
  });
  it("uses the middle of the clip", () => {
    expect(snippetFrameSec(10_000, 14_000)).toBe(12);
  });
});
