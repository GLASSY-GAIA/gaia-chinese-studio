import { describe, expect, it } from "vitest";
import { degreeChord, MOODS } from "@/lib/audio/ambient/layers";
import { JINGLES } from "@/lib/audio/chiptune";
import { DEFAULT_BGM_TRACKS } from "@/lib/audio/bgm-tracks";
import { GARDEN_CATALOG } from "@/lib/garden/catalog";
import { gardenSprite } from "@/lib/garden/sprites";
import { foldGarden, foldWeek, isoWeekKey, previousWeek, weekLabel, weekMinutes, weekRange, weekXp } from "@/lib/garden/weekly";
import { evaluateAttempt } from "@/lib/xp/rules";
import { DEFAULT_STATS } from "@/lib/types/domain";

describe("19 BGM stand-in pieces", () => {
  it("one original mood per list entry, each with its own key/tempo combination", () => {
    expect(MOODS).toHaveLength(DEFAULT_BGM_TRACKS.length);
    const sigs = new Set(MOODS.map((m) => `${m.key}-${m.bpm}-${m.meter}-${m.prog.join("")}`));
    expect(sigs.size).toBe(MOODS.length);
    for (const m of MOODS) {
      expect(m.prog).toHaveLength(8);
      for (const d of m.prog) expect(degreeChord(m, d)).toHaveLength(4);
    }
  });
});

describe("chiptune jingles", () => {
  it("match the spec", () => {
    expect(JINGLES.xp_gain.notes).toEqual(["C6", "E6"]);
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

describe("expansion sprites", () => {
  const isNew = (id: string) => !["sakura", "oak", "pine", "tropical_palm", "golden_flower", "autumn_maple", "mochi_cat", "mimi_bunny", "bobo_bear", "pipi_duck"].includes(id);
  it("have no floating pixels: every filled cell touches the main shape", () => {
    for (const c of GARDEN_CATALOG.filter((c) => isNew(c.id)))
      for (const st of [0, 1, 2, 3, 4] as const) {
        const g = gardenSprite(c.id, st);
        // Flood fill from the bottom row; everything filled must be reached.
        const h = g.length;
        const w = Math.max(...g.map((r) => r.length));
        const seen = new Set<string>();
        const stack: Array<[number, number]> = [];
        for (let x = 0; x < w; x++) if ((g[h - 1][x] ?? ".") !== ".") stack.push([x, h - 1]);
        while (stack.length) {
          const [x, y] = stack.pop()!;
          const k = `${x},${y}`;
          if (seen.has(k) || (g[y]?.[x] ?? ".") === ".") continue;
          seen.add(k);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) stack.push([x + dx, y + dy]);
        }
        const filled = g.join("").replace(/\./g, "").length;
        expect(seen.size, `${c.id} stage ${st}`).toBe(filled);
      }
  });
  it("stand on a grounded base row", () => {
    for (const c of GARDEN_CATALOG.filter((c) => isNew(c.id))) {
      const g = gardenSprite(c.id, 4);
      expect(g[g.length - 1], c.id).toMatch(/^\.*s+\.*$/);
    }
  });
});
