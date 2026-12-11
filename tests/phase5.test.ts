import { describe, expect, it } from "vitest";
import { buildAutoCollections } from "@/lib/analytics/collections";
import { buildStats, countSessions } from "@/lib/analytics/stats";
import { analyzeTones } from "@/lib/analytics/tones";
import { analyzeVocab } from "@/lib/analytics/vocab";
import { GARDEN_CATALOG, STAGE_NAME_VI, stageBand, stageFor, stageSteps } from "@/lib/garden/catalog";
import { sprite64 } from "@/lib/garden/art64";
import { markSeen, pendingMilestones, resumeProject, settle, startProject, unallocatedXp, viewGarden } from "@/lib/garden/engine";
import { GARDEN_PALETTE, gardenSprite } from "@/lib/garden/sprites";
import type { SyllableResult, WordResult } from "@/lib/providers/assessment/types";
import { DEFAULT_STATS, type ContentSentence, type SavedItem, type SpeakingAttempt, type Token } from "@/lib/types/domain";

const NOW = new Date("2026-12-06T10:00:00Z");

describe("Gaia World growth engine", () => {
  it("stages follow the 40/120/250 milestones (full evolution at 250 XP)", () => {
    expect([0, 39, 40, 119, 120, 249, 250, 5000].map((x) => stageFor(x))).toEqual([0, 0, 1, 1, 2, 2, 4, 4]);
    expect(stageBand(185)).toMatchObject({ stage: 2, next: 4, from: 120, to: 250, pct: 50 });
    expect(STAGE_NAME_VI.tree[stageFor(250)]).toBe("Trưởng thành rực rỡ");
  });

  it("animals start as Trứng (0–39 XP) with no Tổ ấm stage, then hatch at 40", () => {
    expect([0, 39, 40, 120, 250].map((x) => stageFor(x, "animal"))).toEqual([0, 0, 2, 3, 4]);
    expect(STAGE_NAME_VI.animal[stageFor(20, "animal")]).toBe("Trứng");
    expect(Object.values(STAGE_NAME_VI.animal)).not.toContain("Tổ ấm");
    expect(stageBand(20, "animal")).toMatchObject({ stage: 0, next: 2, from: 0, to: 40, pct: 50 });
    expect(stageSteps("animal").map((s) => s.xp)).toEqual([40, 120, 250]);
  });

  it("draws every animal's egg on the 64×64 grid with a shell, its pattern and a grass tuft", () => {
    for (const c of GARDEN_CATALOG.filter((x) => x.type === "animal")) {
      const g = sprite64(c.id, 0);
      expect(g).toHaveLength(64);
      expect(g.every((r) => r.length === 64)).toBe(true);
      const flat = g.join("");
      expect(flat.includes("E") || flat.includes("I"), c.id).toBe(true);
      expect(g.slice(56, 59).join("")).toMatch(/[gs]/);
      // ~26–27 wide and 32 tall, standing on the ground strip.
      const shellRows = g.map((r, y) => (/[EFZIJK]/.test(r) ? y : -1)).filter((y) => y >= 0);
      expect(shellRows[0]).toBeGreaterThanOrEqual(23);
      expect(shellRows.at(-1)).toBeLessThanOrEqual(55);
      expect(sprite64(c.id, 1)).toEqual(g);
    }
    expect(sprite64("luna_unicorn", 0).join("")).toMatch(/[lv]/);
    expect(sprite64("pipi_duck", 0).join("")).toMatch(/J/);
  });

  it("derives the active project's XP from lifetime XP, one active at a time", () => {
    let g = startProject([], "sakura", 40, { id: "a", now: NOW });
    expect(viewGarden(g, 40)[0]).toMatchObject({ liveXp: 40, stage: 1, isActive: true });
    // XP earned later flows in without any write from the UI.
    expect(viewGarden(g, 150)[0]).toMatchObject({ liveXp: 150, stage: 2 });
    // Switching freezes the old project at 150; the new one starts from unallocated XP (0).
    g = startProject(g, "mochi_cat", 150, { id: "b", now: NOW });
    expect(g.filter((p) => p.isActive).map((p) => p.id)).toEqual(["b"]);
    let v = viewGarden(g, 220);
    expect(v.find((p) => p.id === "a")).toMatchObject({ liveXp: 150, isActive: false });
    expect(v.find((p) => p.id === "b")).toMatchObject({ liveXp: 70, type: "animal" });
    // Resuming A carries B's frozen 70 out and gives A everything else.
    g = resumeProject(g, "a", 220);
    v = viewGarden(g, 260);
    expect(v.find((p) => p.id === "b")!.liveXp).toBe(70);
    expect(v.find((p) => p.id === "a")!.liveXp).toBe(190);
  });

  it("XP earned with no active project carries into the next one; completion caps at 250", () => {
    expect(unallocatedXp([], 100)).toBe(100);
    let g = startProject([], "oak", 100, { id: "a", now: NOW });
    expect(viewGarden(g, 100)[0].liveXp).toBe(100);
    g = settle(g, 330, NOW);
    expect(g[0]).toMatchObject({ xp: 250, isActive: false, completedAt: NOW.toISOString() });
    expect(unallocatedXp(g, 330)).toBe(80);
    g = startProject(g, "pipi_duck", 330, { id: "b", now: NOW });
    expect(viewGarden(g, 330).find((p) => p.id === "b")!.liveXp).toBe(80);
    // A completed project can't be resumed.
    expect(resumeProject(g, "a", 330)).toBe(g);
    // Projects completed under the old 1000 XP curve hold only 250; the rest flows back.
    const old = [{ ...g[0], xp: 1000 }];
    expect(unallocatedXp(old, 1180)).toBe(930);
  });

  it("reports each unseen stage-up once", () => {
    let g = startProject([], "pine", 0, { id: "a", now: NOW });
    expect(pendingMilestones(viewGarden(g, 30))).toEqual([]);
    expect(pendingMilestones(viewGarden(g, 130))).toEqual([{ projectId: "a", stage: 2 }]);
    g = markSeen(g, "a", 2);
    expect(pendingMilestones(viewGarden(g, 130))).toEqual([]);
    expect(settle(g, 130)).not.toBe(g); // snapshot moved
  });

  it("every catalog entry has original sprites for stages 0–4 using only palette colours", () => {
    for (const c of GARDEN_CATALOG)
      for (const s of [0, 1, 2, 3, 4] as const) {
        const g = gardenSprite(c.id, s);
        expect(g.length).toBeGreaterThan(3);
        expect(new Set(g.map((r) => r.length)).size).toBe(1);
        for (const ch of g.join("")) expect(ch === "." || ch in GARDEN_PALETTE).toBe(true);
      }
    // Bigger at each growth stage (trees) — the garden visibly grows.
    const area = (id: "sakura", s: 1 | 2 | 3 | 4) => gardenSprite(id, s).join("").replaceAll(".", "").length;
    expect(area("sakura", 2)).toBeGreaterThan(area("sakura", 1));
    expect(area("sakura", 4)).toBeGreaterThan(area("sakura", 3));
  });
});

const syl = (p: Partial<SyllableResult> & { expected: string; toneExpected: number }): SyllableResult => ({ initialOk: true, finalOk: true, score: 90, ...p });
const word = (text: string, syllables: SyllableResult[], status: WordResult["status"] = "needs_improvement", score = 70): WordResult => ({ text, start: 0, end: text.length, status, score, syllables });
const attempt = (over: Partial<SpeakingAttempt>): SpeakingAttempt => ({
  id: Math.random().toString(36),
  sentenceKey: "s1",
  contentId: "c1",
  dayKey: "2026-12-06",
  overallScore: 80,
  pronunciationScore: 80,
  toneScore: 80,
  fluencyScore: 80,
  completenessScore: 100,
  words: [],
  durationMs: 3000,
  provider: "mock",
  createdAt: "2026-12-06T09:00:00Z",
  ...over,
});

describe("Tone Weakness Analyzer", () => {
  it("aggregates confusions, per-tone accuracy and sandhi, ignoring undetected words", () => {
    const words = [
      word("学习", [syl({ expected: "xué", toneExpected: 2, toneHeard: 4 }), syl({ expected: "xí", toneExpected: 2, toneHeard: 4 })]),
      word("你好", [syl({ expected: "nǐ", toneExpected: 2, toneWritten: 3, sandhi: "third_tone", toneHeard: 3 }), syl({ expected: "hǎo", toneExpected: 3 })]),
      word("是", [syl({ expected: "shì", toneExpected: 4, initialOk: false })]),
      word("安静", [syl({ expected: "ān", toneExpected: 1, toneHeard: 4 })], "undetected", 0),
    ];
    const r = analyzeTones([attempt({ words }), attempt({ words })]);
    expect(r.syllables).toBe(10); // 5 graded syllables × 2 takes; undetected skipped
    expect(r.confusions[0]).toMatchObject({ expected: 2, heard: 4, count: 4 });
    expect(r.tones.find((t) => t.tone === 2)).toMatchObject({ total: 6, correct: 0, pct: 0 });
    expect(r.sandhi[0]).toMatchObject({ rule: "third_tone", total: 2, missed: 2 });
    expect(r.issues.map((i) => i.key)).toEqual(expect.arrayContaining(["t24", "sandhi3", "retroflex"].filter((k) => r.issues.some((i) => i.key === k))));
    expect(r.focus?.key).toBe("t24");
    expect(r.focus?.examples[0]).toContain("学习");
  });

  it("needs enough data before naming a focus", () => {
    expect(analyzeTones([]).focus).toBeNull();
  });
});

describe("STAT: XP vs activity vs performance", () => {
  it("counts sessions by 30-minute gaps", () => {
    const t = (m: number) => Date.parse("2026-12-06T08:00:00Z") + m * 60_000;
    expect(countSessions([t(0), t(10), t(25), t(90), t(95), t(300)])).toBe(3);
  });

  it("separates lifetime and daily XP, and activity from performance", () => {
    const attempts = [
      attempt({ dayKey: "2026-11-28", createdAt: "2026-11-28T09:00:00Z", overallScore: 60 }),
      attempt({ dayKey: "2026-11-29", createdAt: "2026-11-29T09:00:00Z", overallScore: 64, sentenceKey: "s2" }),
      attempt({ dayKey: "2026-12-05", createdAt: "2026-12-05T09:00:00Z", overallScore: 80 }),
      attempt({ dayKey: "2026-12-06", createdAt: "2026-12-06T09:00:00Z", overallScore: 90, sentenceKey: "s3" }),
      attempt({ dayKey: "2026-12-06", createdAt: "2026-12-06T09:05:00Z", overallScore: 20, completenessScore: 10 }), // silence: not counted
    ];
    const events = [
      { id: "e1", source: "sentence_practiced", xp: 5, referenceId: null, dayKey: "2026-12-06", createdAt: "2026-12-06T09:00:00Z" },
      { id: "e2", source: "score_90_100", xp: 8, referenceId: null, dayKey: "2026-12-06", createdAt: "2026-12-06T09:00:00Z" },
      { id: "e3", source: "sentence_practiced", xp: 5, referenceId: null, dayKey: "2026-11-28", createdAt: "2026-11-28T09:00:00Z" },
    ];
    const stats = { ...DEFAULT_STATS, lifetimeXp: 120, dailyXp: 13, dailySpeakingSeconds: 3, currentStreak: 2, longestStreak: 4, lastActiveDate: "2026-12-06" };
    const r = buildStats(attempts, events, stats, [], { now: NOW });
    expect(r.xp).toMatchObject({ lifetime: 120, today: 13 });
    expect(r.xp.last7.at(-1)).toEqual({ day: "2026-12-06", xp: 13 });
    expect(r.activity).toMatchObject({ attempts: 4, activeDays: 4, sessions: 4, totalSeconds: 12, currentStreak: 2, longestStreak: 4 });
    expect(r.performance).toMatchObject({ averageScore: 74, bestScore: 90, sentencesPracticed: 3 });
    expect(r.performance.byDay.map((d) => d.avg)).toEqual([60, 64, 80, 90]);
    expect(r.performance.trend).toBe(85 - 62);
    // A different day: daily XP shows 0, lifetime unchanged.
    expect(buildStats(attempts, events, stats, [], { now: new Date("2026-12-08T10:00:00Z") }).xp.today).toBe(0);
  });
});

const tok = (text: string, start: number, over: Partial<Token> = {}): Token => ({ text, start, end: start + text.length, isHan: true, pinyin: [text], ...over });
const sentence = (id: string, contentId: string, tokens: Token[]): ContentSentence => ({
  id,
  contentId,
  seqIndex: 0,
  paragraphIndex: 0,
  rawText: tokens.map((t) => t.text).join(""),
  startChar: 0,
  endChar: 0,
  startMs: null,
  endMs: null,
  tokens,
  pinyinText: "",
  viTranslation: null,
});
const saved = (over: Partial<SavedItem>): SavedItem => ({
  id: Math.random().toString(36).slice(2),
  userId: null,
  itemType: "sentence",
  contentId: "c1",
  sentenceId: "s1",
  headword: null,
  rawText: "我喜欢安静。",
  pinyin: "",
  viTranslation: null,
  clipStartMs: null,
  clipEndMs: null,
  thumbnailUrl: null,
  tags: [],
  notes: "",
  masteryStatus: "new",
  sourceTitle: "Bài 1",
  createdAt: "2026-11-01T00:00:00Z",
  ...over,
});

describe("Personal Vocabulary Intelligence", () => {
  it("ranks frequently met words by weakness and lists frequent unspoken words separately", () => {
    const sents = [
      sentence("s1", "c1", [tok("我", 0), tok("喜欢", 1, { viGloss: "thích", hsk: 1 }), tok("安静", 3, { viGloss: "yên tĩnh", hsk: 3 })]),
      sentence("s2", "c1", [tok("喜欢", 0), tok("安静", 2), tok("图书馆", 4)]),
      sentence("s3", "c2", [tok("安静", 0), tok("图书馆", 2), tok("图书馆", 5)]),
      sentence("s4", "c2", [tok("喜欢", 0)]),
    ];
    const attempts = [attempt({ words: [word("喜欢", [], "mispronounced", 55), word("安静", [], "needs_improvement", 70), word("我", [], "correct", 95)] })];
    const r = analyzeVocab(sents, attempts, []);
    expect(r.weak.map((v) => v.word)).toEqual(["喜欢", "安静"]);
    expect(r.weak[0]).toMatchObject({ encounters: 3, sources: 2, speakScore: 55, gloss: "thích", hsk: 1 });
    expect(r.unspoken.map((v) => v.word)).toEqual(["图书馆"]); // 我 is a stop word
  });
});

describe("Auto Collections", () => {
  it("groups vocab by HSK, finds low scores, most clipped videos and stale items", () => {
    const old = new Date(NOW.getTime() - 30 * 86_400_000).toISOString();
    const srs = (avg: number, last: string | null = NOW.toISOString()) => ({ attempts: 2, lastScore: avg, averageScore: avg, stability: 1, difficulty: 0.5, consecutiveSuccesses: 0, lastPracticedAt: last, nextReviewAt: null });
    const items = [
      saved({ id: "low", srs: srs(55) }),
      saved({ id: "ok", srs: srs(88) }),
      saved({ id: "stale", srs: srs(85, old) }),
      saved({ id: "v1", itemType: "vocab", headword: "安静", search: { hskLevels: [3] } as SavedItem["search"] }),
      saved({ id: "v2", itemType: "vocab", headword: "你", search: { hskLevels: [1] } as SavedItem["search"] }),
      saved({ id: "clip1", itemType: "video_snippet", contentId: "vid1", srs: srs(90) }),
      saved({ id: "clip2", itemType: "video_snippet", contentId: "vid1", srs: srs(90) }),
      saved({ id: "clip3", itemType: "video_snippet", contentId: "vid2", srs: srs(90) }),
    ];
    const cols = Object.fromEntries(buildAutoCollections(items, [], NOW).map((c) => [c.id, c]));
    expect(cols.low_score.itemIds).toEqual(["low"]);
    expect(cols.hsk_vocab.byLevel?.map((l) => l.level)).toEqual([1, 3]);
    expect(cols.most_clipped.videos?.map((v) => [v.contentId, v.clips])).toEqual([["vid1", 2], ["vid2", 1]]);
    expect(cols.unpracticed.itemIds).toEqual(expect.arrayContaining(["stale", "v1", "v2"]));
    expect(cols.unpracticed.itemIds).not.toContain("ok");
  });
});
