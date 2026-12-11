import { beforeEach, describe, expect, it } from "vitest";
import { evaluateAttempt, nextStreak, totalXp, XP_LIMITS, type DayState } from "@/lib/xp/rules";
import { recordAttemptLocally, statsForToday } from "@/lib/xp/local-ledger";
import { DEFAULT_STATS } from "@/lib/types/domain";

const day = (over: Partial<DayState> = {}): DayState => ({
  todayEvents: [],
  todayAttempts: [],
  previousBest: null,
  speakingSecondsBefore: 0,
  dailyGoalSeconds: 1200,
  streak: 2, // not a streak milestone (see the streak tests in polish.test.ts)
  ...over,
});
const att = (overallScore: number, sentenceKey = "s1", over = {}) => ({ sentenceKey, overallScore, completenessScore: 100, durationMs: 3000, ...over });

describe("XP rules", () => {
  it("score bands: practiced +5 plus 60–79 +2 / 80–89 +5 / 90–100 +8", () => {
    expect(totalXp(evaluateAttempt(att(50), day()).awards)).toBe(5);
    expect(totalXp(evaluateAttempt(att(70), day()).awards)).toBe(7);
    expect(totalXp(evaluateAttempt(att(85), day()).awards)).toBe(10);
    expect(totalXp(evaluateAttempt(att(95), day()).awards)).toBe(13);
  });
  it("personal best +5 only when beating a previous score", () => {
    expect(evaluateAttempt(att(85), day({ previousBest: 70 })).awards.map((a) => a.source)).toContain("personal_best");
    expect(evaluateAttempt(att(85), day({ previousBest: 90 })).awards.map((a) => a.source)).not.toContain("personal_best");
    expect(evaluateAttempt(att(85), day({ previousBest: null })).awards.map((a) => a.source)).not.toContain("personal_best");
  });
  it("silent or very short takes earn nothing", () => {
    expect(evaluateAttempt(att(0, "s1", { completenessScore: 0 }), day()).awards).toEqual([]);
    expect(evaluateAttempt(att(90, "s1", { durationMs: 300 }), day()).awards).toEqual([]);
  });
  it("diminishing returns on the same sentence: 3 full, 2 half, then zero — never negative", () => {
    const prior = (n: number) => Array.from({ length: n }, () => ({ sentenceKey: "s1" }));
    const xs = [0, 1, 2, 3, 4, 5, 6].map((n) => totalXp(evaluateAttempt(att(95), day({ todayAttempts: prior(n) })).awards));
    expect(xs).toEqual([13, 13, 13, 6, 6, 0, 0]);
    expect(xs.every((x) => x >= 0)).toBe(true);
  });
  it("daily cap trims attempt XP but not milestones", () => {
    const full = [{ source: "sentence_practiced" as const, xp: XP_LIMITS.dailyAttemptCap }];
    const e = evaluateAttempt(att(95, "new"), day({ todayEvents: full, speakingSecondsBefore: 1199 }));
    expect(e.capped).toBe(true);
    expect(e.awards).toEqual([{ source: "daily_goal", xp: 20 }]);
  });
  it("10 different sentences +10, daily goal +20 once, 7-day streak +30 once", () => {
    const nine = Array.from({ length: 9 }, (_, i) => ({ sentenceKey: `s${i}` }));
    expect(evaluateAttempt(att(50, "s9"), day({ todayAttempts: nine })).awards.map((a) => a.source)).toContain("ten_sentences");
    expect(evaluateAttempt(att(50, "s0"), day({ todayAttempts: nine })).awards.map((a) => a.source)).not.toContain("ten_sentences");
    expect(evaluateAttempt(att(50), day({ speakingSecondsBefore: 1198 })).awards.map((a) => a.source)).toContain("daily_goal");
    expect(
      evaluateAttempt(att(50), day({ speakingSecondsBefore: 1300, todayEvents: [{ source: "daily_goal", xp: 20 }] })).awards.map((a) => a.source),
    ).not.toContain("daily_goal");
    expect(evaluateAttempt(att(50), day({ streak: 7 })).awards).toContainEqual({ source: "streak_7", xp: 30 });
    expect(evaluateAttempt(att(50), day({ streak: 7, todayEvents: [{ source: "streak_7", xp: 30 }] })).awards.map((a) => a.source)).not.toContain("streak_7");
    expect(evaluateAttempt(att(50), day({ streak: 14 })).awards.map((a) => a.source)).toContain("streak_7");
  });
  it("streaks extend on consecutive days and reset after a gap", () => {
    expect(nextStreak(null, "2026-12-06", 0)).toBe(1);
    expect(nextStreak("2026-12-05", "2026-12-06", 6)).toBe(7);
    expect(nextStreak("2026-12-06", "2026-12-06", 7)).toBe(7);
    expect(nextStreak("2026-12-03", "2026-12-06", 7)).toBe(1);
    expect(nextStreak("2026-12-31", "2027-01-01", 3)).toBe(4);
  });
});

describe("local ledger (IndexedDB)", () => {
  beforeEach(() => {
    indexedDB.deleteDatabase("gaia_studio_db");
  });
  const base = { contentId: null, pronunciationScore: 90, toneScore: 90, fluencyScore: 90, completenessScore: 100, words: [], durationMs: 4000, provider: "mock" };
  it("records attempts, accumulates XP and speaking time, keeps the streak", async () => {
    const now = new Date("2026-12-06T09:00:00");
    const r1 = await recordAttemptLocally({ ...base, sentenceKey: "a", overallScore: 85 }, { dailyGoalSeconds: 1200, now });
    // Day 1 of a streak also pays the +5 streak milestone.
    expect(totalXp(r1.awards)).toBe(15);
    const r2 = await recordAttemptLocally({ ...base, sentenceKey: "a", overallScore: 92 }, { dailyGoalSeconds: 1200, now });
    expect(r2.awards.map((a) => a.source)).toEqual(["sentence_practiced", "score_90_100", "personal_best"]);
    expect(r2.stats.lifetimeXp).toBe(15 + 18);
    expect(r2.stats.dailySpeakingSeconds).toBe(8);
    expect(r2.stats.currentStreak).toBe(1);
    // Next day: daily counters reset in the view, lifetime kept, streak grows.
    const r3 = await recordAttemptLocally({ ...base, sentenceKey: "b", overallScore: 50 }, { dailyGoalSeconds: 1200, now: new Date("2026-12-07T09:00:00") });
    expect(r3.stats.dailyXp).toBe(5);
    expect(r3.stats.lifetimeXp).toBe(38);
    expect(r3.stats.currentStreak).toBe(2);
  });
  it("statsForToday hides yesterday's daily numbers and a broken streak", () => {
    const s = { ...DEFAULT_STATS, dailyXp: 40, dailySpeakingSeconds: 300, currentStreak: 5, lastActiveDate: "2026-12-01" };
    expect(statsForToday(s, "2026-12-06")).toMatchObject({ dailyXp: 0, dailySpeakingSeconds: 0, currentStreak: 0 });
    expect(statsForToday({ ...s, lastActiveDate: "2026-12-05" }, "2026-12-06").currentStreak).toBe(5);
  });
});
