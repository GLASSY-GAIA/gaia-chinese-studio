import { describe, expect, it } from "vitest";
import { JINGLES } from "@/lib/audio/chiptune";
import { GARDEN_CATALOG } from "@/lib/garden/catalog";
import { gardenSprite } from "@/lib/garden/sprites";
import { foldGarden, foldWeek, isoWeekKey, previousWeek, weekLabel, weekMinutes, weekRange, weekXp } from "@/lib/garden/weekly";
import { evaluateAttempt } from "@/lib/xp/rules";
import { DEFAULT_STATS } from "@/lib/types/domain";

describe("chiptune jingles", () => {
  it("match the spec", () => {
    expect(JINGLES.xp_gain.notes).toEqual(["C6", "E6", "G6"]);
    expect(JINGLES.stage_up.notes).toEqual(["C5", "E5", "G5", "C6"]);
    expect(JINGLES.streak_achieved.notes).toEqual(["G4", "C5", "E5", "G5", "E5", "G5"]);
    expect(JINGLES.daily_goal.notes).toEqual(["F5", "A5", "C6", "F6"]);
  });
});

describe("weekly archive", () => {
  it("ISO week keys and ranges", () => {
    expect(isoWeekKey("2026-12-01")).toBe("2026-W49");
    expect(isoWeekKey("2026-12-06")).toBe("2026-W49");
    expect(isoWeekKey("2026-12-07")).toBe("2026-W50");
    expect(isoWeekKey("2027-01-01")).toBe("2026-W53");
    expect(weekRange("2026-W49")).toEqual(["2026-11-30", "2026-12-06"]);
    expect(weekLabel("2026-W49")).toBe("30/11 – 06/12/2026");
    expect(previousWeek("2026-W49")).toBe("2026-W48");
  });
  it("folds ledger reports into minutes, sentences, XP and best streak", () => {
    const s1 = { ...DEFAULT_STATS, dailySpeakingSeconds: 120, dailyXp: 13, currentStreak: 2, lastActiveDate: "2026-12-01" };
    let w = foldWeek({}, s1, [{ source: "sentence_practiced", xp: 5 }]);
    w = foldWeek(w, { ...s1, dailySpeakingSeconds: 300, dailyXp: 30, currentStreak: 2 }, [{ source: "sentence_practiced", xp: 5 }]);
    w = foldWeek(w, { ...s1, dailySpeakingSeconds: 60, dailyXp: 5, currentStreak: 3, lastActiveDate: "2026-12-02" }, [{ source: "sentence_practiced", xp: 5 }]);
    const r = w["2026-W49"];
    expect(weekMinutes(r)).toBe(6);
    expect(weekXp(r)).toBe(35);
    expect(r.sentences).toBe(3);
    expect(r.bestStreak).toBe(3);
    const g = foldGarden(w, [{ catalogId: "rose", type: "tree", stage: 2, xp: 320, nickname: null, active: true, completed: false }], "2026-12-03");
    expect(g["2026-W49"].garden).toHaveLength(1);
    expect(g["2026-W49"].sentences).toBe(3);
  });
});

describe("streak milestones", () => {
  const att = { sentenceKey: "s1", overallScore: 70, completenessScore: 90, durationMs: 2000 };
  const day = (streak: number) => ({ todayEvents: [], todayAttempts: [], previousBest: null, speakingSecondsBefore: 0, dailyGoalSeconds: 600, streak });
  it("pays a bonus on day 1, 3, 5, 14 and 30 (7 stays streak_7)", () => {
    const bonus = (n: number) => evaluateAttempt(att, day(n)).awards.find((a) => a.source === "streak_milestone")?.xp ?? 0;
    expect([1, 2, 3, 5, 7, 14, 30].map(bonus)).toEqual([5, 0, 10, 15, 0, 20, 50]);
    expect(evaluateAttempt(att, day(7)).awards.map((a) => a.source)).toContain("streak_7");
  });
  it("only once per day", () => {
    const d = { ...day(3), todayEvents: [{ source: "streak_milestone" as const, xp: 10 }] };
    expect(evaluateAttempt(att, d).awards.map((a) => a.source)).not.toContain("streak_milestone");
  });
});

describe("Gaia garden sprites (64×64)", () => {
  it("every species and stage sits on one 64×64 grid with the ground strip on rows 56–58", () => {
    for (const c of GARDEN_CATALOG)
      for (const st of [0, 1, 2, 3, 4] as const) {
        const g = gardenSprite(c.id, st);
        expect(g, `${c.id} ${st}`).toHaveLength(64);
        for (const r of g) expect(r).toHaveLength(64);
        // Below the ground: only the soft 2px ground shadow ("~", rows 60–61).
        expect(g.slice(60).join(""), `${c.id} ${st}: nothing below the ground`).toMatch(/^[.~]*$/);
        expect(g[57], `${c.id} ${st}: ground`).toMatch(/[dDaA]/);
      }
  });
  it("have no floating pixels: every filled cell connects to the ground strip", () => {
    for (const c of GARDEN_CATALOG)
      for (const st of [0, 1, 2, 3, 4] as const) {
        const g = gardenSprite(c.id, st);
        const seen = new Set<string>();
        const stack: Array<[number, number]> = [];
        for (let x = 0; x < 64; x++) if (g[57][x] !== ".") stack.push([x, 57]);
        while (stack.length) {
          const [x, y] = stack.pop()!;
          const k = `${x},${y}`;
          if (seen.has(k) || (g[y]?.[x] ?? ".") === ".") continue;
          seen.add(k);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) stack.push([x + dx, y + dy]);
        }
        expect(seen.size, `${c.id} stage ${st}`).toBe(g.join("").replace(/\./g, "").length);
      }
  });
  it("stage 4 companions stand ~34–48px tall, stage 4 plants reach at least 24px", () => {
    const height = (g: string[]) => 56 - g.findIndex((r) => /[^.k]/.test(r));
    for (const c of GARDEN_CATALOG) {
      const h = height(gardenSprite(c.id, 4));
      if (c.type === "animal" && !["xanh_dolphin", "maytrang_whale", "bongbong_fish", "teacup_tortoise"].includes(c.id)) expect(h, c.id).toBeGreaterThanOrEqual(34);
      if (c.type === "animal") expect(h, c.id).toBeLessThanOrEqual(48);
      if (c.type === "tree") expect(h, c.id).toBeGreaterThanOrEqual(24);
    }
  });
});
