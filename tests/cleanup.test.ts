import { describe, expect, it, vi } from "vitest";
import type { ContentItem, ContentSentence } from "@/lib/types/domain";
import { itemSentence, linesInRange, mergeSentences, stableUuid } from "@/lib/video/merge";
import { SPEED_MAX, SPEED_MIN } from "@/lib/providers/tts/types";

const tok = (text: string, start: number) => ({ text, start, end: start + text.length, isHan: true, pinyin: [] as string[] });
const mk = (i: number, text: string, startMs: number, endMs: number, vi: string | null = null): ContentSentence => ({
  id: `l${i}`,
  contentId: "vid",
  seqIndex: i,
  paragraphIndex: i,
  rawText: text,
  startChar: 0,
  endChar: text.length,
  startMs,
  endMs,
  tokens: [tok(text.replace(/[。！]$/u, ""), 0)],
  pinyinText: `p${i}`,
  viTranslation: vi,
});
const lines = [mk(0, "你好", 1000, 2000, "Chào"), mk(1, "今天下雨了。", 2500, 4000, "Hôm nay mưa."), mk(2, "再见！", 4500, 5000)];
const now = new Date().toISOString();
const video: ContentItem = { id: "vid", userId: null, type: "video", title: "t", rawText: "", mediaUrl: null, durationMs: 6000, hskEstimate: null, progressCursor: 0, sentenceCount: 3, status: "ready", processedSentences: 3, createdAt: now, updatedAt: now };

describe("merging subtitle lines", () => {
  it("joins text, shifts tokens, spans first start → last end, and gets a stable uuid", () => {
    const m = mergeSentences(lines.slice(0, 2));
    expect(m.rawText).toBe("你好，今天下雨了。");
    expect(m.startMs).toBe(1000);
    expect(m.endMs).toBe(4000);
    expect(m.mergedLineIds).toEqual(["l0", "l1"]);
    expect(m.pinyinText).toBe("p0 p1");
    expect(m.viTranslation).toBe("Chào Hôm nay mưa.");
    const second = m.tokens.find((t) => t.text === "今天下雨了")!;
    expect(m.rawText.slice(second.start, second.end)).toBe("今天下雨了");
    expect(m.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(mergeSentences(lines.slice(0, 2)).id).toBe(m.id);
    expect(stableUuid("l0+l1")).not.toBe(stableUuid("l1+l2"));
    expect(mergeSentences([lines[1]])).toBe(lines[1]);
  });

  it("rebuilds a merged saved clip from its range", () => {
    expect(linesInRange(lines, 2500, 5000).map((l) => l.id)).toEqual(["l1", "l2"]);
    const byId = Object.fromEntries(lines.map((l) => [l.id, l]));
    const s = itemSentence({ sentenceId: null, contentId: "vid", itemType: "video_snippet", clipStartMs: 2500, clipEndMs: 5000 }, byId);
    expect(s?.rawText).toBe("今天下雨了。再见！");
    expect(itemSentence({ sentenceId: "l0", contentId: "vid", itemType: "video_snippet", clipStartMs: 1000, clipEndMs: 2000 }, byId)).toBe(lines[0]);
  });
});

describe("video multi-line selection", () => {
  it("extends, shrinks, shift-selects and saves the range as one clip", async () => {
    const { useVideo, selectedUnit } = await import("@/lib/state/video");
    const { useSaved, savedFor } = await import("@/lib/state/saved");
    const v = useVideo.getState();
    v.open(video, lines);
    v.seekToLine(0);
    useVideo.getState().extendRange();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    useVideo.getState().extendRange();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 2 });
    useVideo.getState().shrinkRange();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    useVideo.getState().clearRange();
    expect(useVideo.getState().range).toBeNull();
    useVideo.getState().seekToLine(1);
    useVideo.getState().selectTo(2);
    expect(useVideo.getState().range).toEqual({ start: 1, end: 2 });
    const unit = selectedUnit()!;
    expect(unit.startMs).toBe(2500);
    expect(unit.endMs).toBe(5000);

    await useSaved.getState().toggleSentence(unit, "t");
    const item = useSaved.getState().items.find((i) => i.clipStartMs === 2500)!;
    expect(item).toMatchObject({ itemType: "video_snippet", sentenceId: null, clipStartMs: 2500, clipEndMs: 5000 });
    expect(savedFor(useSaved.getState(), unit)?.id).toBe(item.id);
    await useSaved.getState().toggleSentence(unit, "t");
    expect(savedFor(useSaved.getState(), unit)).toBeUndefined();
  });

  it("keeps the 0.5×–2× speed range", async () => {
    const { useVideo } = await import("@/lib/state/video");
    expect([SPEED_MIN, SPEED_MAX]).toEqual([0.5, 2]);
    useVideo.getState().setRate(3);
    expect((await import("@/lib/state/settings")).useSettings.getState().settings.videoRate).toBe(2);
    useVideo.getState().setRate(0.1);
    expect((await import("@/lib/state/settings")).useSettings.getState().settings.videoRate).toBe(0.5);
  });
});

describe("removing from Đọc tiếp / Xem tiếp", () => {
  it("deletes unreferenced content and archives a video that still has saved clips", async () => {
    const { removeContent } = await import("@/lib/content/remove");
    const { getRepository } = await import("@/lib/storage/repository");
    const { useSaved } = await import("@/lib/state/saved");
    const repo = getRepository();
    await repo.putContent({ ...video, id: "v-free" });
    expect(await removeContent({ ...video, id: "v-free" })).toBe("deleted");
    expect(await repo.getContent("v-free")).toBeFalsy();

    useSaved.setState({ items: [{ ...useSaved.getState().items[0], id: "x", contentId: "v-kept", clipStartMs: 0, clipEndMs: 10 } as never] });
    await repo.putContent({ ...video, id: "v-kept" });
    expect(await removeContent({ ...video, id: "v-kept" })).toBe("archived");
    expect((await repo.getContent("v-kept"))?.archivedAt).toBeTruthy();
  });
});

describe("polish spec", () => {
  it("grows and trims a video chunk from both edges", async () => {
    const { useVideo } = await import("@/lib/state/video");
    useVideo.getState().open(video, lines);
    useVideo.getState().seekToLine(1);
    useVideo.getState().extendStart();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    useVideo.getState().extendStart(); // already at the first line
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    useVideo.getState().extendRange();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 2 });
    useVideo.getState().shrinkStart();
    expect(useVideo.getState().range).toEqual({ start: 1, end: 2 });
    useVideo.getState().shrinkStart(); // one line left: back to a single sentence
    expect(useVideo.getState().range).toBeNull();
    expect(useVideo.getState().active).toBe(2);
  });

  it("offers the 12 built-in soundscapes in 3 groups and maps old list entries to the default", async () => {
    const { MUSIC_GROUPS, MUSIC_LABELS } = await import("@/lib/audio/ambientEngine");
    expect(MUSIC_GROUPS.flatMap((g) => g.tracks)).toHaveLength(12);
    expect(MUSIC_LABELS.ghibli_piano.label()).toBe("Piano đồng quê");
    const { mergeSettings } = await import("@/lib/state/settings");
    expect(mergeSettings({ ambient: { music: "bgm:3" } } as never).ambient.music).toBe("ghibli_piano");
  });

  it("defaults the daily speaking goal to 5 minutes, migrating the untouched old defaults", async () => {
    const { mergeSettings } = await import("@/lib/state/settings");
    expect(mergeSettings(undefined).dailySpeakingGoalMin).toBe(5);
    expect(mergeSettings({ dailySpeakingGoalMin: 20 }).dailySpeakingGoalMin).toBe(5);
    expect(mergeSettings({ dailySpeakingGoalMin: 2, settingsRev: 2 }).dailySpeakingGoalMin).toBe(5);
    expect(mergeSettings({ dailySpeakingGoalMin: 15 }).dailySpeakingGoalMin).toBe(15);
    expect(mergeSettings({ dailySpeakingGoalMin: 20, settingsRev: 2 }).dailySpeakingGoalMin).toBe(20);
    expect(mergeSettings({ dailySpeakingGoalMin: 2, settingsRev: 3 }).dailySpeakingGoalMin).toBe(2);
  });

});

describe("video chunk follows playback", () => {
  const fakeMedia = () => ({ currentTime: 0, paused: false, playbackRate: 1, duration: 10, currentSrc: "x", play: async () => undefined, pause() {}, addEventListener() {}, removeEventListener() {} });

  it("drops a merged chunk once playback moves past it (loop off), keeps it while looping", async () => {
    vi.stubGlobal("requestAnimationFrame", () => 0);
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
    const { useVideo } = await import("@/lib/state/video");
    const { useSettings } = await import("@/lib/state/settings");
    useSettings.getState().update({ videoAutoPause: false });
    const media = fakeMedia();
    const v = useVideo.getState();
    v.open(video, lines);
    v.attach(media);
    v.seekToLine(0);
    useVideo.getState().extendRange();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    expect(media.currentTime).toBeCloseTo(0.92); // +/− replays the chunk from its first line

    media.currentTime = 3; // inside line 1: still the chunk
    useVideo.getState().sync();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });

    media.currentTime = 4.7; // line 2: the subtitle box follows the spoken line
    useVideo.getState().sync();
    expect(useVideo.getState().range).toBeNull();
    expect(useVideo.getState().active).toBe(2);

    useVideo.getState().seekToLine(0);
    useVideo.getState().extendRange();
    useVideo.getState().setLoop(true);
    media.currentTime = 4.2; // past the chunk end with Lặp đoạn on: loops back
    useVideo.getState().sync();
    expect(useVideo.getState().range).toEqual({ start: 0, end: 1 });
    expect(media.currentTime).toBeCloseTo(0.92);
    useVideo.getState().setLoop(false);
    useVideo.getState().attach(null);
  });
});
