import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { GD_CARDS, GD_ID, GD_PREFIX, GD_REWARDS, GD_STORY } from "@/data/stories/guangdongFactoryStory";
import { GUANGDONG_ROLES, GUANGDONG_SCENES, GUANGDONG_SLOTS, loadSourcingState, milestonesBefore, officeSampleAt, saveSourcingState, SOURCING_STORAGE_KEY, sourcingStateAfter, weightedScore, SUPPLIERS, zhNum } from "@/data/stories/guangdong/world";
import { BUSINESS_EXPRESSIONS, GUANGDONG_CITIES, MANUFACTURING_CATALOG } from "@/data/story/guangdongManufacturingCatalog";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { guangdongHotspots, guangdongSurfaceHotspot } from "@/components/story/GuangdongFactoryStage";
import { docsSelection, fanSelection, ganttSelection, qcSelection, quarantineLots, quoteSelection, realGap, scorecardSelection, yuanZh } from "@/components/story/GuangdongProps";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { auditContinuity } from "@/lib/story/continuityAuditor";
import { optionChinese } from "@/lib/story/storyEngine";
import type { PropSelection, StoryEvent, StoryLevel } from "@/types/story";
import { renderStage } from "./story-stage-render";

const levels = GD_STORY.levels();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = GUANGDONG_ROLES.map((r) => r.id);
const followUps: StoryLevel[] = levels.map((l) => ({ ...l, arcs: l.arcs.map((a) => ({ ...a, events: a.events.map((e) => ({ ...e, id: `${e.id}-t2`, variants: e.followUps![0] })) })) }));
const ev = (id: string) => events.find((e) => e.id === id)!;

describe("广东工厂参观记 story", () => {
  it("is registered in the hub for HSK 3–7 with its own stage and icon", () => {
    expect(STORIES.map((s) => s.id)).toContain(GD_ID);
    expect(storyById(GD_ID)).toBe(GD_STORY);
    expect(GD_STORY.titleByLang.zh).toBe("广东工厂参观记：从第一次拜访到国际采购合作");
    expect(levels.map((l) => l.level)).toEqual([3, 4, 5, 6, 7]);
    expect(GD_STORY.stage).toBe("guangdong");
    expect(GD_STORY.icon).toBe("factory");
    expect(GD_STORY.translationsOn).toBe(true);
    expect([3, 4, 5, 6, 7].map((l) => GD_STORY.pinyinFor!(l as never))).toEqual([true, true, false, false, false]);
  });

  it("has 15 arcs and 84 events in the planned shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[5, 4, 5], [5, 5, 5], [6, 6, 6], [6, 6, 6], [6, 6, 7]]);
    expect(events).toHaveLength(84);
    expect(Object.keys(GD_CARDS)).toHaveLength(15);
    for (const b of GD_REWARDS.badges) for (const a of b.arcs) expect(Object.keys(GD_CARDS)).toContain(a);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(GD_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(GD_ID);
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
    expect(auditStory(GD_STORY)).toEqual([]);
    expect(auditStory({ ...GD_STORY, id: "gd-followups", levels: () => followUps })).toEqual([]);
    expect(auditContinuity(GD_STORY)).toEqual([]);
  });

  it("keeps prop slots in the first exchange only, and only where a prop fills them", () => {
    for (const e of events) {
      for (const v of e.followUps![0]) for (const o of v.options) expect(o.chineseTemplate, e.id).not.toMatch(/\{/);
      const slotted = e.variants.some((v) => v.options.some((o) => /\{(dish|total|items)\}/.test(o.chineseTemplate)));
      if (slotted) expect(e.interactiveProp, e.id).toBeTruthy();
      for (const v of e.variants) expect(v.npcLine.chinese, e.id).not.toMatch(/\{/);
    }
  });

  it("uses all six manufacturing and trade widgets", () => {
    const types = new Set(events.map((e) => e.interactiveProp?.type).filter(Boolean));
    expect(types).toEqual(new Set(["fan_component_inspector", "quotation_moq_negotiator", "production_gantt_tracker", "qc_root_cause_matrix", "supplier_scorecard_auditor", "incoterm_export_doc_checker"]));
  });

  it("casts ten people: 小林 (the learner) and nine NPCs with distinct voices", () => {
    expect(ROLE_IDS).toHaveLength(9);
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(ROLE_IDS));
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(9);
  });

  it("ends in the Dongguan workshop with 王总 and 小林's reflection, word for word", () => {
    const last = events[events.length - 1];
    expect(last.id).toBe("gd-hsk7-arc3-e7");
    expect(last.backgroundId).toBe("dongguan_assembly_workshop");
    expect(last.npcId).toBe("gd_wang");
    const v = last.followUps![0][0];
    expect(v.npcLine.chinese).toBe("还记得你第一次来我们工厂的时候吗？那时候你对生产流程还不太了解。没想到现在，你已经能独立负责这么大的项目了。");
    expect(v.options.find((o) => o.isOptimal)?.chineseTemplate).toBe("我以前以为采购就是找产品、谈价格、下订单。现在我明白了，真正做好采购，需要了解生产、质量、供应链，也需要理解合作伙伴的实际情况。");
  });

  it("puts every event in a drawn scene whose props are clickable, under the HUD and clear of the NPC and dialogue", () => {
    const ids = GUANGDONG_SCENES.map((s) => s.id);
    for (const e of events) expect(ids, e.id).toContain(e.backgroundId);
    for (const s of GUANGDONG_SCENES) {
      expect(HOTSPOT_SLOTS[s.id]).toBe(GUANGDONG_SLOTS[s.id]);
      for (const p of s.props) {
        expect(p.r[0] + p.r[2], `${s.id}:${p.slot}`).toBeLessThanOrEqual(780);
        expect(p.r[1], `${s.id}:${p.slot}`).toBeGreaterThanOrEqual(92);
        expect(p.r[1] + p.r[3], `${s.id}:${p.slot}`).toBeLessThanOrEqual(530);
      }
      for (const [x, y] of [[20, 20], [600, 300], [1180, 660]]) expect(guangdongSurfaceHotspot(s.id, x, y).word.length).toBeGreaterThan(0);
    }
    expect(new Set(events.map((e) => e.backgroundId)).size).toBe(11);
  });

  it("teaches the brief's manufacturing vocabulary and Guangdong geography", () => {
    const words = Object.values(MANUFACTURING_CATALOG).flatMap((c) => c.items.map((i) => i.zh));
    for (const w of ["车间", "生产线", "质检员", "注塑", "冲压", "电机", "风扇叶片", "起订量", "抽检", "全检", "根本原因", "整改措施", "良品率"]) expect(words).toContain(w);
    expect(GUANGDONG_CITIES.map((c) => c.zh)).toEqual(expect.arrayContaining(["东莞", "深圳", "广州", "佛山", "中山"]));
    expect(BUSINESS_EXPRESSIONS.prices.lines).toContain("我们希望先下一笔试订单。");
  });
});

describe("the sourcing project over eighteen months", () => {
  it("fills the project board in story order", () => {
    expect(milestonesBefore("gd-hsk3-arc1-e1")).toEqual([]);
    expect(milestonesBefore("gd-hsk4-arc1-e1").map((m) => m.id)).toEqual(["catalog"]);
    expect(milestonesBefore("gd-hsk6-arc1-e1").map((m) => m.id)).toEqual(["catalog", "sample_approved", "trial_order", "trial_delivered"]);
    expect(milestonesBefore("gd-hsk7-arc3-e7").map((m) => m.id)).not.toContain("delivered");
    expect(sourcingStateAfter("gd-hsk7-arc3-e7").milestones).toContain("delivered");
    expect(sourcingStateAfter("gd-hsk6-arc3-e5").suppliers).toEqual(["dongguan", "foshan"]);
  });

  it("only puts a sample on the office desk once the story has one, and never points at a missing one", () => {
    expect(officeSampleAt("gd-hsk3-arc1-e1")).toBe("none");
    expect(officeSampleAt("gd-hsk4-arc3-e5")).toBe("fan");
    expect(officeSampleAt("gd-hsk7-arc3-e1")).toBe("humidifier");
    for (const e of events.filter((x) => x.backgroundId === "hcmc_trading_office")) {
      const drawn = guangdongHotspots("hcmc_trading_office", e.hotspots, e.id).filter((h) => !h.isNpc).map((h) => h.word);
      for (const h of e.hotspots.filter((x) => !x.isNpc)) expect(drawn, `${e.id}: ${h.word}`).toContain(h.word);
    }
    const html = (id: string) => renderStage("guangdong", ev(id) as StoryEvent);
    expect(html("gd-hsk3-arc1-e1")).not.toContain('data-prop-id="sample"');
    expect(html("gd-hsk4-arc3-e5")).toMatch(/data-slot="sample" data-variant="fan"/);
    expect(html("gd-hsk7-arc3-e1")).toMatch(/data-slot="sample" data-variant="humidifier"/);
    expect(html("gd-hsk6-arc3-e1")).toContain('data-milestone="noise_8d"');
  });

  it("persists the ledger under its own key, without going backwards on a replay", () => {
    const store = new Map<string, string>();
    const ls = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
    const g = globalThis as { window?: unknown };
    const prev = g.window;
    g.window = { localStorage: ls };
    try {
      saveSourcingState("gd-hsk6-arc2-e6");
      expect(SOURCING_STORAGE_KEY).toBe("gaia_zh_studio_guangdong_sourcing_state");
      expect(JSON.parse(store.get(SOURCING_STORAGE_KEY)!).milestones).toContain("noise_8d");
      saveSourcingState("gd-hsk3-arc1-e2");
      expect(loadSourcingState()?.lastEventId).toBe("gd-hsk6-arc2-e6");
      expect(loadSourcingState()?.productLine).toContain("加湿器");
    } finally {
      g.window = prev;
    }
  });
});

describe("the six factory widgets feed what the learner says", () => {
  const fill = (id: string, sel: PropSelection) => {
    const e = ev(id);
    const o = e.variants[0].options.find((x) => x.isOptimal && x.chineseTemplate.includes("{dish}"))!;
    return optionChinese(o, sel);
  };

  it("reads numbers the way they are said", () => {
    expect(zhNum(300)).toBe("三百");
    expect(yuanZh(162000)).toBe("十六万两千");
    expect(weightedScore(SUPPLIERS[0])).toBe(8.2);
    expect(weightedScore(SUPPLIERS[1])).toBe(8);
    expect(realGap()).toBe(1.5);
    expect(quarantineLots().map((l) => l.id)).toEqual(["M-0815", "M-0819"]);
  });

  it("fan inspector: assembly order, the noisy part, cord and buttons", () => {
    expect(fill("gd-hsk3-arc3-e2", fanSelection("parts"))).toBe("记住了，顺序是底座、电机、风扇叶片、外壳。");
    expect(fill("gd-hsk4-arc1-e4", fanSelection("noise"))).toBe("电机最重要，它决定噪音和耐用，对吧？");
    expect(fill("gd-hsk4-arc3-e1", fanSelection("buttons"))).toBe("我检查好了：电源线一点八米，没问题，可是二档和定时按钮有点松。");
  });

  it("quotation: trial order, tiers, deposit, volume", () => {
    expect(fill("gd-hsk4-arc2-e2", quoteSelection("trial", 300))).toBe("我们希望先下三百台的试订单，单价高一点也可以接受。");
    expect(fill("gd-hsk4-arc2-e3", quoteSelection("quote", 1000))).toBe("看清楚了，报价单上写着一千台单价五十八块，比试订单便宜七块。");
    expect(fill("gd-hsk5-arc1-e3", quoteSelection("terms", 1000, 30))).toBe("我们建议百分之三十定金，百分之七十尾款。");
    expect(fill("gd-hsk6-arc1-e4", quoteSelection("volume", 3000))).toBe("我们算了一下：三千台，单价五十四块，总价十六万两千块。");
  });

  it("Gantt: the plan, the late motors, the substitute chip", () => {
    expect(fill("gd-hsk5-arc1-e4", ganttSelection("plan"))).toBe("我把进度表做好了：物料准备十天、组装七天、测试三天、包装三天、出货检验两天，一共二十五天。");
    expect(fill("gd-hsk5-arc1-e6", ganttSelection("shortage"))).toBe("我建议先装外壳和底座、印包装，电机一到马上总装。");
    expect(fill("gd-hsk7-arc3-e2", ganttSelection("substitute"))).toBe("我们选B款芯片，先做五天实验室验证。");
  });

  it("root cause and quarantine, scorecard, export documents and the split", () => {
    expect(fill("gd-hsk6-arc2-e3", qcSelection("trace"))).toBe("根本原因是电机来料批次不稳定，来料检验没测噪音。");
    expect(fill("gd-hsk6-arc2-e4", qcSelection("quarantine"))).toBe("要隔离的是M-0815和M-0819两批，一共一千二百台。");
    expect(fill("gd-hsk6-arc3-e4", scorecardSelection("compare"))).toBe("算下来，单价便宜四块，可是包装另算两块五，实际只便宜一块五。");
    expect(fill("gd-hsk6-arc3-e5", scorecardSelection("report"))).toBe("综合评分是东莞八点二分，佛山八分，佛山可以做备选。");
    expect(fill("gd-hsk5-arc3-e4", docsSelection("docs"))).toBe("有问题：装箱单写的是四十九箱、二百九十四台，应该是五十箱、三百台。");
    expect(fill("gd-hsk7-arc3-e4", docsSelection("split"))).toBe("我们决定分两批：先发百分之六十，三周后发百分之四十。");
  });
});

describe("static and brand-safe", () => {
  it("keeps real company names out of the drawn scenes and serves assets statically", () => {
    const art = readFileSync(join(process.cwd(), "src/components/story/scenes/GuangdongFactoryScenes.tsx"), "utf8");
    for (const brand of ["美的", "格力", "Midea", "Gree", "富士康", "华为"]) expect(art).not.toContain(brand);
    const wrangler = readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8");
    expect(wrangler).toMatch(/"run_worker_first":\s*false/);
  });
});

describe("Guangdong cast wardrobe", () => {
  it("dresses office and trade-fair characters from the shared wardrobe and keeps factory uniforms", async () => {
    const { createElement } = await import("react");
    const { renderToStaticMarkup } = await import("react-dom/server");
    const { GuangdongPerson } = await import("@/components/story/scenes/GuangdongFactoryScenes");
    const garment = (id: string) => renderToStaticMarkup(createElement("svg", null, createElement(GuangdongPerson, { id: id as never, mood: "idle" as never }))).match(/data-garment="([a-z_]+)"/)?.[1];
    expect(garment("gd_chen")).toBe("blazer");
    expect(garment("gd_wang")).toBe("tangzhuang");
    expect(garment("gd_li")).toBe("sweater_vest");
    expect(garment("gd_zhang")).toBeUndefined();
    expect(garment("gd_huang")).toBeUndefined();
  });
});
