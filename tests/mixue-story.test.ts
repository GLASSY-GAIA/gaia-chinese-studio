import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { MIXUE_ID, MIXUE_REWARDS, MIXUE_STORY, mixueCampaign, mixueNpcRate, mixuePinyin } from "@/data/stories/mixueStory";
import {
  checkPromo,
  defaultLine,
  lineText,
  MIXUE_BRANCH,
  MIXUE_GLOSSARY,
  MIXUE_NPC_RECT,
  MIXUE_PROPS,
  MIXUE_SLOTS,
  MIXUE_ZONES,
  mixueSurfaceAt,
  PRODUCTS,
  productById,
  promoById,
  PROMOS,
  SNOW_KING_ENTRY,
  subtotal,
  type OrderLine,
} from "@/data/stories/mixue/catalog";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { bestPromo, mixueSelection } from "@/components/story/MixueOrderSimulator";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { storyRewards } from "@/lib/story/rewards";
import { applyMemory, emptyMemory, memoryMatches, parseMemory } from "@/lib/story/scenarioMemory";
import { STORY_BEDS } from "@/lib/story/soundscapeEngine";
import { emptyProgress, recordCompletion } from "@/lib/story/storyEngine";
import { auditStory } from "@/lib/story/storyLogicAuditor";

const levels = mixueCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const story = storyById(MIXUE_ID);
const line = (id: string, extra: Partial<OrderLine> = {}): OrderLine => ({ ...defaultLine(productById(id)!), ...extra });
const overlap = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }, pad = 0) =>
  a.x - pad < b.x + b.w + pad && b.x - pad < a.x + a.w + pad && a.y - pad < b.y + b.h + pad && b.y - pad < a.y + a.h + pad;

describe("蜜雪冰城 story", () => {
  it("is registered in the Story Hub with HSK 1–6", () => {
    expect(STORIES.map((s) => s.id)).toContain(MIXUE_ID);
    expect(levels.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(story.stage).toBe("mixue");
    expect(story.soundscape).toBe("mixue_shop");
    expect(story.icon).toBe("icecream");
  });

  it("has 13 arcs and 65 events", () => {
    expect(levels.reduce((n, l) => n + l.arcs.length, 0)).toBe(13);
    expect(levels.map((l) => l.arcs.reduce((n, a) => n + a.events.length, 0))).toEqual([6, 8, 8, 10, 12, 21]);
    expect(events).toHaveLength(65);
    for (const e of events) {
      expect(e.id.startsWith("mx-")).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(MIXUE_ID);
    }
  });

  it("gives every turn of every replay variant at least one right and one wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    for (const e of events) {
      expect(e.variants.length, e.id).toBeGreaterThanOrEqual(3);
      e.variants.forEach((v) => {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      });
    }
  });

  it("passes the story logic audit (paraphrases, registers, memory recalls)", () => {
    const errors = auditStory(story).filter((f) => f.severity === "error");
    expect(errors.map((f) => `${f.event}: ${f.detail}`)).toEqual([]);
  });

  it("has exactly one speaking NPC per event across all nine roles, with male and female voices", () => {
    const roles = new Set(events.map((e) => e.npcId));
    expect(roles).toEqual(new Set(["mx_staff", "mx_maker", "mx_friend", "mx_classmate", "mx_coworker", "mx_manager", "mx_rider", "mx_club_lead", "mx_club_member"]));
    const genders = new Set([...roles].map((r) => NPC_WORD[r].gender));
    expect(genders).toEqual(new Set(["female", "male"]));
  });

  it("scaffolds by level: slow speech and pinyin at HSK 1–2, hidden pinyin at 5–6", () => {
    expect(mixueNpcRate(1)).toBe(0.85);
    expect(mixueNpcRate(2)).toBe(0.85);
    expect(mixueNpcRate(4)).toBe(1);
    expect([1, 2, 3, 4, 5, 6].map((l) => mixuePinyin(l as 1))).toEqual([true, true, false, false, false, false]);
    expect(MIXUE_STORY.pinyinFor?.(6)).toBe(false);
  });

  it("keeps every prop inside the scene, apart from the others (room for the 4 px hit padding) and clear of the NPC", () => {
    for (const z of MIXUE_ZONES) {
      expect(HOTSPOT_SLOTS[z.id]).toBe(MIXUE_SLOTS[z.id]);
      const props = MIXUE_PROPS[z.id];
      for (const p of props) {
        expect(p.rect.x).toBeGreaterThanOrEqual(0);
        expect(p.rect.y).toBeGreaterThanOrEqual(0);
        expect(p.rect.x + p.rect.w).toBeLessThanOrEqual(1200);
        expect(p.rect.y + p.rect.h).toBeLessThanOrEqual(675);
        expect(overlap(p.rect, MIXUE_NPC_RECT, 4), `${z.id} ${p.slot} vs NPC`).toBe(false);
        expect(MIXUE_GLOSSARY[p.word], p.word).toBeDefined();
      }
      for (let i = 0; i < props.length; i++)
        for (let j = i + 1; j < props.length; j++) expect(overlap(props[i].rect, props[j].rect, 4), `${z.id} ${props[i].slot} × ${props[j].slot}`).toBe(false);
    }
  });

  it("stands the 雪王 beside the entrance, clear of the sign, the rider and the menu lightbox", () => {
    const a = Object.fromEntries(MIXUE_PROPS.mx_outside.map((p) => [p.slot, p.rect]));
    const king = a.snow_king;
    expect(king.x).toBeGreaterThan(a.door.x + a.door.w);
    for (const other of ["sign", "rider", "lightbox", "door"]) expect(overlap(king, a[other], 4), other).toBe(false);
    expect(SNOW_KING_ENTRY.breakdown.map((b) => b.zh)).toEqual(["雪", "王"]);
    expect(SNOW_KING_ENTRY.related.map((r) => r.zh)).toEqual(["吉祥物", "皇冠", "冰淇淋"]);
    expect(SNOW_KING_ENTRY.example.zh).toBe("蜜雪冰城门口有一个很可爱的雪王。");
    expect(SNOW_KING_ENTRY.note.en).toMatch(/original illustration/);
  });

  it("teaches a word on every spot of every scene", () => {
    for (const z of MIXUE_ZONES)
      for (const [x, y] of [[5, 5], [600, 300], [1190, 670], [300, 600], [1000, 100]]) {
        const [word] = mixueSurfaceAt(z.id, x, y);
        expect(word.length, `${z.id} ${x},${y}`).toBeGreaterThan(0);
      }
  });

  it("uses the order simulator at every step with real products and promotions", () => {
    const sims = events.filter((e) => e.interactiveProp?.type === "mixue_order");
    expect(sims.length).toBeGreaterThanOrEqual(10);
    expect(new Set(sims.map((e) => e.interactiveProp!.mixue!.step))).toEqual(new Set(["product", "cart", "paid"]));
    for (const e of sims) {
      const mx = e.interactiveProp!.mixue!;
      if (mx.product) expect(productById(mx.product), e.id).toBeDefined();
      for (const p of mx.promos ?? []) expect(promoById(p), `${e.id} ${p}`).toBeDefined();
    }
  });

  it("stores products in the brand schema, never as verified current prices", () => {
    for (const d of PRODUCTS) {
      expect(d.brand).toBe("Mixue / 蜜雪冰城");
      expect(d.source).toMatch(/simulated/);
      expect(d.verificationDate).toBeNull();
      expect(d.ingredients.length).toBeGreaterThan(0);
    }
    for (const k of ["brand", "city", "branch", "address", "storeType", "orderingMethod", "pickupMethod", "source", "verificationDate"]) expect(MIXUE_BRANCH).toHaveProperty(k);
    // Toppings only where the product supports them.
    expect(productById("cone")!.customization.toppings).toBeUndefined();
    expect(productById("pearl")!.customization.toppings).toContain("奶盖");
  });

  it("checks promotion terms: hours, eligible products, limits and minimum spend", () => {
    expect(checkPromo(promoById("cone_half")!, [line("cone", { qty: 2 })]).ok).toBe(true);
    expect(checkPromo(promoById("cone_half")!, [line("cone", { qty: 2 })], 20).ok).toBe(false);
    expect(checkPromo(promoById("cone_half")!, [line("cone")]).ok).toBe(false);
    const combo = checkPromo(promoById("combo")!, [line("lemonade"), line("cone")]);
    expect(combo.ok).toBe(true);
    expect(combo.discount).toBe(1);
    expect(checkPromo(promoById("new_coupon")!, [line("pearl")]).reason?.zh).toMatch(/指定产品/);
    const small = checkPromo(promoById("spend20")!, [line("pearl")]);
    expect(small.ok).toBe(false);
    expect(small.reason?.zh).toMatch(/还差/);
    expect(checkPromo(promoById("spend20")!, [line("pearl", { qty: 3 })]).discount).toBe(3);
    expect(checkPromo(promoById("spend20")!, [line("peach", { qty: 3 })]).ok).toBe(false);
    expect(bestPromo([line("pearl", { qty: 3 })], PROMOS)?.promo.id).toBe("spend20");
    expect(subtotal([line("pearl", { toppings: ["珍珠", "奶盖"] })])).toBe(9);
  });

  it("turns an order into dialogue text and memory ids", () => {
    const l = line("lemonade", { ice: "少冰", sweet: "少糖" });
    expect(lineText(l).zh).toBe("一杯少冰少糖的冰鲜柠檬水");
    const sel = mixueSelection([l], 4, { pickup: "128", promo: "combo", pay: "扫码付款" });
    expect(sel.ids).toEqual(expect.arrayContaining(["product:lemonade", "ice:少冰", "sweet:少糖", "promo:combo", "pay:扫码付款"]));
    expect(sel.pickup).toBe("128");
  });

  it("remembers the Mixue profile and recalls it in later scenes", () => {
    let m = emptyMemory();
    m = applyMemory(m, { mixue: { favoriteCategory: "lemonade", icePreference: "少冰", sweetnessPreference: "少糖", pastOrderIssue: "拿错饮料", ordered: ["lemonade"], toppings: ["珍珠"], order: true } });
    expect(memoryMatches(m, "mixue:cat:lemonade")).toBe(true);
    expect(memoryMatches(m, "mixue:ice:少冰")).toBe(true);
    expect(memoryMatches(m, "mixue:sweet:少糖")).toBe(true);
    expect(memoryMatches(m, "mixue:issue")).toBe(true);
    const back = parseMemory(JSON.parse(JSON.stringify(m)));
    expect(back.mixue?.frequentlyOrdered).toContain("lemonade");
    expect(back.mixue?.preferredToppings).toContain("珍珠");
    expect(back.mixue?.orders).toBe(1);
    const recalls = events.filter((e) => (e.recall ?? []).some((r) => r.when.startsWith("mixue:")));
    expect(recalls.length).toBeGreaterThanOrEqual(5);
  });

  it("awards the eight badges and the trophy", () => {
    expect(MIXUE_REWARDS.badges.map((b) => b.zh)).toEqual(["第一支冰淇淋", "柠檬水爱好者", "点单小能手", "甜品探索家", "优惠发现者", "朋友的饮料采购员", "雪王粉丝", "沟通高手"]);
    let p = emptyProgress();
    for (const e of events) p = recordCompletion(p, e.id, 90, false);
    const r = storyRewards(story, p)!;
    expect(r.badges.every((b) => b.earned)).toBe(true);
    expect(r.trophy.zh).toBe("蜜雪冰城消费高手");
  });

  it("plays recorded shop sounds that ship with the app and are credited", () => {
    const bed = STORY_BEDS.mixue_shop;
    const credits = readFileSync("public/audio/mixue/CREDITS.md", "utf8");
    for (const f of [bed.music, ...bed.ambience.map((a) => a.file), "/audio/mixue/ice-clink.mp3", "/audio/mixue/shaker.mp3", "/audio/mixue/pickup-bell.mp3"]) {
      expect(existsSync(`public${f}`), f).toBe(true);
      expect(credits).toContain(f.split("/").pop()!);
    }
    expect(credits).toMatch(/CC0/);
  });
});
