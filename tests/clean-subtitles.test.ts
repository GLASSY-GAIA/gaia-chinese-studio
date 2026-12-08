import { describe, expect, it } from "vitest";
import { cleanSubtitleCues, cleanSubtitleText, isPinyinLine } from "@/lib/video/cleanSubtitles";
import { parseSubtitles } from "@/lib/video/subtitles";
import { prepareChineseCues } from "@/lib/video/clean";

const cue = (text: string, i = 0) => ({ startMs: i * 1000, endMs: i * 1000 + 900, text });

describe("cleanSubtitleCues", () => {
  it("drops pinyin-only lines (tone marks, tone numbers, toneless readings beside Chinese)", () => {
    expect(cleanSubtitleText("小猪妖\nxiǎo zhū yāo")).toBe("小猪妖");
    expect(cleanSubtitleText("你好\nni3 hao3")).toBe("你好");
    expect(cleanSubtitleText("你好吗\nni hao ma")).toBe("你好吗");
    expect(cleanSubtitleText("nǐ hǎo")).toBe("");
    // An English line beside Chinese stays (syllable count differs).
    expect(cleanSubtitleText("我们走吧\nHey man")).toBe("我们走吧\nHey man");
    expect(isPinyinLine("Hello there")).toBe(false);
    expect(isPinyinLine("ni hao")).toBe(false);
  });
  it("strips inline parenthetical pinyin", () => {
    expect(cleanSubtitleText("妖怪(yāoguài)来了")).toBe("妖怪来了");
    expect(cleanSubtitleText("妖怪（yao1 guai4）来了")).toBe("妖怪来了");
    expect(cleanSubtitleText("他说（我也不知道）")).toBe("他说（我也不知道）");
  });
  it("strips sound effects, CC tags and music notes", () => {
    for (const t of ["[音乐]", "[笑声]", "[掌声]", "[叹气]", "[脚步声]", "[音效]", "（音乐）", "（笑）", "（哭）", "【音效】", "(Music)", "(Laughter)", "(Applause)", "(Sighs)", "[SFX]", "♪ ♫"]) {
      expect(cleanSubtitleText(t)).toBe("");
      expect(cleanSubtitleText(`${t}走吧`)).toBe("走吧");
    }
  });
  it("strips leading speaker labels", () => {
    expect(cleanSubtitleText("【小猪妖】大王叫我来巡山")).toBe("大王叫我来巡山");
    expect(cleanSubtitleText("[旁白]：从前有座山")).toBe("从前有座山");
    expect(cleanSubtitleText("（熊教头）站好！")).toBe("站好！");
  });
  it("drops cues left empty and keeps timing", () => {
    const out = cleanSubtitleCues([cue("[音乐]", 0), cue("【旁白】（笑）", 1), cue("好的", 2)]);
    expect(out).toEqual([cue("好的", 2)]);
  });
  it("runs inside the SRT parser and the Chinese pipeline", () => {
    const srt = "1\n00:00:01,000 --> 00:00:02,000\n妖怪\nyāo guài\n\n2\n00:00:03,000 --> 00:00:04,000\n[掌声]\n\n3\n00:00:05,000 --> 00:00:06,000\n【小猪妖】我来了(wǒ lái le)\n";
    const { cues } = parseSubtitles(srt, "a.srt");
    const p = prepareChineseCues(cues);
    expect(p.cues.map((c) => c.text)).toEqual(["妖怪", "我来了"]);
    expect(p.secondary).toBeNull();
  });
});
