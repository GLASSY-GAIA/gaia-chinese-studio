import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildQueue, DAY_MS, outcomeLabelVi, requeue, scheduleAfterScore } from "@/lib/srs/speaking";
import { sentenceTranslation, UNTRANSLATED_VI } from "@/lib/nlp/text";
import type { ContentSentence, SavedItem } from "@/lib/types/domain";

let nextScore = 85;
vi.mock("@/lib/services/assess-client", () => ({
  requestAssessment: vi.fn(async () => ({
    result: {
      overallScore: nextScore,
      pronunciationScore: nextScore,
      toneScore: nextScore,
      fluencyScore: nextScore,
      completenessScore: 100,
      words: [],
      tips: [],
      provider: "mock",
    },
    ledger: null,
  })),
}));

const NOW = new Date("2026-12-06T10:00:00Z");
const days = (iso: string) => Math.round((Date.parse(iso) - NOW.getTime()) / DAY_MS);

describe("speaking SRS scheduler", () => {
  it("maps score bands to intervals and streaks", () => {
    const fail = scheduleAfterScore(null, 42, NOW);
    expect(fail.outcome).toEqual({ kind: "requeue" });
    expect(fail.schedule.consecutiveSuccesses).toBe(0);
    expect(outcomeLabelVi(fail.outcome)).toBe("Lặp lại trong phiên này");

    const weak = scheduleAfterScore(null, 60, NOW);
    expect(weak.outcome).toEqual({ kind: "days", days: 1 });
    expect(days(weak.schedule.nextReviewAt!)).toBe(1);
    expect(weak.schedule.consecutiveSuccesses).toBe(0);

    expect(scheduleAfterScore(null, 75, NOW).outcome).toEqual({ kind: "days", days: 2 });
    const good = scheduleAfterScore(null, 83, NOW);
    expect(good.outcome).toEqual({ kind: "days", days: 4 });
    expect(outcomeLabelVi(good.outcome)).toBe("Lịch ôn tiếp theo: 4 ngày nữa");
    expect(good.schedule.consecutiveSuccesses).toBe(1);
    expect(scheduleAfterScore(null, 95, NOW).outcome).toEqual({ kind: "days", days: 7 });
  });

  it("grows the 90+ interval on a streak and resets it on a miss", () => {
    let s = scheduleAfterScore(null, 92, NOW).schedule;
    const second = scheduleAfterScore(s, 96, NOW);
    expect(second.outcome.kind === "days" && second.outcome.days).toBeGreaterThan(7);
    expect(second.schedule.consecutiveSuccesses).toBe(2);
    s = scheduleAfterScore(second.schedule, 30, NOW).schedule;
    expect(s.consecutiveSuccesses).toBe(0);
    expect(s.stability).toBe(1);
    expect(s.attempts).toBe(3);
    expect(s.averageScore).toBe(Math.round((92 + 96 + 30) / 3));
    expect(s.lastScore).toBe(30);
  });

  it("builds due / weakest / all queues (vocab words included since Phase 4)", () => {
    const mk = (id: string, patch: Partial<SavedItem> = {}): SavedItem => ({
      id, userId: null, itemType: "sentence", contentId: "c", sentenceId: `s-${id}`, headword: null, rawText: "你好。", pinyin: "",
      viTranslation: null, clipStartMs: null, clipEndMs: null, thumbnailUrl: null, tags: [], notes: "", masteryStatus: "new",
      sourceTitle: null, createdAt: `2026-12-0${id.length}T00:00:00Z`, ...patch,
    });
    const at = (d: number) => new Date(NOW.getTime() + d * DAY_MS).toISOString();
    const items = [
      mk("a"),
      mk("bb", { srs: { ...scheduleAfterScore(null, 40, NOW).schedule, nextReviewAt: at(-2) } }),
      mk("ccc", { srs: { ...scheduleAfterScore(null, 88, NOW).schedule, nextReviewAt: at(3) } }),
      mk("dddd", { itemType: "vocab", headword: "你" }),
    ];
    expect(buildQueue(items, "due", NOW).map((i) => i.id)).toEqual(["bb", "a", "dddd"]);
    expect(buildQueue(items, "weakest", NOW).map((i) => i.id)).toEqual(["bb", "ccc", "a", "dddd"]);
    expect(buildQueue(items, "all", NOW).map((i) => i.id)).toEqual(["dddd", "ccc", "bb", "a"]);
    expect(requeue(["a", "b", "c", "d", "e"], 0, "a")).toEqual(["a", "b", "c", "d", "a", "e"]);
    expect(requeue(["a", "b"], 1, "b")).toEqual(["a", "b", "b"]);
  });
});

describe("sentence translations", () => {
  it("never shows the offline word-by-word gloss as a sentence translation", () => {
    expect(sentenceTranslation({ viTranslation: "Lượng mưa 10mm tron", viTranslationSource: "mock" })).toBeNull();
    expect(sentenceTranslation({ viTranslation: "Hôm nay trời mưa.", viTranslationSource: "anthropic" })).toBe("Hôm nay trời mưa.");
    expect(sentenceTranslation({ viTranslation: null })).toBeNull();
    expect(UNTRANSLATED_VI).toContain("Chưa có bản dịch câu");
  });
});

describe("practice state is isolated per saved snippet", () => {
  const sentence: ContentSentence = {
    id: "shared-sentence", contentId: "c1", seqIndex: 0, paragraphIndex: 0, rawText: "你好。", startChar: 0, endChar: 3,
    startMs: null, endMs: null, tokens: [], pinyinText: "nǐ hǎo", viTranslation: null,
  };
  const saved = (id: string): SavedItem => ({
    id, userId: null, itemType: "sentence", contentId: "c1", sentenceId: sentence.id, headword: null, rawText: sentence.rawText, pinyin: "",
    viTranslation: null, clipStartMs: null, clipEndMs: null, thumbnailUrl: null, tags: [], notes: "", masteryStatus: "new",
    sourceTitle: null, createdAt: NOW.toISOString(),
  });

  beforeEach(async () => {
    const { useSaved } = await import("@/lib/state/saved");
    useSaved.setState({ items: [saved("card-x"), saved("card-y")], loaded: true });
  });

  it("assessing card X writes only X's result and X's SRS schedule, even when Y shows the same sentence", async () => {
    globalThis.URL.revokeObjectURL ??= () => undefined;
    const { useSpeaking } = await import("@/lib/state/speaking");
    const { useSaved } = await import("@/lib/state/saved");
    const { targetFor } = await import("@/lib/state/recorder");
    nextScore = 83;
    await useSpeaking.getState().assessTake(targetFor(sentence, "card-x"), { blob: new Blob(), url: "blob:x", durationMs: 2000 });
    const byKey = useSpeaking.getState().byKey;
    expect(Object.keys(byKey)).toEqual(["card-x"]);
    expect(byKey["card-x"].srsLabel).toBe("Lịch ôn tiếp theo: 4 ngày nữa");
    const [x, y] = ["card-x", "card-y"].map((id) => useSaved.getState().items.find((i) => i.id === id)!);
    expect(x.srs?.lastScore).toBe(83);
    expect(y.srs).toBeUndefined();

    // "Thử lại" in the same visit replaces the score instead of stacking a second review.
    nextScore = 45;
    await useSpeaking.getState().assessTake(targetFor(sentence, "card-x"), { blob: new Blob(), url: "blob:x2", durationMs: 2000 });
    const x2 = useSaved.getState().items.find((i) => i.id === "card-x")!;
    expect(x2.srs?.attempts).toBe(1);
    expect(useSpeaking.getState().byKey["card-x"].srs).toEqual({ kind: "requeue" });
    expect(useSpeaking.getState().byKey["card-y"]).toBeUndefined();
  });
});
