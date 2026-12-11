import { describe, expect, it } from "vitest";
import { HAIDILAO_STORY } from "@/data/stories/haidilao";
import { eventFeedback } from "@/lib/story/eventFeedback";
import { achievementsFor, applyRewards } from "@/lib/story/rewards";
import { applyMemory, emptyMemory, fillLine, memoryMatches, optionIndex, parseMemory, recallLineFor } from "@/lib/story/scenarioMemory";
import { emptyProgress, parseProgress, STORY_CONTENT_VERSION } from "@/lib/story/storyEngine";
import type { StoryProgress } from "@/types/story";

const levels = HAIDILAO_STORY.levels();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));

describe("scenario memory", () => {
  it("applies patches and matches recall conditions", () => {
    let m = emptyMemory();
    m = applyMemory(m, { dislike: "香菜", spice: "mild", party: 4 });
    m = applyMemory(m, { order: ["毛肚"], soup: "番茄锅", allergy: "花生", birthday: true });
    for (const w of ["dislike:香菜", "spice:mild", "soup:番茄锅", "order:毛肚", "allergy", "allergy:花生", "birthday", "party"]) expect(memoryMatches(m, w)).toBe(true);
    expect(memoryMatches(m, "dislike:葱花")).toBe(false);
    expect(memoryMatches(m, "budget")).toBe(false);
  });

  it("fills {party} and {allergy} in every language", () => {
    const m = applyMemory(emptyMemory(), { party: 4, allergy: "花生" });
    const line = fillLine({ chinese: "{party}位，{allergy}过敏", pinyin: "", translationsByLang: { en: "{party}, {allergy}", vi: "{party}, {allergy}" } }, m);
    expect(line.chinese).toBe("四位，花生过敏");
    expect(line.translationsByLang.en).toBe("4, peanut");
    expect(line.translationsByLang.vi).toBe("4, đậu phộng");
  });

  it("later NPC lines remember that you don't eat cilantro", () => {
    const e = events.find((x) => x.recall?.some((r) => r.when === "dislike:香菜"))!;
    expect(recallLineFor(e, emptyMemory())).toBeNull();
    expect(recallLineFor(e, applyMemory(emptyMemory(), { dislike: "香菜" }))?.chinese).toContain("香菜");
  });

  it("reads memory defensively and maps option ids to indexes", () => {
    expect(parseMemory("junk")).toEqual(emptyMemory());
    expect(parseMemory({ spiceTolerance: "lava", allergies: ["虾", 3] }).allergies).toEqual(["虾"]);
    expect(optionIndex("hsk1-arc1-e1-v1-o3")).toBe(2);
  });

  it("old saves drop stale Haidilao ids but keep other stories", () => {
    const old = JSON.stringify({ eventCompletionCount: { "hsk1-arc1-e1": 2, "meiyijia-hsk1-arc1-e1": 1 }, bestScore: {}, needsPractice: {}, unlockAll: true, lastEventId: "hsk1-arc1-e1" });
    const p = parseProgress(old);
    expect(p.content).toBe(STORY_CONTENT_VERSION);
    expect(p.eventCompletionCount).toEqual({ "meiyijia-hsk1-arc1-e1": 1 });
    expect(p.unlockAll).toBe(true);
    expect(p.lastEventId).toBeNull();
    expect(parseProgress(JSON.stringify(p)).eventCompletionCount).toEqual({ "meiyijia-hsk1-arc1-e1": 1 });
  });
});

describe("rewards", () => {
  const finish = (p: StoryProgress, ids: string[], score = 90): StoryProgress => ({
    ...p,
    eventCompletionCount: { ...p.eventCompletionCount, ...Object.fromEntries(ids.map((id) => [id, 1])) },
    bestScore: { ...p.bestScore, ...Object.fromEntries(ids.map((id) => [id, score])) },
  });

  it("pays coins and a card once per finished arc, and unlocks 第一次吃火锅", () => {
    const arc = levels[0].arcs[0];
    const first = applyRewards(finish(emptyProgress(), arc.events.map((e) => e.id)), HAIDILAO_STORY, levels);
    expect(first.earned.coins).toBeGreaterThan(0);
    expect(first.earned.card).toBe(arc.id);
    expect(first.earned.achievements).toContain("first_hotpot");
    const again = applyRewards(first.progress, HAIDILAO_STORY, levels);
    expect(again.earned).toEqual({ coins: 0, card: null, achievements: [] });
  });

  it("火锅达人 needs every scene from HSK 1 to 9", () => {
    const all = finish(emptyProgress(), events.map((e) => e.id));
    const got = achievementsFor(all, levels);
    expect(got).toEqual(expect.arrayContaining(["hotpot_master", "order_pro", "sauce_master", "party_host", "communicator", "first_hotpot"]));
    expect(HAIDILAO_STORY.achievements).toHaveLength(7);
    expect(Object.keys(HAIDILAO_STORY.cards!)).toHaveLength(19);
  });
});

describe("four-dimension feedback", () => {
  it("rates listening, speaking, vocabulary and politeness 1–3", () => {
    const good = eventFeedback({ wrongPicks: [], lastScore: 92, needsPractice: false, consecutiveFails: 0 }, { isOptimal: true, chineseTemplate: "麻烦您，请给我们来一份{dish}，谢谢。" });
    expect(good.map((d) => d.zh)).toEqual(["听力", "表达", "词汇", "语用礼貌"]);
    expect(good.every((d) => d.stars === 3)).toBe(true);
    const shaky = eventFeedback({ wrongPicks: ["a", "b"], lastScore: null, needsPractice: true, consecutiveFails: 3 }, { isOptimal: false, chineseTemplate: "好。" });
    expect(shaky.every((d) => d.stars >= 1 && d.stars <= 3)).toBe(true);
    expect(shaky.find((d) => d.dim === "listening")!.stars).toBe(1);
  });
});
