import { describe, expect, it } from "vitest";
import { EDITIONS, levelLabel, paletteVars } from "@/config/editions";
import { lemmaCandidates, rubyOf } from "@/lib/lang/ja/engine";
import { furiganaParts } from "@/lib/lang/ja/furigana";
import { toHiragana, toRomaji } from "@/lib/lang/ja/kana";
import { decompose } from "@/lib/lang/ko/hangul";
import { koCandidates } from "@/lib/lang/ko/stem";
import { romanizeKo, segmentKo } from "@/lib/lang/ko/engine";
import { jaIssues, koIssues } from "@/lib/speech/jk-feedback";

const word = (text: string, reading = text) => ({ text, start: 0, end: text.length, status: "mispronounced" as const, score: 40, syllables: [{ expected: reading, initialOk: false, finalOk: false, toneExpected: 0, score: 40 }] });

describe("editions", () => {
  it("has the three palettes and level systems", () => {
    expect(EDITIONS.zh.palette.strong).toBe("#FF3737");
    expect(EDITIONS.ja.palette.strong).toBe("#8C56D4");
    expect(EDITIONS.ko.palette.mid).toBe("#D77992");
    expect(levelLabel(EDITIONS.ja, 1)).toBe("JLPT N5");
    expect(levelLabel(EDITIONS.ja, 5)).toBe("JLPT N1");
    expect(levelLabel(EDITIONS.ko, 6)).toBe("TOPIK 6");
    expect(paletteVars(EDITIONS.ja.palette)["--accent-strong" as never]).toBe("#8C56D4");
  });
  it("offers only workspaces that have a dictionary of their own", () => {
    expect(EDITIONS.zh.workspaces.slice(0, 2)).toEqual(["en", "zh"]);
    expect(EDITIONS.zh.workspaces).toHaveLength(18);
    expect(EDITIONS.ja.workspaces).toEqual(["en", "vi", "ko", "zh", "fr", "de", "it"]);
    expect(EDITIONS.ko.workspaces).toEqual(["en", "ar", "es", "fr", "id"]);
    expect(EDITIONS.ja.storageNs).toBe("gaia_ja_studio");
    expect(EDITIONS.ko.storageNs).toBe("gaia_ko_studio");
  });
});

describe("Japanese engine", () => {
  it("de-inflects conjugated verbs", () => {
    expect(lemmaCandidates("食べました")).toContain("食べる");
    expect(lemmaCandidates("走っている")).toContain("走る");
  });
  it("puts furigana over kanji only", () => {
    expect(furiganaParts("食べる", "たべる")).toEqual([{ text: "食", ruby: "た" }, { text: "べる" }]);
    expect(rubyOf({ text: "ひらがな", pinyin: ["ひらがな"] })).toEqual([{ text: "ひらがな" }]);
  });
  it("converts kana", () => {
    expect(toHiragana("カタカナ")).toBe("かたかな");
    expect(toRomaji("きって")).toBe("kitte");
  });
  it("coaches っ, long vowels and ら行", () => {
    const keys = jaIssues(word("切手", "きって")).map((i) => i.key);
    expect(keys).toContain("ja_sokuon");
    expect(jaIssues(word("東京", "とうきょう")).map((i) => i.key)).toContain("ja_long");
    expect(jaIssues(word("ラーメン", "らーめん")).map((i) => i.key)).toEqual(expect.arrayContaining(["ja_r", "ja_long", "ja_n", "ja_pitch"]));
  });
});

describe("Korean engine", () => {
  it("strips particles and endings to the dictionary form", () => {
    expect(koCandidates("먹었어요")).toContain("먹다");
    expect(koCandidates("아름다운")).toContain("아름답다");
  });
  it("segments by eojeol and romanizes", () => {
    expect(segmentKo("저는 한국어를 공부해요.").filter((s) => s.text.trim()).map((s) => s.text)).toEqual(["저는", "한국어를", "공부해요", "."]);
    expect(romanizeKo("한국어")).toBe("hangugeo");
  });
  it("decomposes syllables into 초성·중성·종성", () => {
    expect(decompose("한")).toEqual({ cho: "ㅎ", jung: "ㅏ", jong: "ㄴ" });
    expect(decompose("a")).toBeNull();
  });
  it("coaches tense consonants, 어/오, 으/우 and linking", () => {
    expect(koIssues(word("빨리")).map((i) => i.key)).toContain("ko_tense");
    expect(koIssues(word("음악")).map((i) => i.key)).toEqual(expect.arrayContaining(["ko_eu_u", "ko_linking"]));
    expect(koIssues(word("거기")).map((i) => i.key)).toEqual(expect.arrayContaining(["ko_eo_o", "ko_plain"]));
  });
});
