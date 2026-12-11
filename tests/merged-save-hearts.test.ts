import { describe, expect, it } from "vitest";

/** Shift+Click merged subtitle lines saved as one clip: every merged row reads as saved. */
describe("saving merged subtitle lines", () => {
  const mk = (i: number, text: string, startMs: number, endMs: number) => ({
    id: `m${i}`,
    contentId: "mvid",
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
  const lines = [mk(0, "a.", 22000, 24000), mk(1, "b.", 24000, 30000), mk(2, "c.", 30000, 35000), mk(3, "d.", 35000, 37000), mk(4, "e.", 37500, 40000)];

  it("stores cueIds on the clip, fills every covered row, and unsaves them together", async () => {
    const { mergedCoverage, savedFor, useSaved } = await import("@/lib/state/saved");
    const { selectedUnit, useVideo } = await import("@/lib/state/video");
    const now = new Date().toISOString();
    useVideo.getState().open(
      { id: "mvid", userId: null, type: "video", title: "t", rawText: "", mediaUrl: null, durationMs: 41000, hskEstimate: null, progressCursor: 0, sentenceCount: 5, status: "ready", processedSentences: 5, createdAt: now, updatedAt: now },
      lines,
    );
    useVideo.setState({ active: 0, range: { start: 0, end: 3 } });
    const unit = selectedUnit(useVideo.getState())!;
    expect(unit.mergedLineIds).toEqual(["m0", "m1", "m2", "m3"]);

    await useSaved.getState().toggleSentence(unit, "t");
    const clip = savedFor(useSaved.getState(), unit)!;
    expect(clip).toMatchObject({ itemType: "video_snippet", sentenceId: null, clipStartMs: 22000, clipEndMs: 37000, cueIds: ["m0", "m1", "m2", "m3"] });

    const covered = mergedCoverage(useSaved.getState().items, "mvid", lines);
    expect(Object.keys(covered).sort()).toEqual(["m0", "m1", "m2", "m3"]);
    expect(covered.m4).toBeUndefined();
    // Another video's rows are never covered.
    expect(mergedCoverage(useSaved.getState().items, "other", lines)).toEqual({});

    // Toggling the merged range again unsaves the whole group.
    await useSaved.getState().toggleSentence(unit, "t");
    expect(mergedCoverage(useSaved.getState().items, "mvid", lines)).toEqual({});
  });

  it("matches an older merged clip without cueIds by its time span", async () => {
    const { mergedCoverage } = await import("@/lib/state/saved");
    const legacy = {
      id: "legacy",
      userId: null,
      itemType: "video_snippet" as const,
      contentId: "mvid",
      sentenceId: null,
      headword: null,
      rawText: "b. c.",
      pinyin: "",
      viTranslation: null,
      clipStartMs: 24000,
      clipEndMs: 35000,
      thumbnailUrl: null,
      tags: [],
      notes: "",
      masteryStatus: "new" as const,
      sourceTitle: null,
      createdAt: new Date().toISOString(),
    };
    expect(mergedCoverage([legacy], "mvid", lines)).toEqual({ m1: "legacy", m2: "legacy" });
  });

  it("keeps cueIds through the cloud row mapping", async () => {
    const { fromSavedRow, toSavedRow } = await import("@/lib/storage/supabase-repository");
    const item = {
      id: "c1",
      userId: "u",
      itemType: "video_snippet" as const,
      contentId: "mvid",
      sentenceId: null,
      headword: null,
      rawText: "a. b.",
      pinyin: "",
      viTranslation: null,
      clipStartMs: 22000,
      clipEndMs: 30000,
      thumbnailUrl: null,
      tags: [],
      notes: "",
      masteryStatus: "new" as const,
      sourceTitle: "t",
      cueIds: ["m0", "m1"],
      createdAt: new Date().toISOString(),
    };
    expect(fromSavedRow(toSavedRow(item, "u")).cueIds).toEqual(["m0", "m1"]);
  });
});
