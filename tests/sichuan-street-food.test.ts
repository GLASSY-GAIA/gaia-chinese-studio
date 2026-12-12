import { describe, expect, it } from "vitest";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { SC_CARDS, SC_ID, SC_PREFIX, SC_REWARDS, SC_STORY } from "@/data/stories/sichuanFoodStory";
import { DOC_CLIPS, MARKET_ITEMS, REVIEWS, SICHUAN_ROLES, SICHUAN_SCENES, SICHUAN_SLOTS, stallMath } from "@/data/stories/sichuan/world";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { sichuanHotspots, sichuanSurfaceHotspot } from "@/components/story/SichuanFoodStage";
import { cartSelection, flavorMatches, flavorSelection, reviewSelection, skewerSelection, stallSelection, storyboardOk, storyboardSelection } from "@/components/story/SichuanProps";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { optionChinese } from "@/lib/story/storyEngine";
import type { StoryLevel } from "@/types/story";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const levels = SC_STORY.levels();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = SICHUAN_ROLES.map((r) => r.id);
/** The follow-up exchanges as a parallel campaign, so the shared validators check them too. */
const followUps: StoryLevel[] = levels.map((l) => ({ ...l, arcs: l.arcs.map((a) => ({ ...a, events: a.events.map((e) => ({ ...e, id: `${e.id}-t2`, variants: e.followUps![0] })) })) }));

describe("四川街头美食探索记 story", () => {
  it("is registered in the hub for HSK 4–9 with its own stage and icon", () => {
    expect(STORIES.map((s) => s.id)).toContain(SC_ID);
    expect(storyById(SC_ID)).toBe(SC_STORY);
    expect(levels.map((l) => l.level)).toEqual([4, 5, 6, 7, 8, 9]);
    expect(SC_STORY.stage).toBe("sichuan");
    expect(SC_STORY.icon).toBe("noodles");
  });

  it("has 16 arcs and 71 events in the planned shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[5, 4, 4], [5, 4, 5], [4, 5, 4], [4, 4], [5, 5], [4, 4, 5]]);
    expect(events).toHaveLength(71);
    expect(Object.keys(SC_CARDS)).toHaveLength(16);
    for (const b of SC_REWARDS.badges) for (const a of b.arcs) expect(Object.keys(SC_CARDS)).toContain(a);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(SC_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(SC_ID);
    }
  });

  it("gives every scene two exchanges of three replay variants, each with a right and a wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    expect(validateStory(followUps)).toEqual([]);
    for (const e of events) {
      expect(e.variants, e.id).toHaveLength(3);
      expect(e.followUps, e.id).toHaveLength(1);
      expect(e.followUps![0], e.id).toHaveLength(3);
      for (const v of [...e.variants, ...e.followUps![0]]) {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      }
    }
  });

  it("passes the logic audit on both exchanges (registers, pinyin, no word-for-word replays)", () => {
    expect(auditStory(SC_STORY)).toEqual([]);
    expect(auditStory({ ...SC_STORY, id: "sc-followups", levels: () => followUps })).toEqual([]);
  });

  it("keeps prop slots in the first exchange only, and only where a prop fills them", () => {
    for (const e of events) {
      for (const v of e.followUps![0]) for (const o of v.options) expect(o.chineseTemplate, e.id).not.toMatch(/\{/);
      const slotted = e.variants.some((v) => v.options.some((o) => /\{(dish|total|items)\}/.test(o.chineseTemplate)));
      if (slotted) expect(e.interactiveProp, e.id).toBeTruthy();
      for (const v of e.variants) expect(v.npcLine.chinese, e.id).not.toMatch(/\{/);
    }
  });

  it("uses all six culinary props", () => {
    const types = new Set(events.map((e) => e.interactiveProp?.type).filter(Boolean));
    expect(types).toEqual(new Set(["flavor_spice_profiler", "wet_market_scale_cart", "skewer_pot_counter", "stall_unit_economics", "dianping_review_auditor", "documentary_storyboard"]));
  });

  it("adds a 🎧 Sichuan-flavoured line to HSK 7–9 scenes only", () => {
    const withLine = events.filter((e) => e.sichuan);
    expect(withLine.length).toBeGreaterThanOrEqual(12);
    for (const e of withLine) expect(findStoryEvent(e.id)!.level.level, e.id).toBeGreaterThanOrEqual(7);
  });

  it("ends at 老周's with 还是老样子", () => {
    const last = events[events.length - 1];
    expect(last.npcId).toBe("sc_zhou");
    expect(last.variants[0].npcLine.chinese).toBe("还是老样子？");
    expect(last.variants[0].options.find((o) => o.isOptimal)?.chineseTemplate).toBe("对，还是老样子。今天多放一点花椒！");
  });

  it("casts eight characters with distinct voices of both genders", () => {
    expect(ROLE_IDS).toHaveLength(8);
    for (const e of events) expect(ROLE_IDS, e.id).toContain(e.npcId);
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(ROLE_IDS));
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(8);
    expect(new Set(ROLE_IDS.map((id) => NPC_WORD[id].gender))).toEqual(new Set(["female", "male"]));
  });

  it("puts every event in a drawn scene whose props are all clickable and clear of the NPC and dialogue", () => {
    const ids = SICHUAN_SCENES.map((s) => s.id);
    for (const e of events) expect(ids, e.id).toContain(e.backgroundId);
    for (const s of SICHUAN_SCENES) {
      expect(HOTSPOT_SLOTS[s.id]).toBe(SICHUAN_SLOTS[s.id]);
      expect(sichuanHotspots(s.id).map((h) => h.word)).toEqual(s.props.map((p) => p.word));
      for (const p of s.props) {
        expect(p.r[0] + p.r[2], `${s.id}:${p.slot}`).toBeLessThanOrEqual(780);
        expect(p.r[1] + p.r[3], `${s.id}:${p.slot}`).toBeLessThanOrEqual(505);
      }
      for (const [x, y] of [[20, 20], [600, 300], [1180, 660], [300, 600]]) expect(sichuanSurfaceHotspot(s.id, x, y).word.length, `${s.id} ${x},${y}`).toBeGreaterThan(0);
    }
  });

  it("fills the learner's words from each culinary prop", () => {
    expect(flavorSelection(1, 1, false).zh).toBe("微辣，少放花椒");
    expect(flavorMatches({ la: 1, ma: 1 }, 1, 1, false)).toBe(true);
    expect(flavorMatches({ la: 1, cool: true }, 1, 2, false)).toBe(false);
    const cart = cartSelection([["zhurou", 5], ["qingcai", 10], ["hongjiao", 2]]);
    expect(cart.zh).toBe("半斤猪肉、一斤青菜和二两红花椒");
    expect(cart.total).toBe(25);
    const sk = skewerSelection({ niurou: 4, tudou: 4 });
    expect(sk.zh).toBe("八串");
    expect(sk.total).toBe(6);
    const st = stallSelection(12);
    expect(st.zh).toBe("十二块");
    expect(st.total).toBe(Math.round(stallMath(12).margin));
    expect(stallMath(9).margin).toBeLessThan(15);
    expect(reviewSelection(Object.fromEntries(REVIEWS.map((r) => [r.id, r.verdict]))).zh).toMatch(/条真实/);
    const signed = DOC_CLIPS.filter((c) => c.consent === "signed").map((c) => c.id);
    expect(storyboardOk("consent", null, signed)).toBe(true);
    expect(storyboardOk("consent", null, [...signed, "c3"])).toBe(false);
    expect(storyboardOk("final", "t2", signed)).toBe(false);
    expect(storyboardOk("final", "t1", signed)).toBe(true);
    expect(storyboardSelection(null, signed).zh).toBe("我留下了四段有同意的素材");
    expect(MARKET_ITEMS.length).toBeGreaterThan(3);
    // A slotted reply reads naturally once filled.
    const e = events.find((x) => x.interactiveProp?.type === "flavor_spice_profiler")!;
    const o = e.variants[0].options.find((x) => x.chineseTemplate.includes("{dish}"))!;
    expect(optionChinese(o, flavorSelection(1, 1, false))).toBe("老板，来一碗担担面，微辣，少放花椒，谢谢！");
  });

  it("keeps brands out of the drawn signs and serves its assets statically", () => {
    const art = readFileSync(join(process.cwd(), "src/components/story/scenes/SichuanFoodScenes.tsx"), "utf8");
    for (const brand of ["海底捞", "大众点评", "小红书", "抖音", "美团"]) expect(art).not.toContain(brand);
    const wrangler = readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8");
    expect(wrangler).toMatch(/"run_worker_first":\s*false/);
  });
});
