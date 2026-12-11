import { describe, expect, it } from "vitest";
import { cleanSubtitleCues, cleanSubtitleText, stripInlineReadings, stripOrphanParens } from "@/lib/video/cleanSubtitles";

describe("subtitle cleaning before translation", () => {
  it("strips kana readings after kanji and hanja after hangul", () => {
    expect(stripInlineReadings("私 木之本(きのもと) 桜(さくら)友枝(ともえだ)小学校 の4年生")).toBe("私 木之本 桜友枝小学校 の4年生");
    expect(cleanSubtitleText("木之本（きのもと）桜（さくら）")).toBe("木之本桜");
    expect(cleanSubtitleText("학교(學校)에 가요")).toBe("학교에 가요");
    // A real aside in kanji stays.
    expect(cleanSubtitleText("彼は（本当に）来た")).toBe("彼は（本当に）来た");
  });

  it("drops orphan halves of a reading split across lines or cues", () => {
    expect(stripOrphanParens(") さくらさーん ごはんができますよ")).toBe("さくらさーん ごはんができますよ");
    expect(stripOrphanParens("のもと）さくらさーん")).toBe("さくらさーん");
    expect(stripOrphanParens("私は木之本（きの")).toBe("私は木之本");
    expect(cleanSubtitleText(") さくらさーん ごはんができますよ")).toBe("さくらさーん ごはんができますよ");
  });

  it("drops Japanese and Korean sound captions", () => {
    for (const t of ["（ため息）", "[音楽]", "(sighs)", "♪", "（笑い声）", "[한숨]", "（足音）"]) expect(cleanSubtitleText(t)).toBe("");
    expect(cleanSubtitleText("（ため息）もういいよ")).toBe("もういいよ");
    const out = cleanSubtitleCues([
      { startMs: 0, endMs: 900, text: "（ため息）" },
      { startMs: 1000, endMs: 1900, text: "あや～ この音か" },
    ]);
    expect(out.map((c) => c.text)).toEqual(["あや～ この音か"]);
  });
});
