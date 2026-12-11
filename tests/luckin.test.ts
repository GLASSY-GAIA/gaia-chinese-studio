import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { LUCKIN_ID, LUCKIN_REWARDS, LUCKIN_STORY, luckinCampaign, luckinNpcRate, luckinPinyin } from "@/data/stories/luckinCoffeeStory";
import { COUPONS, DRINKS, LUCKIN_PROPS, LUCKIN_SLOTS, LUCKIN_ZONES, LUCKIN_BRANCH, checkCoupon, couponById, defaultChoice, drinkById, choiceText, cartTotal, type DrinkChoice } from "@/data/stories/luckin/catalog";
import { HOTSPOT_SLOTS, NPC_BOUNDS, NPC_WORD } from "@/data/story/scenes";
import { surfaceAt } from "@/data/story/surfaces";
import { bestCoupon, orderSelection } from "@/components/story/LuckinOrderSimulator";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { facetsFor } from "@/lib/story/feedbackEngine";
import { storyRewards } from "@/lib/story/rewards";
import { applyMemory, emptyMemory, memoryMatches, parseMemory } from "@/lib/story/scenarioMemory";
import { skillMeters, SKILLS } from "@/lib/story/skillMeters";
import { STORY_BEDS } from "@/lib/story/soundscapeEngine";
import { emptyProgress, recordCompletion } from "@/lib/story/storyEngine";
import type { BackgroundId } from "@/types/story";

const levels = luckinCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const story = storyById(LUCKIN_ID);
const line = (drink: string, extra: Partial<DrinkChoice> = {}): DrinkChoice => ({ ...defaultChoice(drinkById(drink)!), ...extra });

describe("瑞幸咖啡 story", () => {
  it("is registered in the Story Hub with HSK 1–6 only", () => {
    expect(STORIES.map((s) => s.id)).toContain(LUCKIN_ID);
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(story.stage).toBe("luckin");
    expect(story.soundscape).toBe("luckin_cafe");
  });

  it("has 13 arcs and 64 events", () => {
    expect(levels.reduce((n, l) => n + l.arcs.length, 0)).toBe(13);
    expect(levels.map((l) => l.arcs.reduce((n, a) => n + a.events.length, 0))).toEqual([6, 8, 8, 10, 12, 20]);
    expect(events).toHaveLength(64);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith("lk-")).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(LUCKIN_ID);
    }
  });

  it("gives every turn at least one right and one wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    for (const e of events)
      e.variants.forEach((v) => {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      });
  });

  it("has exactly one speaking NPC per event, covering all seven roles with both voices", () => {
    const roles = new Set(events.map((e) => e.npcId));
    expect(roles).toEqual(new Set(["lk_clerk", "lk_barista", "lk_coworker", "lk_friend", "lk_manager", "lk_supervisor", "lk_rider"]));
    for (const r of roles) expect(NPC_WORD[r]).toBeDefined();
    const genders = new Set([...roles].map((r) => (NPC_WORD[r] as { gender?: string }).gender ?? "male"));
    expect(genders).toEqual(new Set(["female", "male"]));
  });

  it("slows speech and shows pinyin at low levels, hides pinyin at HSK 5–6", () => {
    expect(luckinNpcRate(1)).toBe(0.85);
    expect(luckinNpcRate(2)).toBe(0.85);
    expect(luckinNpcRate(4)).toBe(1);
    expect(luckinNpcRate(6)).toBeGreaterThan(1);
    expect([1, 2, 3, 4, 5, 6].map((l) => luckinPinyin(l as 1))).toEqual([true, true, true, true, false, false]);
    expect(LUCKIN_STORY.pinyinFor?.(5)).toBe(false);
  });

  it("places every prop inside the 1200×675 scene and every dialogue hotspot clear of the NPC", () => {
    for (const z of LUCKIN_ZONES) {
      expect(HOTSPOT_SLOTS[z.id]).toBe(LUCKIN_SLOTS[z.id]);
      for (const p of LUCKIN_PROPS[z.id]) {
        expect(p.rect.x).toBeGreaterThanOrEqual(0);
        expect(p.rect.y).toBeGreaterThanOrEqual(0);
        expect(p.rect.x + p.rect.w, `${z.id} ${p.slot}`).toBeLessThanOrEqual(1200);
        expect(p.rect.y + p.rect.h, `${z.id} ${p.slot}`).toBeLessThanOrEqual(675);
      }
    }
    for (const e of events) {
      expect(LUCKIN_ZONES.map((z) => z.id)).toContain(e.backgroundId);
      for (const h of e.hotspots) {
        if (h.isNpc) continue;
        expect(h.bounds.x + h.bounds.w, `${e.id} ${h.word}`).toBeLessThanOrEqual(NPC_BOUNDS.x + 2);
        expect(h.bounds.y + h.bounds.h).toBeLessThanOrEqual(100);
      }
    }
  });

  it("makes every spot of every scene clickable", () => {
    for (const z of LUCKIN_ZONES)
      for (const [x, y] of [[2, 2], [50, 50], [97, 97], [30, 90], [80, 20]]) {
        const h = surfaceAt(z.id as BackgroundId, x, y);
        expect(h.word.length, `${z.id} ${x},${y}`).toBeGreaterThan(0);
      }
  });

  it("uses the ordering simulator at every step, with real drinks and coupons", () => {
    const sims = events.filter((e) => e.interactiveProp?.type === "luckin_order");
    expect(sims.length).toBeGreaterThanOrEqual(8);
    expect(new Set(sims.map((e) => e.interactiveProp!.luckin!.step))).toEqual(new Set(["drink", "cart", "paid"]));
    for (const e of sims) {
      const lk = e.interactiveProp!.luckin!;
      if (lk.drink) expect(drinkById(lk.drink), e.id).toBeDefined();
      for (const c of lk.coupons ?? []) expect(couponById(c), `${e.id} ${c}`).toBeDefined();
    }
  });

  it("marks every drink, coupon and the branch as simulated, never as verified", () => {
    for (const d of DRINKS) {
      expect(d.source).toBe("simulated");
      expect(d.verificationDate).toBeNull();
    }
    for (const c of COUPONS) expect(c.source).toBe("simulated");
    expect(LUCKIN_BRANCH).toHaveProperty("source");
    expect(LUCKIN_BRANCH).toHaveProperty("verificationDate");
  });

  it("only offers customisations a drink really has", () => {
    for (const d of DRINKS) {
      const c = defaultChoice(d, { temp: "热", sweet: "无糖", milk: "燕麦奶" });
      expect(d.temps).toContain(c.temp);
      expect(d.sweets).toContain(c.sweet);
      if (c.milk) expect(d.milks).toContain(c.milk);
    }
  });

  it("checks coupon terms: time window, specified drinks and minimum spend", () => {
    const latte = [line("latte")];
    expect(checkCoupon(couponById("new99")!, latte).ok).toBe(true);
    expect(checkCoupon(couponById("new99")!, [line("thick_latte")]).ok).toBe(false);
    expect(checkCoupon(couponById("tea_pm")!, [line("jasmine_tea")]).ok).toBe(false);
    expect(checkCoupon(couponById("tea_pm")!, [line("jasmine_tea")], true, 15).ok).toBe(true);
    const small = checkCoupon(couponById("minus5")!, latte);
    expect(small.ok).toBe(false);
    expect(small.reason?.zh).toMatch(/还差/);
    const big = [line("latte", { qty: 3 })];
    expect(cartTotal(big)).toBeGreaterThanOrEqual(30);
    expect(checkCoupon(couponById("minus5")!, big).saving).toBe(5);
    expect(checkCoupon(couponById("flash")!, big).ok).toBe(false);
    const best = bestCoupon(latte, COUPONS);
    expect(best?.coupon.id).toBe("new99");
  });

  it("turns a cart into a selection the scene can score", () => {
    const sel = orderSelection([line("coconut_latte", { temp: "冰", sweet: "少糖" })], 9.9, "A123");
    expect(sel.ids).toEqual(expect.arrayContaining(["drink:coconut_latte", "temp:冰", "sweet:少糖"]));
    expect(sel.pickup).toBe("A123");
    expect(choiceText(line("coconut_latte", { temp: "冰", sweet: "少糖" })).zh).toContain("生椰拿铁");
  });

  it("remembers the coffee profile and recalls it later", () => {
    let m = emptyMemory();
    expect(memoryMatches(m, "coffee:temp:冰")).toBe(false);
    m = applyMemory(m, { coffee: { preferredTemp: "冰", preferredSweetness: "少糖", coworkerUsualDrink: "美式咖啡", pastOrderMistake: "忘了少糖", order: true } });
    expect(memoryMatches(m, "coffee:temp:冰")).toBe(true);
    expect(memoryMatches(m, "coffee:sweet:少糖")).toBe(true);
    expect(memoryMatches(m, "coffee:coworker")).toBe(true);
    expect(memoryMatches(m, "coffee:mistake")).toBe(true);
    const back = parseMemory(JSON.parse(JSON.stringify(m)));
    expect(back.coffee?.preferredTemp).toBe("冰");
    expect(back.coffee?.orders).toBe(1);
    expect(parseMemory({ coffee: { preferredTemp: "boiling" } }).coffee?.preferredTemp).toBeNull();
    const recalls = events.filter((e) => (e.recall ?? []).some((r) => r.when.startsWith("coffee:")));
    expect(recalls.length).toBeGreaterThanOrEqual(5);
  });

  it("scores five feedback facets and six skill meters", () => {
    const f = facetsFor({ level: 3, wrongPicks: 0, replays: 0, score: 90, needsPractice: false, chosen: { isOptimal: true }, optimal: null, wordsSeen: ["拿铁"], event: events[0] });
    expect(f.dims.map((d) => d.dim)).toEqual(["communicative", "grammar", "naturalness", "pronunciation", "pragmatics"]);
    let p = emptyProgress();
    expect(Object.values(skillMeters(levels, p)).every((v) => v === 0)).toBe(true);
    for (const e of events) p = recordCompletion(p, e.id, 90, false);
    const m = skillMeters(levels, p);
    expect(Object.keys(m).sort()).toEqual([...SKILLS].sort());
    expect(Object.values(m).every((v) => v > 50 && v <= 100)).toBe(true);
  });

  it("awards eight badges and the trophy", () => {
    expect(LUCKIN_REWARDS.badges.map((b) => b.zh)).toEqual(["第一杯咖啡", "点单小能手", "口味探索家", "优惠发现者", "咖啡达人", "团队采购员", "瑞幸常客", "沟通高手"]);
    const arcIds = new Set(levels.flatMap((l) => l.arcs.map((a) => a.id)));
    for (const b of LUCKIN_REWARDS.badges) for (const a of b.arcs) expect(arcIds.has(a), a).toBe(true);
    let p = emptyProgress();
    for (const e of events) p = recordCompletion(p, e.id, 90, false);
    const r = storyRewards(story, p)!;
    expect(r.badges.every((b) => b.earned)).toBe(true);
    expect(r.trophy.zh).toBe("瑞幸咖啡消费高手");
  });

  it("plays recorded café sounds that ship with the app and are credited", () => {
    const bed = STORY_BEDS.luckin_cafe;
    const files = [bed.music, ...bed.ambience.map((a) => a.file)];
    const credits = readFileSync("public/audio/luckin/CREDITS.md", "utf8");
    for (const f of files) {
      expect(f.startsWith("/audio/luckin/"), f).toBe(true);
      expect(existsSync(`public${f}`), f).toBe(true);
      expect(credits).toContain(f.split("/").pop()!);
    }
  });
});
