import { describe, expect, it } from "vitest";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";
import { checkScene, pctBox, type Box, type PhysicsIssue } from "@/lib/story/scenePhysics";
import { DRESSING } from "@/components/story/art/SceneDetails";
import { STORIES } from "@/data/stories";

/*
 * Every element in every story background must rest on something (floor, counter, shelf, wall,
 * a post…) and be a believable size next to its neighbours: no coffee cup floating in the sky,
 * none bigger than the delivery rider beside it.
 */

const backgrounds = Object.keys(HOTSPOT_SLOTS).filter((k) => k !== "npc");
const fmt = (xs: PhysicsIssue[]) => xs.map((i) => `${i.scene}:${i.prop} [${i.rule}] ${i.detail}`).join("\n");

describe("scene physics: every prop in every story background", () => {
  it("covers every background that a story event uses", () => {
    const used = new Set(STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => e.backgroundId)))));
    const missing = [...used].filter((bg) => !SCENE_PHYSICS[bg as keyof typeof SCENE_PHYSICS]);
    expect(missing, `backgrounds without physics:\n${missing.join("\n")}`).toEqual([]);
  });

  for (const bg of backgrounds) {
    const phys = SCENE_PHYSICS[bg as keyof typeof SCENE_PHYSICS];
    it.skipIf(!phys)(`${bg}: props rest on a surface and keep a believable scale`, () => {
      const slots = HOTSPOT_SLOTS[bg as keyof typeof HOTSPOT_SLOTS] as Record<string, Box>;
      const issues = checkScene(bg, slots, phys!);
      expect(issues, fmt(issues)).toEqual([]);
    });
  }
});

describe("scene physics: the table dressing (extra dishes the backdrop lays out)", () => {
  for (const [bg, dishes] of Object.entries(DRESSING)) {
    const phys = SCENE_PHYSICS[bg as keyof typeof SCENE_PHYSICS];
    it.skipIf(!phys?.surfaces)(`${bg}: every dish stands inside a table or counter top`, () => {
      const bad = (dishes ?? []).flatMap(([icon, x, y, size], i) => {
        const box = pctBox([x, y, size, size], 1600, 900);
        // It stands if some surface of the scene holds it (same rules as a prop put on that surface).
        const fits = Object.keys(phys!.surfaces!).some(
          (s) => checkScene(bg, { d: box }, { ...phys!, squareArt: false, decor: [], props: { d: [s, 10, "item"] } }).filter((x) => x.rule !== "scale").length === 0,
        );
        return fits ? [] : [`${bg}: dressing #${i} ${icon} at (${x}, ${y}) size ${size} rests on no table or counter`];
      });
      expect(bad, bad.join("\n")).toEqual([]);
    });
  }
});
