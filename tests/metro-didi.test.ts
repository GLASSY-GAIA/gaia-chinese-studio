import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findStoryEvent, STORIES, storyById } from "@/data/stories";
import { MD_CARDS, MD_ID, MD_PREFIX, MD_REWARDS, MD_STORY, metroDidiCampaign } from "@/data/stories/metroDidiCampaign";
import { FARE_SETS, LOST_FORM, MOBILITY_ROLES, MOBILITY_SCENES, MOBILITY_SCENE_IDS, PHONE_CALLS, PICKUP_SETS, ROUTE_SETS, STAGE_H, STAGE_W, TICKET_STATIONS } from "@/data/stories/metro/world";
import { HOTSPOT_SLOTS, NPC_WORD } from "@/data/story/scenes";
import { isPhoneScene, metroHotspots } from "@/components/story/MetroDidiStage";
import { choicesFor, validateStory } from "@/lib/story/choiceValidator";
import { auditStory } from "@/lib/story/storyLogicAuditor";
import { replayVariant } from "@/lib/story/replayParaphraseEngine";
import { scaffoldingFor } from "@/lib/story/storyEngine";
import type { InteractiveMobilityProp, MobilityPropType } from "@/types/story";

const levels = metroDidiCampaign();
const events = levels.flatMap((l) => l.arcs.flatMap((a) => a.events));
const ROLE_IDS = MOBILITY_ROLES.map((r) => r.id);

describe("城市出行记 · Metro & DiDi story", () => {
  it("is registered in the hub with HSK 3–6, translations on and the metro stage", () => {
    expect(STORIES.map((s) => s.id)).toContain(MD_ID);
    expect(storyById(MD_ID)).toBe(MD_STORY);
    expect(levels.map((l) => l.level)).toEqual([3, 4, 5, 6]);
    expect(MD_STORY.stage).toBe("metro");
    expect(MD_STORY.icon).toBe("metro");
    expect(MD_STORY.translationsOn).toBe(true);
    expect(MD_STORY.source).toBe("Story · Metro & DiDi");
    // 拼 on for HSK 3–4, off (toggleable) for 5–6.
    expect([3, 4, 5, 6].map((l) => MD_STORY.pinyinFor?.(l as 3 | 4 | 5 | 6))).toEqual([true, true, false, false]);
  });

  it("has 14 chapters and 52 scenes in the planned shape", () => {
    expect(levels.map((l) => l.arcs.map((a) => a.events.length))).toEqual([[4, 3, 4], [4, 4, 3], [4, 4, 3, 3], [4, 4, 4, 4]]);
    expect(events).toHaveLength(52);
    expect(Object.keys(MD_CARDS)).toHaveLength(14);
    expect(MD_REWARDS.badges.length).toBeGreaterThanOrEqual(4);
  });

  it("uses unique, prefixed event ids that resolve to this story", () => {
    const all = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.id))));
    expect(new Set(all).size).toBe(all.length);
    for (const e of events) {
      expect(e.id.startsWith(MD_PREFIX)).toBe(true);
      expect(findStoryEvent(e.id)?.story.id).toBe(MD_ID);
    }
  });

  it("gives every scene 3 paraphrased variants of 2+ exchanges, each with a right and a wrong reply", () => {
    expect(validateStory(levels)).toEqual([]);
    for (const e of events) {
      expect(e.variants.length, e.id).toBe(3);
      for (const v of e.variants) {
        const turns = [v, ...(v.turns ?? [])];
        expect(turns.length, e.id).toBeGreaterThanOrEqual(2);
        expect(turns.length, e.id).toBeLessThanOrEqual(4);
        for (const t of turns) {
          const cs = choicesFor(e, t, levels);
          expect(cs.some((c) => c.isCorrect), `${e.id} ${t.variantId}`).toBe(true);
          expect(cs.some((c) => !c.isCorrect), `${e.id} ${t.variantId}`).toBe(true);
          expect(t.npcFollowUpConfused.chinese, `${e.id} ${t.variantId}`).toBeTruthy();
        }
      }
      // Replays rotate: play n gets variant n mod 3.
      expect([0, 1, 2, 3].map((n) => replayVariant(e, n).index)).toEqual([0, 1, 2, 0]);
    }
  });

  it("passes the story logic audit with no errors", () => {
    expect(auditStory(MD_STORY).filter((i) => i.severity === "error")).toEqual([]);
  });

  it("has one speaking NPC per scene from the eight-person cast, each with its own voice", () => {
    expect(ROLE_IDS).toEqual(["colleague_xiaoli", "driver_wang", "auntie_chen", "friend_xiaozhang", "metro_staff", "airport_staff", "didi_support", "panel_speaker"]);
    expect(new Set(events.map((e) => e.npcId))).toEqual(new Set(ROLE_IDS));
    for (const role of MOBILITY_ROLES) {
      const lv = new Set(levels.filter((l) => l.arcs.some((a) => a.events.some((e) => e.npcId === role.id))).map((l) => l.level));
      for (const l of lv) expect(role.levels, `${role.id} at HSK ${l}`).toContain(l);
    }
    const voices = ROLE_IDS.map((id) => `${NPC_WORD[id].voice}:${NPC_WORD[id].pitchOffset}:${NPC_WORD[id].rateOffset}`);
    expect(new Set(voices).size).toBe(ROLE_IDS.length);
  });

  it("draws 12 scenes whose props stay inside the stage, clear of the NPC and of each other", () => {
    expect(MOBILITY_SCENE_IDS).toHaveLength(12);
    expect(new Set(events.map((e) => e.backgroundId)).size).toBe(12);
    for (const s of MOBILITY_SCENES) {
      expect(s.props.length, s.id).toBeGreaterThanOrEqual(6);
      for (const p of s.props) {
        const [x, y, w, h] = p.r;
        expect(x >= 0 && y >= 0 && x + w <= 780 && y + h <= STAGE_H, `${s.id}:${p.slot}`).toBe(true);
        expect(HOTSPOT_SLOTS[s.id]?.[p.slot], `${s.id}:${p.slot}`).toBeTruthy();
      }
      for (const a of s.props)
        for (const b of s.props) {
          if (a === b) continue;
          const ov = Math.max(0, Math.min(a.r[0] + a.r[2], b.r[0] + b.r[2]) - Math.max(a.r[0], b.r[0])) * Math.max(0, Math.min(a.r[1] + a.r[3], b.r[1] + b.r[3]) - Math.max(a.r[1], b.r[1]));
          expect(ov, `${s.id}: ${a.slot} × ${b.slot}`).toBe(0);
        }
    }
    expect(STAGE_W).toBe(1200);
  });

  it("turns every scene's props into dictionary hotspots, including the event's own words", () => {
    for (const e of events) {
      const hs = metroHotspots(e.backgroundId as (typeof MOBILITY_SCENE_IDS)[number], e.hotspots);
      for (const own of e.hotspots.filter((h) => !h.isNpc)) expect(hs.some((h) => h.id === own.id), `${e.id} ${own.word}`).toBe(true);
      expect(hs.filter((h) => h.isNpc)).toHaveLength(1);
      for (const h of hs) expect(h.pinyin, h.word).toBeTruthy();
    }
  });

  it("puts 滴滴客服 and the listed calls in the phone-call card", () => {
    for (const e of events) if (e.npcId === "didi_support") expect(isPhoneScene(e), e.id).toBe(true);
    for (const id of PHONE_CALLS) expect(events.some((e) => e.id === `${MD_PREFIX}${id}`), id).toBe(true);
  });

  it("opens all five interactive widgets on real scenario data", () => {
    const props = events.flatMap((e) => (e.interactiveProp ? [e.interactiveProp] : []));
    const types = new Set(props.map((p) => p.type));
    expect(types).toEqual(new Set<MobilityPropType>(["metro_ticket_machine", "amap_route_planner", "didi_ride_app", "didi_fare_dispute", "lost_found_form"]));
    for (const p of props) {
      const ctx = p.contextData ?? {};
      if (p.type === "amap_route_planner") expect(ROUTE_SETS[String(ctx.routes)]).toBeTruthy();
      if (p.type === "didi_ride_app") expect(PICKUP_SETS[String(ctx.pickups)]).toBeTruthy();
      if (p.type === "didi_fare_dispute") expect(FARE_SETS[String(ctx.fares)]?.lines.some((l) => l.disputable)).toBe(true);
      if (p.type === "lost_found_form") expect(LOST_FORM.lines.some((l) => l.id === ctx.line)).toBe(true);
    }
    expect(TICKET_STATIONS.length).toBeGreaterThanOrEqual(4);
    // The typed widget contract from the brief.
    const sample: InteractiveMobilityProp = { type: "didi_fare_dispute", promptByLang: { en: "x", vi: "x" }, contextData: { fares: "shenzhen_toll" } };
    expect(sample.type).toBe("didi_fare_dispute");
  });

  it("fills widget picks into the spoken reply, never a dangling slot", () => {
    for (const e of events.filter((x) => x.interactiveProp))
      for (const v of e.variants) for (const c of choicesFor(e, v, levels)) if (c.chineseTemplate.includes("{")) expect(c.chineseTemplate, e.id).toMatch(/\{items\}/);
  });

  it("draws original UI: no third-party logos or brand artwork in the widgets or scenes", () => {
    for (const f of ["src/components/story/MobilityProps.tsx", "src/components/story/art/MetroDidiArt.tsx", "src/components/story/MetroDidiStage.tsx"]) {
      const src = readFileSync(join(process.cwd(), f), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
      expect(src, f).not.toMatch(/<image\b|\.png|\.svg["']|logo/i);
      expect(src, f).not.toMatch(/滴滴|高德|支付宝|微信|["'>]\s*(Alipay|WeChat|Amap|DiDi)\b/);
    }
  });

  it("keeps the scaffolding sensible for HSK 3–6", () => {
    for (const l of [3, 4, 5, 6] as const) expect(scaffoldingFor(l)).toBeTruthy();
  });
});
