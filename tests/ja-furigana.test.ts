import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { annotateJa, fallbackParts, kanjiReading, rubyOf, segmentJa, setJaReadings } from "@/lib/lang/ja/engine";
import { normalizeJapaneseKanji } from "@/lib/lang/ja/s2j";
import { levelLabel, EDITIONS } from "@/config/editions";

const pub = (f: string) => JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", f), "utf8"));

// The reading tables ship with the Japanese app only.
const HAS_JA = fs.existsSync(path.join(__dirname, "..", "public", "data", "ja-kanji.json"));
beforeAll(() => {
  if (HAS_JA) setJaReadings(pub("data/ja-readings.json"), pub("data/ja-kanji.json"));
});

/** Every kanji in the sentence, with the ruby over it ("" when bare). */
function rubyMap(sentence: string) {
  const text = normalizeJapaneseKanji(sentence);
  const { tokens } = annotateJa(text, segmentJa(text), new Map(), "en");
  const out: Array<[string, string]> = [];
  for (const t of tokens) for (const p of rubyOf(t)) out.push([p.text, p.ruby ?? ""]);
  return { text, out, bareKanji: out.filter(([t, r]) => /\p{Script=Han}/u.test(t) && !r).map(([t]) => t) };
}

describe.skipIf(!HAS_JA)("furigana over every kanji", () => {
  it.each(["そして川の両側には桜の木があります", "川の両サイドに", "桜の木", "向こう側", "とても绮丽です", "向こう側に渡る"])("%s has no bare kanji", (s) => {
    expect(rubyMap(s).bareKanji).toEqual([]);
  });

  it("reads the words the learner reported", () => {
    expect(rubyMap("そして川の両側に").out).toContainEqual(["両側", "りょうがわ"]);
    expect(rubyMap("川の両サイドに").out).toContainEqual(["両", "りょう"]);
    expect(rubyMap("桜の木").out).toEqual(expect.arrayContaining([["桜", "さくら"], ["木", "き"]]));
    const mukou = rubyMap("向こう側").out.filter(([, r]) => r);
    expect(mukou.map(([t, r]) => `${t}:${r}`).join(" ")).toMatch(/向:む .*側:がわ/);
  });

  it("never puts ruby over kana", () => {
    for (const [t, r] of rubyMap("そしてシェイシンゴがあります").out) expect(r).toBe("");
    expect(rubyMap("川の両サイドに").out).toContainEqual(["サイド", ""]);
  });

  it("Simplified codepoints in captions become Japanese kanji (绮丽 → 綺麗)", () => {
    expect(normalizeJapaneseKanji("绮丽")).toBe("綺麗");
    expect(normalizeJapaneseKanji("樱的侧两")).toBe("桜的側両");
    // Shared characters are never touched; the string keeps its length (offsets stay 1:1).
    expect(normalizeJapaneseKanji("国学干台余")).toBe("国学干台余");
    const r = rubyMap("とても绮丽です");
    expect(r.text).toBe("とても綺麗です");
    expect(r.out).toContainEqual(["綺麗", "きれい"]);
  });

  it("old lines stored without a reading still get ruby at render", () => {
    expect(rubyOf({ text: "桜の", pinyin: [] })).toEqual([{ text: "桜", ruby: "さくら" }, { text: "の" }]);
    expect(rubyOf({ text: "绮", pinyin: [] })[0].ruby).toBe("き");
  });

  it("kanji readings follow okurigana and position", () => {
    expect(kanjiReading("向", "こう")).toBe("む");
    expect(kanjiReading("両")).toBe("りょう");
    expect(fallbackParts("桜")).toEqual([{ text: "桜", ruby: "さくら" }]);
    expect(fallbackParts("両サイド")).toEqual([{ text: "両", ruby: "りょう" }, { text: "サイド" }]);
  });

  it("a noun glued to its particle is split (桜の → 桜 + の)", () => {
    expect(segmentJa("桜の木").map((x) => x.text)).toEqual(["桜", "の", "木"]);
  });

  it("家の側 keeps そば (側 after a particle is not the suffix がわ)", () => {
    expect(rubyMap("家の側").out).toContainEqual(["側", "そば"]);
  });
});

describe("JLPT labels on Japanese snippets", () => {
  it("levels read JLPT N5–N1, never HSK", () => {
    const ja = EDITIONS.ja;
    expect([1, 2, 3, 4, 5].map((l) => levelLabel(ja, l)).join(" ")).not.toMatch(/HSK/);
  });
});
