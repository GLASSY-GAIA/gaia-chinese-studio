import { describe, expect, it } from "vitest";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { RJ_CARDS, RJ_ID, RJ_PREFIX, RJ_REWARDS, RJ_STORY, retailJobCampaign } from "@/data/stories/retailJobInterviewStory";
import { CONSEQUENCE_RULES, JOB_LISTINGS, KPI_METRICS, METERS, OFFER_SHEETS, RETAIL_ROLES, RETAIL_SCENES, RETAIL_SLOTS, RUBRIC, STORE_KPIS, sceneById } from "@/data/stories/retail/world";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { retailHotspots, retailSurfaceHotspot } from "@/components/story/RetailCareerStage";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { applyMemory, emptyMemory } from "@/lib/story/scenarioMemory";
import { RETAIL_AUDIO } from "@/lib/story/soundscapeEngine";
import type { RetailBackgroundId } from "@/types/story";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const levels = retailJobCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = RETAIL_ROLES.map((r) => r.id);

describe("零售求职冒险 story", () => {
  it("is registered in the hub with HSK 3–9 only", () => {
    expect(STORIES.map((s) => s.id)).toContain(RJ_ID);
    expect(storyById(RJ_ID)).toBe(RJ_STORY);
    expect(levels.map((l) => l.level)).toEqual([3, 4, 5, 6, 7, 8, 9]);
    expect(RJ_STORY.stage).toBe("retail");
    expect(RJ_STORY.icon).toBe("career");
  });

  it("has 19 arcs and 110 events in the planned shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[5, 5], [5, 5, 2], [6, 6, 4], [6, 6, 6], [6, 6], [7, 7, 6], [7, 8, 7]]);
    expect(events).toHaveLength(110);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(RJ_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(RJ_ID);
    }
  });

  it("gives every replay variant at least one right and one wrong reply, and passes the logic audit", () => {
    expect(validateStory(levels)).toEqual([]);
    expect(auditStory(RJ_STORY)).toEqual([]);
    for (const e of events) {
      expect(e.variants.length, e.id).toBeGreaterThanOrEqual(3);
      expect(e.variants.length, e.id).toBeLessThanOrEqual(4);
      for (const v of e.variants) {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      }
    }
  });

  it("has one speaking NPC per scene from nine roles, with distinct voices of both genders", () => {
    expect(ROLE_IDS).toHaveLength(9);
    for (const e of events) expect(ROLE_IDS, e.id).toContain(e.npcId);
    // 赵先生 is the career coach: he speaks in the 💼 simulator, the other eight run the scenes.
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(ROLE_IDS.filter((id) => id !== "rjob_zhao")));
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(9);
    expect(new Set(ROLE_IDS.map((id) => NPC_WORD[id].gender))).toEqual(new Set(["female", "male"]));
  });

  it("puts every event in a drawn scene whose props are all clickable", () => {
    const sceneIds = RETAIL_SCENES.map((s) => s.id);
    expect(new Set(RETAIL_SCENES.map((s) => s.env))).toEqual(new Set(["online", "hq", "store", "assessment", "offer"]));
    for (const e of events) expect(sceneIds, e.id).toContain(e.backgroundId);
    for (const s of RETAIL_SCENES) {
      expect(HOTSPOT_SLOTS[s.id]).toBe(RETAIL_SLOTS[s.id]);
      const hs = retailHotspots(s.id);
      expect(hs.map((h) => h.word)).toEqual(s.props.map((p) => p.word));
      for (const h of hs) {
        expect(h.bounds.x).toBeGreaterThanOrEqual(0);
        expect(h.bounds.x + h.bounds.w).toBeLessThanOrEqual(100);
        expect(h.bounds.y + h.bounds.h).toBeLessThanOrEqual(100);
      }
      for (const [x, y] of [[2, 2], [50, 50], [97, 97], [30, 90], [80, 40]]) expect(retailSurfaceHotspot(s.id, x, y).word.length, `${s.id} ${x},${y}`).toBeGreaterThan(0);
    }
    // Each event's own hotspots land on props of its scene, and keep their ids on the stage.
    for (const e of events) {
      const own = e.hotspots.filter((h) => !h.isNpc);
      const stage = retailHotspots(e.backgroundId as RetailBackgroundId, e.hotspots);
      for (const h of own) expect(stage.map((s) => s.id), `${e.id} ${h.word}`).toContain(h.id);
      expect(stage.some((h) => h.isNpc), e.id).toBe(true);
    }
  });

  it("draws the named props of the brief", () => {
    const words = new Set(RETAIL_SCENES.flatMap((s) => s.props.map((p) => p.word)));
    for (const w of ["招聘简章", "个人简历", "访客牌", "门店业绩看板", "商品陈列架", "电子价签", "退换货政策牌", "销售报表电脑", "门店布局图", "录用通知书", "薪资结构表"]) expect(words.has(w), w).toBe(true);
    expect(sceneById("rj_store_floor").props.length).toBeGreaterThanOrEqual(6);
  });

  it("keeps the simulator data fictional and complete", () => {
    expect(JOB_LISTINGS.length).toBeGreaterThanOrEqual(3);
    expect(KPI_METRICS.map((m) => m.zh)).toEqual(expect.arrayContaining(["客流量", "转化率", "客单价", "毛利率", "库存周转率"]));
    expect(STORE_KPIS.length).toBeGreaterThanOrEqual(2);
    for (const o of OFFER_SHEETS) {
      const rows = o.rows.map((r) => r.zh);
      for (const k of ["基本工资", "试用期", "绩效奖金", "五险一金", "带薪年假", "排班"]) expect(rows, `${o.id} ${k}`).toContain(k);
    }
    expect(RUBRIC.map((r) => r.weight)).toEqual([25, 20, 20, 15, 10, 10]);
    expect(METERS).toHaveLength(10);
    const text = JSON.stringify([JOB_LISTINGS, OFFER_SHEETS]);
    for (const brand of ["BOSS直聘", "智联", "前程无忧", "猎聘", "LinkedIn"]) expect(text).not.toContain(brand);
  });

  it("never treats a verbal offer as a signed contract", () => {
    const about = JSON.stringify(RJ_STORY.aboutByLang);
    expect(about).toMatch(/verbal offer is never a signed contract/);
    const signed = events.flatMap((e) => e.variants.flatMap((v) => choicesFor(e, v, levels).filter((c) => c.isCorrect).map((c) => c.chineseTemplate)));
    for (const s of signed) expect(s).not.toMatch(/口头.{0,6}(就是|等于)合同/);
  });

  it("remembers the candidate profile and lets later interviewers bring it up", () => {
    let m = emptyMemory();
    m = applyMemory(m, { cand: { strength: "analytical", salary: "high" } });
    expect(m.candidate).toEqual({ strength: "analytical", salary: "high" });
    const writes = events.flatMap((e) => [...Object.values(e.memoryByOption ?? {}), e.memoryOnDone].filter(Boolean));
    const keys = new Set(writes.flatMap((w) => Object.keys((w as { cand?: object }).cand ?? {})));
    for (const k of ["strength", "weakness", "salary", "pref", "decision"]) expect(keys.has(k), k).toBe(true);
    const recalls = events.filter((e) => e.recall?.some((r) => r.when.startsWith("cand:")));
    expect(recalls.length).toBeGreaterThanOrEqual(10);
    expect(CONSEQUENCE_RULES.length).toBeGreaterThanOrEqual(6);
  });

  it("awards a card per arc, nine badges and the 🏆 trophy", () => {
    const arcIds = new Set(levels.flatMap((l) => l.arcs.map((a) => a.id)));
    expect(Object.keys(RJ_CARDS).sort()).toEqual([...arcIds].sort());
    expect(RJ_REWARDS.badges).toHaveLength(9);
    for (const b of RJ_REWARDS.badges) for (const a of b.arcs) expect(arcIds.has(a), a).toBe(true);
  });

  it("ships the recorded office and store audio with credits", () => {
    const root = join(__dirname, "..", "public");
    for (const url of Object.values(RETAIL_AUDIO)) expect(existsSync(join(root, url)), url).toBe(true);
    const credits = readFileSync(join(root, "audio/retail/CREDITS.md"), "utf8");
    for (const f of Object.values(RETAIL_AUDIO)) expect(credits).toContain(f.split("/").pop()!);
    expect(credits).toMatch(/CC BY 4\.0/);
    expect(credits).toMatch(/CC0/);
  });
});
