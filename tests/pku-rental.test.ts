import { describe, expect, it } from "vitest";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { PKU_CARDS, PKU_ID, PKU_PREFIX, PKU_REWARDS, PKU_STORY, pkuRentalCampaign } from "@/data/stories/pkuRentalStory";
import { AREAS, BILL, CLAUSES, DAMAGE_CLAIMS, LISTINGS, PHOTO_SPOTS, PKU_ROLES, PKU_SCENES, PKU_SLOTS, monthlyCost } from "@/data/stories/pku/world";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { pkuHotspots, pkuSurfaceHotspot } from "@/components/story/PkuRentalStage";
import { BILL_CORRECT_TOTAL } from "@/components/story/PkuRentalProps";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { paraphraseCoverage } from "@/lib/story/replayParaphraseEngine";
import type { PkuBackgroundId } from "@/types/story";

const levels = pkuRentalCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = PKU_ROLES.map((r) => r.id);

describe("北京大学租房记 story", () => {
  it("is registered in the hub with HSK 3–6", () => {
    expect(STORIES.map((s) => s.id)).toContain(PKU_ID);
    expect(storyById(PKU_ID)).toBe(PKU_STORY);
    expect(levels.map((l) => l.level)).toEqual([3, 4, 5, 6]);
    expect(PKU_STORY.stage).toBe("pku");
    expect(PKU_STORY.icon).toBe("home");
    expect(PKU_STORY.pinyinFor?.(3)).toBe(true);
    expect(PKU_STORY.pinyinFor?.(4)).toBe(true);
    expect(PKU_STORY.pinyinFor?.(5)).toBe(false);
  });

  it("has 9 arcs and 36 events in the curriculum shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[4, 4], [4, 4], [4, 4], [4, 4, 4]]);
    expect(events).toHaveLength(36);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(PKU_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(PKU_ID);
    }
  });

  it("gives every replay variant a right and a wrong reply, and passes the logic audit", () => {
    expect(validateStory(levels)).toEqual([]);
    expect(auditStory(PKU_STORY)).toEqual([]);
    for (const e of events) {
      expect(e.variants.length, e.id).toBe(3);
      for (const v of e.variants) {
        const cs = choicesFor(e, v, levels);
        expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
        expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
      }
    }
  });

  it("plays 2–4 exchanges per scene, each with three distinct phrasings", () => {
    for (const e of events) {
      const turns = 1 + (e.followUps?.length ?? 0);
      expect(turns, e.id).toBeGreaterThanOrEqual(2);
      expect(turns, e.id).toBeLessThanOrEqual(4);
      for (const t of e.followUps ?? []) {
        expect(t).toHaveLength(3);
        expect(paraphraseCoverage({ ...e, variants: t }).repeats, e.id).toEqual([]);
        for (const v of t) {
          const cs = choicesFor({ ...e, variants: t }, v, levels);
          expect(cs.some((c) => c.isCorrect), e.id).toBe(true);
          expect(cs.some((c) => !c.isCorrect), e.id).toBe(true);
        }
      }
    }
  });

  it("casts nine original roles with distinct voices of both genders", () => {
    expect(ROLE_IDS).toHaveLength(9);
    for (const e of events) expect(ROLE_IDS, e.id).toContain(e.npcId);
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(9);
    expect(new Set(ROLE_IDS.map((id) => NPC_WORD[id].gender))).toEqual(new Set(["female", "male"]));
    const moods = new Set(events.map((e) => e.introExpression));
    for (const m of ["strict", "apologetic", "skeptical"]) expect(moods.has(m as never), m).toBe(true);
  });

  it("puts every event in a drawn scene whose props are all clickable", () => {
    const ids = PKU_SCENES.map((s) => s.id);
    for (const e of events) expect(ids, e.id).toContain(e.backgroundId);
    for (const s of PKU_SCENES) {
      expect(HOTSPOT_SLOTS[s.id]).toBe(PKU_SLOTS[s.id]);
      const hs = pkuHotspots(s.id);
      expect(hs.map((h) => h.word)).toEqual(s.props.map((p) => p.word));
      for (const h of hs) {
        expect(h.bounds.x).toBeGreaterThanOrEqual(0);
        expect(h.bounds.x + h.bounds.w).toBeLessThanOrEqual(100);
        expect(h.bounds.y + h.bounds.h).toBeLessThanOrEqual(100);
      }
      for (const [x, y] of [[20, 20], [600, 340], [1180, 660], [360, 620], [960, 200]]) expect(pkuSurfaceHotspot(s.id, x, y).word.length, `${s.id} ${x},${y}`).toBeGreaterThan(0);
    }
    for (const e of events) {
      const stage = pkuHotspots(e.backgroundId as PkuBackgroundId, e.hotspots);
      for (const h of e.hotspots.filter((x) => !x.isNpc)) expect(stage.map((s) => s.id), `${e.id} ${h.word}`).toContain(h.id);
      expect(stage.some((h) => h.isNpc), e.id).toBe(true);
    }
  });

  it("draws the named objects of the brief", () => {
    const words = new Set(PKU_SCENES.flatMap((s) => s.props.map((p) => p.word)));
    for (const w of ["租赁合同", "押金收据", "水电表", "暖气片", "钥匙", "地铁线路图", "临时住宿登记表"]) expect(words.has(w), w).toBe(true);
  });

  it("opens all five housing tools", () => {
    const types = new Set(events.map((e) => e.interactiveProp?.type).filter(Boolean));
    expect(types).toEqual(new Set(["beike_listing_browser", "lease_contract_inspector", "move_in_photo_checklist", "utility_bill_calculator", "haidian_neighborhood_matrix"]));
    for (const e of events) if (e.interactiveProp) expect(e.interactiveProp.pku?.mode, e.id).toBeTruthy();
  });

  it("keeps the widget data consistent with the dialogue", () => {
    // One fake listing, with red flags; real platforms named only.
    expect(LISTINGS.filter((l) => l.flags)).toHaveLength(1);
    // Each lease has exactly one unfair clause.
    for (const k of ["basic", "terminate"] as const) expect(CLAUSES[k].filter((c) => c.unfair)).toHaveLength(1);
    expect(new Set(PHOTO_SPOTS.map((p) => p.id)).size).toBe(PHOTO_SPOTS.length);
    expect(PHOTO_SPOTS.length).toBeGreaterThanOrEqual(4);
    expect(DAMAGE_CLAIMS.filter((c) => !c.photo)).toHaveLength(1);
    // One wrong bill line, and the corrected total.
    expect(BILL.filter((b) => b.wrong)).toHaveLength(1);
    expect(BILL_CORRECT_TOTAL).toBe(571);
    // 安娜 should find the closer flat is better value once time counts.
    const wdk = AREAS.find((a) => a.area === "Wudaokou")!;
    const hlg = AREAS.find((a) => a.area === "Huilongguan")!;
    expect(hlg.rent).toBeLessThan(wdk.rent);
    expect(monthlyCost(wdk)).toBeLessThan(monthlyCost(hlg));
    expect(monthlyCost(hlg, 0)).toBeLessThan(monthlyCost(wdk, 0));
  });

  it("remembers move-in photos and brings them back at move-out", () => {
    const writes = events.flatMap((e) => [e.memoryOnDone, ...Object.values(e.memoryByOption ?? {})].filter(Boolean));
    expect(JSON.stringify(writes)).toContain("pku_photos");
    expect(events.some((e) => e.recall?.some((r) => r.when === "cand:pku_photos=yes"))).toBe(true);
  });

  it("awards a card per arc, badges and the 🏆 trophy", () => {
    const arcIds = new Set(levels.flatMap((l) => l.arcs.map((a) => a.id)));
    expect(Object.keys(PKU_CARDS).sort()).toEqual([...arcIds].sort());
    expect(PKU_REWARDS.trophy?.emoji).toBe("🏆");
    for (const b of PKU_REWARDS.badges) for (const a of b.arcs) expect(arcIds.has(a), a).toBe(true);
  });
});
