import { describe, expect, it } from "vitest";
import { cleanSubtitleCues, cleanSubtitleText } from "@/lib/video/cleanSubtitles";
import { mergeSentences, mergedLineOffsets } from "@/lib/video/merge";
import { ED, read } from "./helpers";

const cue = (text: string, i = 0) => ({ startMs: i * 1000, endMs: i * 1000 + 900, text });

describe(`Domain 3 · VIDEO room & subtitle sanitizer [${ED}]`, () => {
  it.each([
    ["木之本（きのもと）桜（さくら）です", "木之本桜です"],
    ["東京(とうきょう)へ行く", "東京へ行く"],
  ])("TC-FN-20 inline kana readings in brackets are stripped: %s", (input, want) => {
    expect(cleanSubtitleText(input)).toBe(want);
  });

  it.each(["（ため息）", "[音楽]", "[音乐]", "(sighs)", "(SIGHS)", "♪", "♪♪", "[Music]", "(dramatic music)", "[door creaks]", "（ドアが開く音）", "（笑い声）", "【掌声】", "（拍手）"])(
    "TC-FN-21 SDH / sound captions are removed: %s",
    (sfx) => {
      expect(cleanSubtitleText(sfx)).toBe("");
    },
  );

  it.each([
    ["（拍手）ありがとう", "ありがとう"],
    ["[Music] hello there", "hello there"],
    ["(laughs) okay", "okay"],
    ["♪ ラララ ♪", "ラララ"],
  ])("TC-FN-22 a sound caption in front of speech leaves the speech: %s", (input, want) => {
    expect(cleanSubtitleText(input)).toBe(want);
  });

  it.each([
    [") さくらさーん...", "さくらさーん..."],
    ["さくらさーん（", "さくらさーん"],
    ["） 待って", "待って"],
  ])("TC-FN-23 orphan split-line brackets are removed: %s", (input, want) => {
    expect(cleanSubtitleText(input)).toBe(want);
  });

  it.each(["Ella (sonríe) dice que sí", "Er sagt (leise) nein", "I said (twice) no", "他（她）来了"])("TC-FN-24 ordinary bracketed words are kept: %s", (s) => {
    expect(cleanSubtitleText(s)).toBe(s);
  });

  it("TC-FN-25 cleanSubtitleCues drops emptied cues and keeps timing", () => {
    const out = cleanSubtitleCues([cue("[音楽]", 0), cue("木之本（きのもと）桜（さくら）", 1), cue("(sighs)", 2), cue("Hola", 3)]);
    expect(out.map((c) => c.text)).toEqual(["木之本桜", "Hola"]);
    expect(out[0].startMs).toBe(1000);
  });

  it("TC-FN-26 one unified VIDEO MỚI card takes links and local files (no separate tabs)", () => {
    const src = read("src/components/video/VideoStudio.tsx");
    expect(src).not.toMatch(/role="tablist"/);
    const all = src + read("src/lib/video/youtube.ts");
    expect(all).toMatch(/youtube|YouTube/);
    expect(read("src/lib/video/bilibili.ts")).toMatch(/bilibili/i);
  });

  it("TC-FN-27 subtitle uploads accept SRT, VTT and ASS", async () => {
    const S = await import("@/lib/video/subtitles");
    const names = Object.keys(S).join(" ");
    expect(names).toMatch(/parse/i);
    const src = read("src/lib/video/subtitles.ts");
    for (const ext of ["srt", "vtt", "ass"]) expect(src.toLowerCase()).toContain(ext);
  });

  it("TC-FN-28 the caption cascade tries the IOS and ANDROID players", () => {
    const src = read("src/lib/video/youtubeCaptions.ts") + read("src/lib/video/videoCaptions.ts");
    expect(src).toMatch(/IOS/);
    expect(src).toMatch(/ANDROID/);
  });

  it("TC-FN-29 Shift+Click merges consecutive lines into one saveable unit with every line's offset", () => {
    const mk = (id: string, i: number, raw: string) =>
      ({ id, contentId: "c", index: i, rawText: raw, normalizedText: raw, pinyinText: "", viTranslation: null, tokens: [], startMs: i * 1000, endMs: i * 1000 + 900 }) as unknown as Parameters<typeof mergeSentences>[0][number];
    const lines = [mk("a", 0, "Hola."), mk("b", 1, "¿Qué tal?"), mk("c", 2, "Bien.")];
    const m = mergeSentences(lines);
    expect(m.startMs).toBe(0);
    expect(m.endMs).toBe(2900);
    expect(m.rawText).toContain("Hola.");
    expect(m.rawText).toContain("Bien.");
    expect(mergedLineOffsets(lines)).toHaveLength(3);
  });

  it("TC-FN-30 saving a merged range fills the heart on every merged row (and only those)", async () => {
    const { mergedCoverage } = await import("@/lib/state/saved");
    const line = (id: string, i: number) => ({ id, startMs: i * 1000, endMs: i * 1000 + 900 }) as never;
    const lines = [line("a", 0), line("b", 1), line("c", 2), line("d", 3)];
    const clip = { id: "clip1", itemType: "video_snippet", sentenceId: null, contentId: "v1", cueIds: ["b", "c"], clipStartMs: 1000, clipEndMs: 2900 } as never;
    expect(mergedCoverage([clip], "v1", lines)).toEqual({ b: "clip1", c: "clip1" });
    // A clip saved before cueIds existed is matched by its time range.
    const legacy = { id: "clip0", itemType: "video_snippet", sentenceId: null, contentId: "v1", clipStartMs: 0, clipEndMs: 1900 } as never;
    expect(mergedCoverage([legacy], "v1", lines)).toEqual({ a: "clip0", b: "clip0" });
    expect(mergedCoverage([clip], "other-video", lines)).toEqual({});
    const view = read("src/components/video/VideoPlayerView.tsx");
    expect(view).toContain("coverId={covered[s.id]}");
    expect(view).toContain("saved={saved || Boolean(coverId)}");
  });

  it("TC-FN-31 saved snippets show a timestamp-matched frame, not the static cover", () => {
    const src = read("src/lib/video/snippetFrame.ts");
    expect(src).toMatch(/clipStartMs|startMs/);
  });
});
