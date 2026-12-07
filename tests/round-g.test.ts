import { describe, expect, it } from "vitest";
import { mergeSettings } from "@/lib/state/settings";
import { DEFAULT_SETTINGS } from "@/lib/types/domain";
import { chirpFor, reactionKind, reactionLine } from "@/lib/garden/reactions";
import { foldScene, sceneForWeek, weekAchievements, type WeekRecord } from "@/lib/garden/weekly";
import { mergeWeeks } from "@/lib/sync/merge";

const wk = (week: string, extra: Partial<WeekRecord> = {}): WeekRecord => ({ week, days: {}, sentences: 0, bestStreak: 0, garden: [], updatedAt: "2026-01-01T00:00:00Z", ...extra });

describe("Round G: reading spacing + pause", () => {
  it("defaults: pinyin gap 1px, translation gap 4px, pause 0s", () => {
    expect(DEFAULT_SETTINGS.pinyinGapPx).toBe(1);
    expect(DEFAULT_SETTINGS.translationGapPx).toBe(4);
    expect(DEFAULT_SETTINGS.sentencePauseMs).toBe(0);
  });
  it("hydrates missing keys and clamps bad values", () => {
    const s = mergeSettings({ settingsRev: 4, readingFontSize: 18 } as never);
    expect(s.pinyinGapPx).toBe(1);
    expect(s.translationGapPx).toBe(4);
    expect(mergeSettings({ pinyinGapPx: 40, translationGapPx: -3, settingsRev: 5 } as never)).toMatchObject({ pinyinGapPx: 8, translationGapPx: 0 });
    expect(mergeSettings({ pinyinGapPx: "x" as never, settingsRev: 5 }).pinyinGapPx).toBe(1);
  });
  it("moves an untouched old pause default to 0 but keeps a chosen pause", () => {
    expect(mergeSettings({ sentencePauseMs: 600, settingsRev: 4 }).sentencePauseMs).toBe(0);
    expect(mergeSettings({ sentencePauseMs: 800, settingsRev: 4 }).sentencePauseMs).toBe(800);
    expect(mergeSettings({ sentencePauseMs: 600, settingsRev: 5 }).sentencePauseMs).toBe(600);
    expect(mergeSettings({ sentencePauseMs: 9000, settingsRev: 5 }).sentencePauseMs).toBe(2000);
  });
});

describe("Round G: garden reactions", () => {
  it("eggs, companions and plants react differently", () => {
    expect(reactionKind({ type: "animal", stage: 0 })).toBe("egg");
    expect(reactionKind({ type: "animal", stage: 1 })).toBe("egg");
    expect(reactionKind({ type: "animal", stage: 3 })).toBe("animal");
    expect(reactionKind({ type: "tree", stage: 2 })).toBe("plant");
  });
  it("speaks warm Vietnamese lines", () => {
    expect(reactionLine({ type: "animal", stage: 3, catalogId: "luna_unicorn", name: "Kỳ lân Luna" }, 0)).toBe("♥ Kỳ lân Luna thích được xoa đầu!");
    expect(reactionLine({ type: "tree", stage: 2, catalogId: "sakura", name: "Hoa Anh Đào" }, 0)).toBe("🌸 Hoa Anh Đào tỏa hương dịu nhẹ!");
    expect(reactionLine({ type: "animal", stage: 0, catalogId: "mimi_bunny", name: "Thỏ Mimi" }, 0)).toBe("🥚 Trứng khẽ rung rinh!");
  });
  it("small companions chirp higher than big ones", () => {
    expect(chirpFor("mimi_bunny").notes[0]).toBeGreaterThan(chirpFor("mochi_cat").notes[0]);
    expect(chirpFor("maytrang_whale").notes[0]).toBeLessThan(chirpFor("mochi_cat").notes[0]);
    expect(chirpFor("maytrang_whale").wave).toBe("sine");
  });
});

describe("Round G: weekly scenery + summary", () => {
  it("a week shows its own scene, else the last earlier one", () => {
    let weeks: Record<string, WeekRecord> = { "2026-W48": wk("2026-W48"), "2026-W49": wk("2026-W49") };
    weeks = foldScene(weeks, "2026-W48", { backgroundId: "preset:sakura-hill", light: "dusk" }, "2026-12-01T00:00:00Z");
    expect(sceneForWeek(weeks, "2026-W49")?.backgroundId).toBe("preset:sakura-hill");
    weeks = foldScene(weeks, "2026-W49", { backgroundId: "preset:lantern-town" });
    expect(sceneForWeek(weeks, "2026-W49")?.backgroundId).toBe("preset:lantern-town");
    expect(sceneForWeek(weeks, "2026-W48")?.backgroundId).toBe("preset:sakura-hill");
    expect(sceneForWeek(weeks, "2026-W47")).toBeUndefined();
    // Same scene again: no change, no new timestamp.
    expect(foldScene(weeks, "2026-W48", { backgroundId: "preset:sakura-hill", light: "dusk" })).toBe(weeks);
  });
  it("cloud merge keeps the newer scene", () => {
    const local = { "2026-W49": wk("2026-W49", { scene: { backgroundId: "preset:a" as string, updatedAt: "2026-12-05T00:00:00Z" } }) };
    const cloud = { "2026-W49": wk("2026-W49", { scene: { backgroundId: "preset:b" as string, updatedAt: "2026-12-06T00:00:00Z" } }) };
    expect(mergeWeeks(local, cloud)["2026-W49"].scene?.backgroundId).toBe("preset:b");
    expect(mergeWeeks(local, { "2026-W49": wk("2026-W49") })["2026-W49"].scene?.backgroundId).toBe("preset:a");
  });
  it("counts plants and companions that are new or grew this week", () => {
    const snap = (catalogId: string, type: "tree" | "animal", stage: number) => ({ catalogId, type, stage, xp: 50, nickname: null, active: false, completed: false }) as never;
    const prev = wk("2026-W48", { garden: [snap("sakura", "tree", 2), snap("mochi_cat", "animal", 3)] });
    const rec = wk("2026-W49", { garden: [snap("sakura", "tree", 4), snap("mochi_cat", "animal", 3), snap("pipi_duck", "animal", 2)] });
    const got = weekAchievements(rec, prev);
    expect(got.plants.map((g) => g.catalogId)).toEqual(["sakura"]);
    expect(got.companions.map((g) => g.catalogId)).toEqual(["pipi_duck"]);
    expect(weekAchievements(undefined, prev)).toEqual({ plants: [], companions: [] });
  });
});
