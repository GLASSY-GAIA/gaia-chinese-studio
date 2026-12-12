import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { LS_CARDS, LS_ID, LS_PREFIX, LS_REWARDS, LS_STORY } from "@/data/stories/livestreamShoppingStory";
import { APARTMENT_ITEMS, APARTMENT_STORAGE_KEY, apartmentAt, apartmentStateAfter, BARE_SLOTS, COMPARE_SETS, HOUSEHOLD_CATALOG, isApartment, LIVESTREAM_ROLES, LIVESTREAM_SCENES, LIVESTREAM_SLOTS, LIVE_PRODUCTS, loadApartmentState, manjianTotal, saveApartmentState } from "@/data/stories/livestream/world";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { livestreamHotspots, livestreamSurfaceHotspot } from "@/components/story/LivestreamShoppingStage";
import { bundleSelection, buyMatches, buySelection, codeZh, compareSelection, damageSelection, evidenceMatches, evidenceSelection, pickupSelection, presaleSelection, thresholdSelection } from "@/components/story/LivestreamProps";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { auditContinuity } from "@/lib/story/continuityAuditor";
import { optionChinese } from "@/lib/story/storyEngine";
import type { PropSelection, StoryEvent, StoryLevel } from "@/types/story";
import { renderStage } from "./story-stage-render";

const levels = LS_STORY.levels();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = LIVESTREAM_ROLES.map((r) => r.id);
const followUps: StoryLevel[] = levels.map((l) => ({ ...l, arcs: l.arcs.map((a) => ({ ...a, events: a.events.map((e) => ({ ...e, id: `${e.id}-t2`, variants: e.followUps![0] })) })) }));
const ev = (id: string) => events.find((e) => e.id === id)!;

describe("中国直播间购物记 story", () => {
  it("is registered in the hub for HSK 3–6 with its own stage and icon", () => {
    expect(STORIES.map((s) => s.id)).toContain(LS_ID);
    expect(storyById(LS_ID)).toBe(LS_STORY);
    expect(levels.map((l) => l.level)).toEqual([3, 4, 5, 6]);
    expect(LS_STORY.stage).toBe("livestream");
    expect(LS_STORY.icon).toBe("livestream");
    expect(LS_STORY.translationsOn).toBe(true);
    expect([3, 4, 5, 6].map((l) => LS_STORY.pinyinFor!(l as never))).toEqual([true, true, false, false]);
  });

  it("has 12 arcs and 58 events in the planned shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[5, 4, 3], [5, 5, 5], [5, 5, 5], [5, 6, 5]]);
    expect(events).toHaveLength(58);
    expect(Object.keys(LS_CARDS)).toHaveLength(12);
    for (const b of LS_REWARDS.badges) for (const a of b.arcs) expect(Object.keys(LS_CARDS)).toContain(a);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(LS_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(LS_ID);
    }
  });

  it("gives every scene two exchanges of three replay variants, each with a right and a wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    expect(validateStory(followUps)).toEqual([]);
    for (const e of events) {
      expect(e.variants, e.id).toHaveLength(3);
      expect(e.followUps![0], e.id).toHaveLength(3);
      for (const v of [...e.variants, ...e.followUps![0]]) {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      }
    }
  });

  it("passes the logic and continuity audits on both exchanges", () => {
    expect(auditStory(LS_STORY)).toEqual([]);
    expect(auditStory({ ...LS_STORY, id: "ls-followups", levels: () => followUps })).toEqual([]);
    expect(auditContinuity(LS_STORY)).toEqual([]);
  });

  it("keeps prop slots in the first exchange only, and only where a prop fills them", () => {
    for (const e of events) {
      for (const v of e.followUps![0]) for (const o of v.options) expect(o.chineseTemplate, e.id).not.toMatch(/\{/);
      const slotted = e.variants.some((v) => v.options.some((o) => /\{(dish|total|items)\}/.test(o.chineseTemplate)));
      if (slotted) expect(e.interactiveProp, e.id).toBeTruthy();
      for (const v of e.variants) expect(v.npcLine.chinese, e.id).not.toMatch(/\{/);
    }
  });

  it("uses all six e-commerce widgets", () => {
    const types = new Set(events.map((e) => e.interactiveProp?.type).filter(Boolean));
    expect(types).toEqual(new Set(["douyin_livestream_room", "courier_station_pickup", "double11_manjian_calculator", "platform_spec_comparator", "presale_deposit_timeline", "evidence_dispute_builder"]));
  });

  it("casts seven people: 小林 (the learner) and six NPCs with distinct voices", () => {
    expect(ROLE_IDS).toHaveLength(6);
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(ROLE_IDS));
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(6);
  });

  it("ends with 小林's reflection on what a real bargain is", () => {
    const last = events[events.length - 1];
    const line = "以前我觉得直播间里便宜就值得买，现在我知道，真正划算的不是价格最低，而是买到自己真正需要、质量可靠的东西。";
    expect(last.followUps![0][0].options.find((o) => o.isOptimal)?.chineseTemplate).toBe(line);
  });

  it("puts every event in a drawn scene whose props are clickable, under the HUD and clear of the NPC and dialogue", () => {
    const ids = LIVESTREAM_SCENES.map((s) => s.id);
    for (const e of events) expect(ids, e.id).toContain(e.backgroundId);
    for (const s of LIVESTREAM_SCENES) {
      expect(HOTSPOT_SLOTS[s.id]).toBe(LIVESTREAM_SLOTS[s.id]);
      for (const p of s.props) {
        expect(p.r[0] + p.r[2], `${s.id}:${p.slot}`).toBeLessThanOrEqual(780);
        expect(p.r[1], `${s.id}:${p.slot}`).toBeGreaterThanOrEqual(92);
        expect(p.r[1] + p.r[3], `${s.id}:${p.slot}`).toBeLessThanOrEqual(530);
      }
      for (const [x, y] of [[20, 20], [600, 300], [1180, 660]]) expect(livestreamSurfaceHotspot(s.id, x, y).word.length).toBeGreaterThan(0);
    }
    expect(new Set(events.map((e) => e.backgroundId)).size).toBe(7);
  });

  it("teaches the brief's household vocabulary", () => {
    const words = Object.values(HOUSEHOLD_CATALOG).flatMap((c) => c.items.map((i) => i.zh));
    for (const w of ["杯子", "洗衣篮", "台灯", "电风扇", "窗帘", "收纳盒", "置物架", "吸尘器", "床单", "鞋架"]) expect(words).toContain(w);
  });
});

describe("小林's flat over six months", () => {
  const apartmentEvents = events.filter((e) => isApartment(e.backgroundId));

  it("starts bare and fills up in story order", () => {
    expect([...apartmentAt("ls-hsk3-arc1-e1").slots].sort()).toEqual([...BARE_SLOTS].sort());
    const after = apartmentAt("ls-hsk3-arc3-e1");
    for (const s of ["cups", "basket", "mat"]) expect(after.slots.has(s), s).toBe(true);
    expect(apartmentAt("ls-hsk4-arc1-e5").lamp).toBe("old");
    expect(apartmentAt("ls-hsk4-arc2-e1").lamp).toBe("new");
    expect(apartmentAt("ls-hsk4-arc3-e4").fan).toBe("old");
    expect(apartmentAt("ls-hsk4-arc3-e5").fan).toBe("new");
    expect(apartmentAt("ls-hsk5-arc1-e5").slots.has("shelf")).toBe(false);
    expect(apartmentAt("ls-hsk5-arc2-e1").slots.has("shelf")).toBe(true);
    expect(apartmentAt("ls-hsk5-arc3-e5").slots.has("vacuum")).toBe(true);
    // The 货不对板 chair is there for the dispute and gone once it is sent back.
    expect(apartmentAt("ls-hsk6-arc1-e5").slots.has("chair")).toBe(false);
    expect(apartmentAt("ls-hsk6-arc2-e6").slots.has("chair")).toBe(true);
    expect(apartmentAt("ls-hsk6-arc3-e1").slots.has("chair")).toBe(false);
    // The grey mat stays to the end.
    expect(apartmentAt("ls-hsk6-arc3-e5").slots.has("mat")).toBe(true);
  });

  it("only ever points at things that are in the room", () => {
    for (const e of apartmentEvents) {
      const own = apartmentAt(e.id).slots;
      for (const h of e.hotspots.filter((x) => !x.isNpc)) {
        const slot = h.id.split("-").pop()!;
        expect(own.has(slot), `${e.id}: ${slot}`).toBe(true);
      }
      const drawn = livestreamHotspots(e.backgroundId as never, e.hotspots, apartmentAt(e.id)).filter((h) => !h.isNpc);
      expect(drawn.length, e.id).toBe([...own].filter((s) => LIVESTREAM_SCENES.find((sc) => sc.id === e.backgroundId)!.props.some((p) => p.slot === s)).length);
    }
  });

  it("draws the room as it is at that event", () => {
    const html = (id: string) => renderStage("livestream", ev(id) as StoryEvent);
    expect(html("ls-hsk3-arc1-e1")).not.toContain('data-prop-id="mat"');
    expect(html("ls-hsk3-arc3-e1")).toContain('data-prop-id="mat"');
    expect(html("ls-hsk3-arc3-e1")).toMatch(/data-slot="lamp" data-variant="old"/);
    expect(html("ls-hsk4-arc3-e5")).toMatch(/data-slot="fan" data-variant="new"/);
    expect(html("ls-hsk6-arc2-e1")).toContain('data-prop-id="chair"');
    expect(html("ls-hsk6-arc3-e5")).not.toContain('data-prop-id="chair"');
  });

  it("persists what was bought under its own key, without going backwards on a replay", () => {
    const store = new Map<string, string>();
    const ls = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
    const g = globalThis as { window?: unknown };
    const prev = g.window;
    g.window = { localStorage: ls };
    try {
      saveApartmentState("ls-hsk5-arc3-e5");
      expect(JSON.parse(store.get(APARTMENT_STORAGE_KEY)!).items).toContain("vacuum");
      saveApartmentState("ls-hsk3-arc1-e2");
      expect(loadApartmentState()?.lastEventId).toBe("ls-hsk5-arc3-e5");
      expect(apartmentStateAfter("ls-hsk3-arc3-e1").items).toContain("mat");
    } finally {
      g.window = prev;
    }
    expect(APARTMENT_ITEMS.find((i) => i.slot === "mat")?.zh).toBe("灰色地垫");
  });
});

describe("the six e-commerce widgets feed what the learner says", () => {
  const fill = (id: string, sel: PropSelection) => {
    const e = ev(id);
    const o = e.variants[0].options.find((x) => x.isOptimal && x.chineseTemplate.includes("{dish}")) ?? e.variants[0].options.find((x) => x.chineseTemplate.includes("{dish}"))!;
    return optionChinese(o, sel);
  };

  it("抖音直播间: questions and orders", () => {
    const cups = LIVE_PRODUCTS.find((p) => p.id === "cups")!;
    const basket = LIVE_PRODUCTS.find((p) => p.id === "basket")!;
    expect(buySelection(cups, 0, 0, 1).zh).toBe("一套粉色的茶杯");
    expect(buyMatches({ color: "粉色", qty: 1 }, cups, 0, 0, 1)).toBe(true);
    expect(buyMatches({ color: "粉色", qty: 1 }, cups, 1, 0, 1)).toBe(false);
    expect(buySelection(basket, 0, 0, 1).zh).toBe("白色的大号洗衣篮");
    expect(buyMatches({}, basket, 0, 1, 1)).toBe(false);
    expect(fill("ls-hsk3-arc1-e5", buySelection(cups, 0, 0, 1))).toBe("我已经拍了一套粉色的茶杯！");
  });

  it("快递驿站: codes read aloud, damage photographed", () => {
    expect(codeZh("6-2-3018")).toBe("六二三零一八");
    expect(pickupSelection(["cups", "basket"]).zh).toBe("六二三零一八和六三一一二五");
    expect(fill("ls-hsk4-arc3-e3", damageSelection())).toBe("我拍好了：外壳的裂缝和压坏的包装。");
  });

  it("满减: the threshold and the bundle", () => {
    const need = ["curtain", "sheet", "pillow", "storage"];
    expect(manjianTotal(need, ["platform", "store"])).toEqual({ subtotal: 302, off: 70, total: 232 });
    expect(manjianTotal(need, ["platform"]).total).toBe(252);
    expect(manjianTotal(["curtain", "sheet"], ["platform", "store"]).off).toBe(20);
    expect(manjianTotal(["sheet", "pillow"], ["platform", "store"]).off).toBe(0);
    expect(thresholdSelection(need, ["platform", "store"]).zh).toBe("只买需要的四样，用两张券以后二百三十二块");
    expect(bundleSelection().zh).toBe("单买枕头和床单只要一百二十八块，比套装便宜三十一块");
  });

  it("比价: the best pick of every set is the one the dialogue names", () => {
    const shelf = COMPARE_SETS.find((s) => s.id === "shelf")!;
    const finals = shelf.offers.map((o) => o.price + o.shipping);
    expect(finals.indexOf(Math.min(...finals))).toBe(shelf.best);
    expect(shelf.offers[shelf.best].platform).toBe("京东");
    expect(fill("ls-hsk5-arc1-e3", compareSelection(shelf))).toBe("京东那家，九十二块包邮。抖音的售价最低，但加上运费反而更贵。");
    const history = COMPARE_SETS.find((s) => s.id === "history")!.history!;
    expect(Math.max(...history.months)).toBeLessThan(history.claimed);
    expect(fill("ls-hsk5-arc3-e4", compareSelection(COMPARE_SETS.find((s) => s.id === "vacuum")!))).toBe("B款，保修两年，电池能换。虽然贵两百，但是算下来性价比更高。");
  });

  it("预售 and 货不对板: rules and evidence", () => {
    expect(fill("ls-hsk5-arc2-e3", presaleSelection(false))).toBe("尾款要在十一月一号到三号之间付，一定要按时付。");
    expect(presaleSelection(true).zh).toContain("定金不退");
    expect(evidenceMatches(false, ["detail", "unbox", "label"])).toBe(true);
    expect(evidenceMatches(false, ["detail", "unbox", "label", "angry"])).toBe(false);
    expect(evidenceMatches(true, ["detail", "order", "clip", "chat"])).toBe(true);
    expect(evidenceMatches(true, ["order", "clip"])).toBe(false);
    expect(fill("ls-hsk6-arc2-e1", evidenceSelection(false))).toBe("货不对板。我准备好了详情页截图、开箱照片和底部标签，先找商家。");
  });
});

describe("static and brand-safe", () => {
  it("keeps platform brands out of the drawn scenes and serves assets statically", () => {
    const art = readFileSync(join(process.cwd(), "src/components/story/scenes/LivestreamShoppingScenes.tsx"), "utf8");
    for (const brand of ["抖音", "淘宝", "京东", "拼多多", "小红书"]) expect(art).not.toContain(brand);
    const wrangler = readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8");
    expect(wrangler).toMatch(/"run_worker_first":\s*false/);
  });
});
