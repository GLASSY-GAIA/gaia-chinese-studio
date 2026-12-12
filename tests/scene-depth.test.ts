import { describe, expect, it } from "vitest";
import { STORIES } from "@/data/stories";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";
import { SICHUAN_SLOTS, sceneById } from "@/data/stories/sichuan/world";
import { HUD_SAFE_TOP, placeSafeHotspotTooltip } from "@/components/story/ScenePropTooltip";
import { HOT_BAND, hudSafeBounds } from "@/components/story/SceneDepthLayout";
import { renderStage } from "./story-stage-render";

/*
 * The 2.5D depth system (src/components/story/SceneDepthLayout.tsx) for the four story campaigns:
 * labels and clickable boxes stay out of the HUD band, the noodle shop is built on three planes with
 * real-world proportions, and every prop that rests on something has a contact shadow.
 */

const CAMPAIGNS = ["haidilao-adventure", "sichuan-street-food", "metro-didi-mobility", "pku-rental-adventure"];
const stories = STORIES.filter((s) => CAMPAIGNS.includes(s.id));
const firstEvents = stories.flatMap((s) => {
  const seen = new Set<string>();
  return s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events)).filter((e) => !seen.has(e.backgroundId) && seen.add(e.backgroundId)).map((e) => ({ story: s, event: e }));
});

describe("HUD-safe tooltips", () => {
  const stage = { w: 1024, h: 576 };
  it("never places a label in the HUD band, even for the NPC whose box starts near the top", () => {
    const npc = { x: 690, y: 69, w: 266, h: 368 }; // NPC_BOUNDS on a 1024 × 576 stage
    const p = placeSafeHotspotTooltip(stage, npc, { w: 200, h: 28 });
    expect(p.top).toBeGreaterThanOrEqual(HUD_SAFE_TOP);
    // flipped inside the top of the figure, not below its feet
    expect(p.top).toBeLessThan(npc.y + 60);
  });
  it("keeps every hotspot label of the four campaigns under the HUD band", () => {
    for (const { event } of firstEvents)
      for (const h of event.hotspots) {
        const b = hudSafeBounds(h.bounds);
        const a = { x: (b.x / 100) * stage.w, y: (b.y / 100) * stage.h, w: (b.w / 100) * stage.w, h: (b.h / 100) * stage.h };
        const p = placeSafeHotspotTooltip(stage, a, { w: 220, h: 28 });
        expect(p.top, `${event.backgroundId}:${h.word}`).toBeGreaterThanOrEqual(HUD_SAFE_TOP);
      }
  });
  it("clips every clickable box to the band between the HUD and the dialogue", () => {
    for (const { event } of firstEvents)
      for (const h of event.hotspots) {
        const b = hudSafeBounds(h.bounds);
        expect(b.y, `${event.backgroundId}:${h.word}`).toBeGreaterThanOrEqual(HOT_BAND.top - 0.01);
        expect(b.y + b.h, `${event.backgroundId}:${h.word}`).toBeLessThanOrEqual(Math.max(HOT_BAND.bottom, HOT_BAND.top + 4) + 0.01);
      }
  });
  it("hangs Haidilao's lanterns and signs below the HUD band", () => {
    for (const bg of ["entrance_facade", "reception_desk", "waiting_area", "dining_booth", "sauce_bar", "noodle_stage", "checkout_counter"] as const) {
      const slots = HOTSPOT_SLOTS[bg] as Record<string, { y: number }>;
      for (const k of ["lantern", "sign"]) if (slots[k]) expect(slots[k].y, `${bg}:${k}`).toBeGreaterThanOrEqual(10.5);
    }
  });
});

describe("老面馆 on three planes", () => {
  const scene = sceneById("sc_noodle_shop");
  const r = (slot: string) => scene.props.find((p) => p.slot === slot)!.r;
  const bottom = (slot: string) => r(slot)[1] + r(slot)[3];
  const event = firstEvents.find((e) => e.event.backgroundId === "sc_noodle_shop")!;
  const html = renderStage("sichuan", event.event);

  it("draws the ceiling, the lit kitchen window, a counter with a top, a perspective floor and a dining table", () => {
    for (const mark of ["data-depth-ceiling", 'data-testid="kitchen-window"', "data-depth-counter", 'data-testid="burner"', "data-depth-floor", "data-depth-table", "data-depth-stool"]) expect(html).toContain(mark);
  });
  it("keeps the HUD band clear: nothing clickable above the eave", () => {
    for (const p of scene.props) expect(p.r[1], p.slot).toBeGreaterThanOrEqual(100);
  });
  it("seats the pot on the counter top and the dishes and bottles on the dining table", () => {
    expect(bottom("pot")).toBeGreaterThanOrEqual(318);
    expect(bottom("pot")).toBeLessThanOrEqual(354);
    for (const s of ["chopsticks", "dandan", "dumplings", "pepper", "chili_oil", "vinegar"]) {
      expect(bottom(s), s).toBeGreaterThanOrEqual(424);
      expect(bottom(s), s).toBeLessThanOrEqual(502);
    }
  });
  it("stands the stool on the floor, clearly taller than any bottle on the table", () => {
    expect(bottom("stool")).toBeGreaterThan(440);
    for (const s of ["vinegar", "chili_oil"]) expect(r("stool")[3], s).toBeGreaterThanOrEqual(r(s)[3] * 1.25);
    expect(r("stool")[2]).toBeGreaterThan(r("vinegar")[2] * 2);
  });
  it("keeps the dishes in proportion: bowls well under the pot, the side dish about half a bowl", () => {
    expect(r("dandan")[2]).toBeLessThan(r("pot")[2] * 0.8);
    expect(r("pepper")[2] / r("dandan")[2]).toBeGreaterThan(0.45);
    expect(r("pepper")[2] / r("dandan")[2]).toBeLessThan(0.7);
    expect(r("chili_oil")[2] / r("dandan")[2]).toBeLessThan(0.55);
  });
  it("matches its slots and physics data", () => {
    expect(Object.keys(SICHUAN_SLOTS.sc_noodle_shop).sort()).toEqual(Object.keys(SCENE_PHYSICS.sc_noodle_shop!.props).sort());
  });
});

describe("contact shadows", () => {
  for (const { story, event } of firstEvents.filter((e) => e.story.stage === "sichuan" || e.story.stage === "pku" || e.story.stage === "metro")) {
    it(`${event.backgroundId}: everything that rests on something casts one`, () => {
      const phys = SCENE_PHYSICS[event.backgroundId as keyof typeof SCENE_PHYSICS];
      if (!phys) return;
      const html = renderStage(story.stage, event);
      const resting = Object.entries(phys.props).filter(([, [s, , k]]) => !["wall", "ceiling", "screen", "behind", "post", "held"].includes(s) && !["flat", "area", "building"].includes(k));
      const shadows = (html.match(/data-contact-shadow/g) ?? []).length;
      expect(shadows).toBeGreaterThanOrEqual(resting.length);
    });
  }
});
