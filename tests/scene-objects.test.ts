import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { HOT_BAND } from "@/components/story/SceneDepthLayout";
import { STORIES } from "@/data/stories";
import { untaggedShapes } from "./scene-objects-helper";
import { renderStage } from "./story-stage-render";

/*
 * Clicking a bare spot of a scene teaches the word for what is drawn there. The stage asks the browser
 * which drawn shape is under the pointer and takes the nearest data-surface tag (hitProbe.ts), so:
 *   - every visible shape outside the props and the NPC carries a tag, or is marked as light / shadow /
 *     weather decoration (data-decor) that clicks fall through;
 *   - every tag is a known surface word;
 *   - the generic words (墙 wall, 地板 floor, 地面 ground, 天空 sky, 街道 street, 天花板 ceiling) sit only on
 *     the bare plane itself: on the shape, or on a group marked data-plane that holds nothing but that
 *     plane (tiles, grout). A window, a ladle or a stack of plates never resolves to 墙.
 */

describe("every drawn object in every story scene teaches its own word", () => {
  for (const s of STORIES) {
    const seen = new Set<string>();
    const events = s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events)).filter((e) => !seen.has(e.backgroundId) && seen.add(e.backgroundId));
    for (const e of events)
      it(`${s.id} · ${e.backgroundId}`, () => {
        const bad = untaggedShapes(renderStage(s.stage, e));
        expect(bad.slice(0, 12), `${bad.length} shapes:\n${bad.slice(0, 12).join("\n")}`).toEqual([]);
      });
  }
});

/*
 * One depth language for every story: each scene stands on a perspective ground plane (floor, pavement,
 * road: data-depth-floor) whose lines converge on the horizon, and whatever rests on it casts a contact
 * shadow. Worktop scenes, where a counter fills the whole foreground and is itself the 2.5D plane the
 * props sit on, are the only exceptions.
 */
const WORKTOP_SCENES = new Set(["checkout_counter", "myj_cashier", "myj_parcel", "sc_kitchen", "sc_zigong", "sc_archive", "sc_edit_suite"]);

describe("every story scene has the same 3-plane depth", () => {
  for (const s of STORIES) {
    const seen = new Set<string>();
    const events = s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events)).filter((e) => !seen.has(e.backgroundId) && seen.add(e.backgroundId));
    for (const e of events)
      it(`${s.id} · ${e.backgroundId}`, () => {
        const doc = new JSDOM(`<body>${renderStage(s.stage, e)}</body>`).window.document;
        const floors = doc.querySelectorAll("[data-depth-floor]").length;
        if (WORKTOP_SCENES.has(e.backgroundId)) expect(floors, "worktop scenes have no visible floor").toBe(0);
        else expect(floors, "a perspective ground plane").toBeGreaterThan(0);
        const phys = SCENE_PHYSICS[e.backgroundId];
        const drawn = [...doc.querySelectorAll("[data-slot],[data-prop-id]")].map((el) => el.getAttribute("data-slot") ?? el.getAttribute("data-prop-id")!);
        const resting = drawn.filter((slot) => {
          const p = phys?.props[slot];
          return p && (p[0] === "floor" || Boolean(phys?.surfaces && p[0] in phys.surfaces)) && !["flat", "area", "building"].includes(p[2]);
        });
        if (resting.length) expect(doc.querySelectorAll("[data-contact-shadow]").length, "contact shadows under resting props").toBeGreaterThan(0);
      });
  }
});

/*
 * Wall boards (menus, maps, screens, notices) hang below the HUD band, so the title pill and the
 * 拼 / 译 / Map / ♪ buttons never cover what they say. Shop signs built into a façade or a zone's header
 * strip, and windows, are architecture and may run up to the top edge.
 */
const ARCHITECTURE = new Set(["sign", "skyline", "window"]);
/** The stories drawn on the 1200 × 675 stage, whose boards are placed in stage units. */
const STAGE_1200 = new Set(STORIES.filter((s) => ["metro", "pku", "retail", "sichuan", "luckin", "mixue"].includes(s.stage ?? "")).flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.backgroundId as string)))));

describe("wall boards hang below the HUD band", () => {
  for (const [bg, slots] of Object.entries(HOTSPOT_SLOTS) as Array<[string, Record<string, { x: number; y: number; w: number; h: number }>]>) {
    const phys = SCENE_PHYSICS[bg as keyof typeof SCENE_PHYSICS];
    if (!phys || !STAGE_1200.has(bg)) continue;
    it(bg, () => {
      for (const [slot, b] of Object.entries(slots)) {
        const p = phys.props[slot];
        if (!p || p[0] !== "wall" || p[2] !== "flat" || ARCHITECTURE.has(slot)) continue;
        expect(b.y, `${bg}:${slot}`).toBeGreaterThanOrEqual(HOT_BAND.top);
      }
    });
  }
});
