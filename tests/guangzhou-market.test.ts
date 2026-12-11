import { describe, expect, it } from "vitest";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { GZM_CARDS, GZM_ID, GZM_REWARDS, guangzhouMarketCampaign, guangzhouMarketNpcRate } from "@/data/stories/guangzhouMarketStory";
import { MARKET_CATALOG, MARKET_SLOTS, MARKET_ZONES, productById, seasonOf, seasonStatus, VENDORS } from "@/data/stories/guangzhou/zones";
import { HOTSPOT_SLOTS, NPC_BOUNDS, NPC_WORD } from "@/data/story/scenes";
import { surfaceAt } from "@/data/story/surfaces";
import { marketZoneHotspots, productForHotspot, stockedHotspots } from "@/components/story/GuangzhouMarketStage";
import { hasMarketDrawing } from "@/components/story/art/GuangzhouMarketArt";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { jinLabel, liangToGrams, liangToJin, liangToKg, priceFor, QUICK_WEIGHTS, weightAccuracy } from "@/lib/story/jin";
import { storyRewards } from "@/lib/story/rewards";
import { applyMemory, emptyMemory, fillLine, recallLineFor } from "@/lib/story/scenarioMemory";
import { MARKET_AUDIO } from "@/lib/story/soundscapeEngine";
import { emptyProgress, optionChinese, recordCompletion } from "@/lib/story/storyEngine";
import type { MarketZoneId } from "@/types/story";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const levels = guangzhouMarketCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const story = storyById(GZM_ID);
const VENDOR_IDS = VENDORS.map((v) => v.id);

describe("广州菜市场 story", () => {
  it("is registered in the hub with HSK 1–9", () => {
    expect(STORIES.map((s) => s.id)).toContain(GZM_ID);
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(story.stage).toBe("market");
    expect(story.soundscape).toBe("guangzhou_market");
    expect(story.icon).toBe("market");
  });

  it("has 19 arcs and 106 events in the planned shape", () => {
    expect(levels.map((l) => l.arcs.length)).toEqual([2, 2, 2, 2, 2, 2, 2, 2, 3]);
    expect(levels.map((l) => l.arcs.reduce((n, a) => n + a.events.length, 0))).toEqual([6, 8, 8, 10, 12, 12, 12, 14, 24]);
    expect(events).toHaveLength(106);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith("gzm-")).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(GZM_ID);
    }
  });

  it("gives every turn at least one right and one wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    for (const e of events) {
      expect(e.variants.length).toBeGreaterThanOrEqual(3);
      for (const v of e.variants) {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
        expect(cs.filter((c) => c.isCorrect).length, `${e.id} multi-valid`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("has exactly one speaking vendor per scene, from the seven, each with a distinct voice", () => {
    expect(VENDOR_IDS).toHaveLength(7);
    for (const e of events) expect(VENDOR_IDS, e.id).toContain(e.npcId);
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(VENDOR_IDS));
    const voices = VENDOR_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(7);
    const genders = new Set(VENDOR_IDS.map((id) => NPC_WORD[id].gender));
    expect(genders).toEqual(new Set(["female", "male"]));
    expect(VENDOR_IDS.map((id) => NPC_WORD[id].word)).toEqual(["菜贩", "水果摊老板", "肉摊老板", "海鲜摊老板", "豆腐摊老板", "干货摊老板", "熟食摊老板"]);
  });

  it("slows the vendors at HSK 1 and speeds them up at HSK 7–9", () => {
    expect(guangzhouMarketNpcRate(1)).toBe(0.85);
    expect(guangzhouMarketNpcRate(4)).toBe(1);
    expect(guangzhouMarketNpcRate(9)).toBeGreaterThan(1);
  });

  it("places every hotspot on a real slot of a market zone, clear of the vendor", () => {
    const zoneIds = MARKET_ZONES.map((z) => z.id);
    for (const e of events) {
      expect(zoneIds).toContain(e.backgroundId);
      for (const h of e.hotspots) {
        if (h.isNpc) continue;
        expect(h.bounds.x + h.bounds.w, `${e.id} ${h.word}`).toBeLessThanOrEqual(NPC_BOUNDS.x + 2);
        expect(h.bounds.y + h.bounds.h).toBeLessThanOrEqual(100);
      }
    }
    for (const z of MARKET_ZONES) expect(HOTSPOT_SLOTS[z.id]).toBe(MARKET_SLOTS[z.id]);
  });

  it("has ten zones, each stocked and drawn, with every spot clickable", () => {
    expect(MARKET_ZONES.map((z) => z.zh)).toEqual(["街市入口", "蔬菜区", "水果区", "肉类区", "海鲜区", "豆制品区", "干货·菌菇·调料区", "熟食区", "电子秤过秤区", "扫码付款与打包区"]);
    for (const z of MARKET_ZONES) {
      const hs = marketZoneHotspots(z.id);
      expect(hs.length, z.id).toBeGreaterThanOrEqual(4);
      for (const h of hs) expect(h.bounds.x + h.bounds.w).toBeLessThanOrEqual(100);
      for (const [x, y] of [[2, 2], [50, 50], [97, 97], [30, 90], [80, 40]]) expect(surfaceAt(z.id as MarketZoneId, x, y).word.length, `${z.id} ${x},${y}`).toBeGreaterThan(0);
    }
    for (const p of MARKET_CATALOG) if (p.slot !== "sign") expect(hasMarketDrawing(p.icon), p.icon).toBe(true);
  });

  it("stocks dialogue scenes: the scene's goods first, then the rest of the zone on free slots", () => {
    const e = events.find((x) => x.backgroundId === "gzm_veg")!;
    const all = stockedHotspots("gzm_veg", e.hotspots);
    expect(all.slice(0, e.hotspots.length)).toEqual(e.hotspots);
    expect(all.length).toBeGreaterThan(e.hotspots.length);
    expect(new Set(all.map((h) => h.word)).size).toBe(all.length);
    expect(productForHotspot(all[all.length - 1])).not.toBeNull();
  });

  it("keeps the product record schema and never claims verified prices", () => {
    for (const p of MARKET_CATALOG) {
      for (const k of ["marketName", "city", "section", "vendor", "productName", "origin", "unit", "price", "availability", "season", "source", "verificationDate"] as const) expect(p).toHaveProperty(k);
      expect(p.city).toBe("Guangzhou");
      expect(p.source).toBe("illustrative");
      expect(p.verificationDate).toBeNull();
      expect(["available", "out_of_stock", "unknown"]).toContain(p.availability);
    }
    expect(MARKET_CATALOG.some((p) => p.availability === "out_of_stock")).toBe(true);
  });

  it("has the seasonal stock of the spec", () => {
    const of = (id: string) => productById(id)!.season;
    expect(["bamboo", "choy_sum", "strawberry"].map(of)).toEqual(["spring", "spring", "spring"]);
    expect(["winter_melon", "bitter_melon", "lychee", "mango"].map(of)).toEqual(["summer", "summer", "summer", "summer"]);
    expect(["lotus_root", "pomelo", "persimmon"].map(of)).toEqual(["autumn", "autumn", "autumn"]);
    expect(["napa", "radish", "orange"].map(of)).toEqual(["winter", "winter", "winter"]);
    expect(seasonOf(4)).toBe("spring");
    expect(seasonOf(12)).toBe("winter");
    expect(seasonStatus(productById("lychee")!, "summer")).toBe("in");
    expect(seasonStatus(productById("lychee")!, "winter")).toBe("out");
    expect(seasonStatus(productById("tofu")!, "winter")).toBe("all");
  });

  it("converts 斤 and 两 the way the scale shows them", () => {
    expect(liangToGrams(10)).toBe(500);
    expect(liangToGrams(5)).toBe(250);
    expect(liangToGrams(1)).toBe(50);
    expect(liangToJin(20)).toBe(2);
    expect(liangToKg(20)).toBe(1);
    expect(QUICK_WEIGHTS.map(jinLabel)).toEqual(["半斤", "一斤", "一斤半", "两斤"]);
    expect([3, 2, 12, 30, 25].map(jinLabel)).toEqual(["三两", "两两", "一斤二", "三斤", "两斤半"]);
    expect(priceFor(15, 6, "斤")).toBe(9);
    expect(priceFor(3, 15, "两")).toBe(45);
    expect(weightAccuracy(10, 10)).toBe("exact");
    expect(weightAccuracy(11, 10)).toBe("close");
    expect(weightAccuracy(15, 10)).toBe("off");
  });

  it("uses scale props on real goods, and fills {qty} from the scale", () => {
    const scale = events.filter((e) => e.interactiveProp?.type === "jin_scale");
    expect(scale.length).toBeGreaterThanOrEqual(5);
    for (const e of scale) {
      const p = e.interactiveProp!;
      expect(productById(p.scaleItem!)?.price, e.id).toBeGreaterThan(0);
      expect(p.targetLiang).toBeGreaterThan(0);
    }
    const withQty = scale.flatMap((e) => e.variants[0].options).find((o) => o.chineseTemplate.includes("{qty}"))!;
    expect(optionChinese(withQty, { zh: "一斤半", byLang: { en: "1.5 jin" }, ids: [], liang: 15 })).toContain("一斤半");
    expect(optionChinese(withQty, null)).toContain("一斤");
  });

  it("uses explore props whose targets exist", () => {
    const explore = events.filter((e) => e.interactiveProp?.type === "store_explore");
    expect(explore.length).toBeGreaterThanOrEqual(4);
    for (const e of explore) for (const t of e.interactiveProp!.targets ?? []) expect(productById(t), t).toBeDefined();
  });

  it("adds optional Cantonese only at HSK 7–9, with Jyutping", () => {
    const yue = events.filter((e) => e.cantonese);
    expect(yue.length).toBeGreaterThanOrEqual(12);
    for (const e of yue) {
      expect(findStoryEvent(e.id)!.level.level).toBeGreaterThanOrEqual(7);
      expect(e.cantonese!.jyutping).toMatch(/^[a-z]+[1-6]( [a-z]+[1-6])*$/);
    }
    const phrases = yue.map((e) => e.cantonese!.yue);
    for (const p of ["几多钱一斤？", "唔该", "靓唔靓？", "新鲜吗？", "要几多？"]) expect(phrases).toContain(p);
  });

  it("remembers preferences and adapts later vendor lines", () => {
    let m = emptyMemory();
    m = applyMemory(m, { dislike: "苦瓜", goal: "冬瓜玉米排骨汤", budget: 100, party: 8, bones: "few", buy: ["ribs"] });
    expect(m.dislikedIngredients).toContain("苦瓜");
    expect(m.soupGoal).toBe("冬瓜玉米排骨汤");
    expect(m.bonePreference).toBe("few");
    expect(m.purchasedItems).toContain("ribs");
    const recalls = events.filter((e) => e.recall?.length);
    expect(recalls.length).toBeGreaterThanOrEqual(20);
    const lines = recalls.map((e) => recallLineFor(e, m)).filter(Boolean);
    expect(lines.length).toBeGreaterThan(10);
    for (const l of lines) expect(l!.chinese).not.toMatch(/\{\w+\}/);
    expect(fillLine({ chinese: "预算{budget}块，煲{goal}", pinyin: "", translationsByLang: { en: "{budget} yuan, {goal}" } }, m).chinese).toBe("预算100块，煲冬瓜玉米排骨汤");
    // memory is written somewhere for each kind of preference
    const writes = events.flatMap((e) => [...Object.values(e.memoryByOption ?? {}), e.memoryOnDone].filter(Boolean));
    for (const k of ["dislike", "goal", "budget", "party", "bones", "buy", "spice"]) expect(writes.some((w) => w && k in w), k).toBe(true);
  });

  it("awards coins per arc, an ingredient card per arc, six badges and 🏆 广州街坊", () => {
    const arcIds = new Set(levels.flatMap((l) => l.arcs.map((a) => a.id)));
    expect(Object.keys(GZM_CARDS).sort()).toEqual([...arcIds].sort());
    expect([...GZM_REWARDS.badges.map((b) => `${b.emoji} ${b.zh}`), `${GZM_REWARDS.trophy.emoji} ${GZM_REWARDS.trophy.zh}`]).toEqual(["🍎 水果小达人", "🥬 买菜新手", "🐟 海鲜识货王", "🥩 采购高手", "🍲 煲汤达人", "🗣️ 街市沟通高手", "🏆 广州街坊"]);
    for (const b of GZM_REWARDS.badges) for (const a of b.arcs) expect(arcIds.has(a), a).toBe(true);
    let p = emptyProgress();
    for (const e of levels[0].arcs[0].events) p = recordCompletion(p, e.id, 90, false);
    let r = storyRewards(story, p)!;
    expect(r.coins).toBe(50);
    expect(r.badges.find((b) => b.id === "fruit")!.earned).toBe(false);
    for (const e of events) p = recordCompletion(p, e.id, 90, false);
    r = storyRewards(story, p)!;
    expect(r.coins).toBe(19 * 50);
    expect(r.badges.every((b) => b.earned)).toBe(true);
    expect(r.trophy.earned).toBe(true);
  });

  it("ships the recorded market audio with credits", () => {
    const root = join(__dirname, "..", "public");
    for (const url of Object.values(MARKET_AUDIO)) expect(existsSync(join(root, url)), url).toBe(true);
    const credits = readFileSync(join(root, "audio/market/CREDITS.md"), "utf8");
    for (const f of Object.values(MARKET_AUDIO)) expect(credits).toContain(f.split("/").pop()!);
    expect(credits).toMatch(/CC BY 4\.0/);
    expect(credits).toMatch(/CC0/);
  });

  it("only goods for sale sit in a stall's product grid; props, freebies and the shopper's things have their own place", () => {
    const grid = (slot: string) => /^g\d+$/.test(slot);
    // In the catalogue: every non-product (signs, tools, containers, services) is off the grid.
    for (const p of MARKET_CATALOG) if (p.price === 0) expect(grid(p.slot), `${p.id} on ${p.section}/${p.slot}`).toBe(false);
    // Vegetable stalls really do sell 姜葱蒜, so those may stand in for a vegetable there.
    const okElsewhere = new Set(["gzm_veg:ginger", "gzm_veg:scallion", "gzm_veg:garlic"]);
    for (const level of guangzhouMarketCampaign())
      for (const arc of level.arcs)
        for (const e of arc.events) {
          const slots = MARKET_SLOTS[e.backgroundId as MarketZoneId] ?? {};
          for (const h of e.hotspots) {
            const slot = Object.entries(slots).find(([, b]) => b === h.bounds || (b.x === h.bounds.x && b.y === h.bounds.y && b.w === h.bounds.w))?.[0];
            const p = productForHotspot(h);
            if (!slot || !p || !grid(slot)) continue;
            expect(p.price > 0, `${e.id}: ${p.productName} is not for sale but sits in ${slot}`).toBe(true);
            expect(p.section === e.backgroundId || okElsewhere.has(`${e.backgroundId}:${p.id}`), `${e.id}: ${p.productName} from ${p.section} in the ${e.backgroundId} grid`).toBe(true);
          }
        }
  });
});
