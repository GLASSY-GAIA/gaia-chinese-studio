import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { CoreDictionary } from "@/lib/dictionary/core";
import { DictionaryLookup } from "@/lib/dictionary/lookup";
import { DictionaryStore } from "@/lib/dictionary/store";
import { setHskData } from "@/lib/nlp/hsk";
import { cuesToSpans, ingestVideo } from "@/lib/pipeline/ingest-video";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import { getRepository } from "@/lib/storage/repository";
import { clipFileName, clipWindow } from "@/lib/video/clip";
import {
  alignTranslations,
  cueIndexAt,
  detectSubtitleFormat,
  formatClock,
  looksChinese,
  parseAss,
  parseSrt,
  parseSubtitles,
  parseTimestamp,
  parseVtt,
} from "@/lib/video/subtitles";
import { NativeSegmenter } from "./helpers";

const SRT = `﻿1
00:00:01,000 --> 00:00:03,500
<i>你好</i>，
欢迎来到咖啡馆。

2
00:00:04,000 --> 00:00:06,250 X1:10 X2:20
{\\an8}今天下雨了。

3
00:00:06,300 --> 00:00:06,300
空的

`;

const VTT = `WEBVTT
Kind: captions

NOTE this is a comment

intro
00:01.000 --> 00:03.500 align:start position:10%
<c.yellow>你好</c>，<00:02.000>欢迎！

00:00:04.000 --> 00:00:06.000
我们 &amp; 你们
`;

const ASS = `[Script Info]
Title: test

[V4+ Styles]
Format: Name, Fontname
Style: Default,Arial

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,{\\fad(200,200)}你好，\\N欢迎来到咖啡馆。
Comment: 0,0:00:02.00,0:00:03.00,Default,,0,0,0,,不要这个
Dialogue: 0,0:00:04.00,0:00:06.25,Default,,0,0,0,,今天下雨了，真冷。
Dialogue: 0,0:00:07.00,0:00:08.00,Default,,0,0,0,,{\\p1}m 0 0 l 100 0 100 100
`;

describe("subtitle parsing", () => {
  it("parses timestamps in every format", () => {
    expect(parseTimestamp("00:00:01,000")).toBe(1000);
    expect(parseTimestamp("01:02:03.456")).toBe(3723456);
    expect(parseTimestamp("02:03.5")).toBe(123500);
    expect(parseTimestamp("0:00:04.25")).toBe(4250); // ASS centiseconds
    expect(parseTimestamp("nope")).toBeNaN();
  });

  it("detects the format from name or content", () => {
    expect(detectSubtitleFormat(VTT)).toBe("vtt");
    expect(detectSubtitleFormat(ASS)).toBe("ass");
    expect(detectSubtitleFormat(SRT)).toBe("srt");
    expect(detectSubtitleFormat("", "x.SSA")).toBe("ass");
  });

  it("SRT: strips markup, joins Chinese lines without spaces, drops empty-duration cues", () => {
    const cues = parseSrt(SRT);
    expect(cues).toEqual([
      { startMs: 1000, endMs: 3500, text: "你好，欢迎来到咖啡馆。" },
      { startMs: 4000, endMs: 6250, text: "今天下雨了。" },
    ]);
  });

  it("VTT: skips header/NOTE, cue ids and settings, inline timestamps and entities", () => {
    const cues = parseVtt(VTT);
    expect(cues.map((c) => c.text)).toEqual(["你好，欢迎！", "我们 & 你们"]);
    expect(cues[0]).toMatchObject({ startMs: 1000, endMs: 3500 });
  });

  it("ASS: honours the Format line, \\N breaks, override tags; skips comments and drawings", () => {
    const cues = parseAss(ASS);
    expect(cues.map((c) => c.text)).toEqual(["你好，欢迎来到咖啡馆。", "今天下雨了，真冷。"]);
    expect(cues[1]).toMatchObject({ startMs: 4000, endMs: 6250 });
  });

  it("merges karaoke-style duplicate lines and sorts by time", () => {
    const src = `1\n00:00:05,000 --> 00:00:06,000\n后来\n\n2\n00:00:01,000 --> 00:00:02,000\n你好\n\n3\n00:00:02,000 --> 00:00:03,000\n你好\n`;
    const { cues } = parseSubtitles(src, "a.srt");
    expect(cues).toEqual([
      { startMs: 1000, endMs: 3000, text: "你好" },
      { startMs: 5000, endMs: 6000, text: "后来" },
    ]);
  });

  it("tells a Chinese track from a Vietnamese one", () => {
    expect(looksChinese(parseSrt(SRT))).toBe(true);
    expect(looksChinese([{ startMs: 0, endMs: 1, text: "Xin chào" }])).toBe(false);
  });
});

describe("timeline helpers", () => {
  const zh = [
    { startMs: 1000, endMs: 3000, text: "一" },
    { startMs: 3500, endMs: 6000, text: "二" },
    { startMs: 9000, endMs: 10000, text: "三" },
  ];
  it("aligns a Vietnamese track by time overlap", () => {
    const vi = [
      { startMs: 1100, endMs: 2900, text: "Một" },
      { startMs: 3400, endMs: 4500, text: "Hai," },
      { startMs: 4500, endMs: 6100, text: "hai nữa" },
    ];
    expect(alignTranslations(zh, vi)).toEqual(["Một", "Hai, hai nữa", null]);
  });

  it("finds the line at a timestamp (sticky between lines)", () => {
    expect(cueIndexAt(zh, 500)).toBe(-1);
    expect(cueIndexAt(zh, 1000)).toBe(0);
    expect(cueIndexAt(zh, 3200)).toBe(0);
    expect(cueIndexAt(zh, 7000)).toBe(1);
    expect(cueIndexAt(zh, 99999)).toBe(2);
  });

  it("formats clocks", () => {
    expect(formatClock(65_400)).toBe("1:05");
    expect(formatClock(3_725_000)).toBe("1:02:05");
    expect(formatClock(1_250, true)).toBe("0:01.2");
  });
});

describe("non-destructive clips", () => {
  it("adds pre/post-roll and clamps to the media", () => {
    expect(clipWindow({ startMs: 1000, endMs: 3000, preRollMs: 1500, postRollMs: 2000 }, 60_000)).toEqual({ fromMs: 0, toMs: 5000 });
    expect(clipWindow({ startMs: 58_000, endMs: 59_500, preRollMs: 1500, postRollMs: 2000 }, 60_000)).toEqual({ fromMs: 56_500, toMs: 60_000 });
    expect(clipWindow({ startMs: 5000, endMs: 6000, preRollMs: -5, postRollMs: 0 }, null)).toEqual({ fromMs: 5000, toMs: 6000 });
  });
  it("names exported files safely", () => {
    expect(clipFileName('雨天/咖啡馆: "1"', 125_000)).toBe("雨天_咖啡馆_1_2m05s.mp4");
    expect(clipFileName("雨天的咖啡馆 · Video mẫu", 7000)).toBe("雨天的咖啡馆_Video_mẫu_0m07s.mp4");
  });
});

describe("video ingestion", () => {
  beforeAll(() => setHskData(JSON.parse(fs.readFileSync("public/data/hsk.json", "utf8"))));

  it("maps each cue to an offset span over the joined transcript", () => {
    const { rawText, spans } = cuesToSpans([
      { startMs: 0, endMs: 1, text: "你好。" },
      { startMs: 2, endMs: 3, text: "再见！" },
    ]);
    expect(rawText).toBe("你好。\n再见！");
    for (const s of spans) expect(rawText.slice(s.start, s.end)).toBe(s.text);
    expect(spans.map((s) => s.paragraphIndex)).toEqual([0, 1]);
  });

  it("runs subtitles through the shared pipeline, keeps timings, prefers the Vietnamese track, stores media once", async () => {
    const DIR = path.join(__dirname, "..", "public", "dictionaries", "zh-vi-core");
    const core = new CoreDictionary(async (url: string) => JSON.parse(fs.readFileSync(path.join(DIR, url.split("/").pop()!.split("?")[0]), "utf8")), "/dictionaries/zh-vi-core", false);
    const lookup = new DictionaryLookup(new DictionaryStore("test-video"), core);
    const zh = parseSrt(SRT);
    const vi = [{ startMs: 1000, endMs: 3500, text: "Xin chào, chào mừng đến quán cà phê." }];
    const media = new Blob([new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112])], { type: "video/mp4" });
    const item = await ingestVideo(
      { title: "", media, mediaName: "demo.mp4", durationMs: 7000, cues: zh, format: "srt", viCues: vi },
      {},
      { segmenter: new NativeSegmenter(), lexicon: lookup, llm: new MockLLMProvider() },
    );
    expect(item.status).toBe("ready");
    expect(item.type).toBe("video");
    expect(item.title).toBe("demo");
    expect(item.mediaUrl).toBe(`idb:${item.id}`);
    const sentences = await getRepository().getSentences(item.id);
    expect(sentences.map((s) => [s.startMs, s.endMs])).toEqual([
      [1000, 3500],
      [4000, 6250],
    ]);
    // Raw text is never mutated; offsets point into it.
    for (const s of sentences) expect(item.rawText.slice(s.startChar, s.endChar)).toBe(s.rawText);
    expect(sentences[0].tokens.some((t) => t.text === "咖啡馆" || t.text === "咖啡")).toBe(true);
    expect(sentences[0].viTranslation).toBe(vi[0].text);
    expect(sentences[0].viTranslationSource).toBe("subtitle");
    // Line 2 had no Vietnamese cue. Without an LLM key the offline mock would only string word
    // glosses together, so the line stays untranslated (UI: "Chưa có bản dịch câu").
    expect(sentences[1].viTranslation).toBeNull();
    expect(sentences[1].viTranslationSource).toBeUndefined();
    const stored = await getRepository().mediaBlob(item);
    expect(stored?.size).toBe(8);
    await getRepository().deleteContent(item.id);
    expect(await getRepository().mediaBlob(item)).toBeNull();
  });
});

describe("saving a subtitle line", () => {
  it("creates a video_snippet: a time range with roll + context, never a copy of the video", async () => {
    const { useSaved } = await import("@/lib/state/saved");
    const { useVideo } = await import("@/lib/state/video");
    const { useSettings } = await import("@/lib/state/settings");
    useSettings.getState().update({ clipPreRollMs: 1000, clipPostRollMs: 2500 });
    const mk = (i: number, text: string, startMs: number, endMs: number) => ({
      id: `s${i}`,
      contentId: "vid",
      seqIndex: i,
      paragraphIndex: i,
      rawText: text,
      startChar: 0,
      endChar: text.length,
      startMs,
      endMs,
      tokens: [],
      pinyinText: "",
      viTranslation: null,
    });
    const lines = [mk(0, "你好。", 1000, 2000), mk(1, "今天下雨了。", 2500, 4000), mk(2, "再见！", 4500, 5000)];
    const now = new Date().toISOString();
    useVideo.getState().open(
      { id: "vid", userId: null, type: "video", title: "t", rawText: "", mediaUrl: null, durationMs: 6000, hskEstimate: null, progressCursor: 0, sentenceCount: 3, status: "ready", processedSentences: 3, createdAt: now, updatedAt: now },
      lines,
    );
    await useSaved.getState().toggleSentence(lines[1], "t");
    const item = useSaved.getState().items[0];
    expect(item).toMatchObject({
      itemType: "video_snippet",
      sentenceId: "s1",
      clipStartMs: 2500,
      clipEndMs: 4000,
      preRollMs: 1000,
      postRollMs: 2500,
      context: { prev: "你好。", current: "今天下雨了。", next: "再见！" },
    });
    expect(useSaved.getState().bySentence.s1).toBe(item.id);
    // Toggle again = unsave.
    await useSaved.getState().toggleSentence(lines[1], "t");
    expect(useSaved.getState().bySentence.s1).toBeUndefined();
  });
});
