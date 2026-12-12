import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { STORIES } from "@/data/stories";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { sceneHotspots, VIVID_PROPS, vividBox, vividHotspots, vividPropsFor, type VividProp } from "@/data/story/sceneHotspots";
import { VIVID_ART } from "@/components/story/art/VividPropPrimitives";
import { DEPTH } from "@/components/story/SceneDepthLayout";
import { sceneById as sichuanScene } from "@/data/stories/sichuan/world";
import { pkuSceneById } from "@/data/stories/pku/world";
import { mobilitySceneById } from "@/data/stories/metro/world";
import { sceneById as livestreamScene } from "@/data/stories/livestream/world";
import { sceneById as guangdongScene } from "@/data/stories/guangdong/world";
import type { PropFoleyId } from "@/lib/story/propFoleyIds";
import { renderStage } from "./story-stage-render";

/*
 * The vivid background props (src/data/story/sceneHotspots.ts, drawn by VividPropLayer): every one
 * has its word, pinyin, translations, anchor and foley id; sits under the HUD band and left of the
 * speaking NPC; never covers a scene prop it stands behind; and is drawn, grounded and clickable in
 * the stage the story really plays.
 */

const FOLEY: PropFoleyId[] = ["ceramic_bowl_clink", "chopsticks_tap", "soup_simmer_sizzle", "glass_bottle_clink", "paper_contract_rustle", "stamp_seal_thud", "livestream_pop_chime", "cardboard_box_tap", "transit_card_beep", "factory_switch_click"];
/** Things other props stand on: a prop drawn on them may overlap their box. */
const FURNITURE = new Set(["table", "desk", "bed", "counter", "stool", "seat", "line", "bench", "sofa", "coffee_table", "inspection_table", "bin", "cartons"]);
const scenes = Object.entries(VIVID_PROPS) as Array<[string, VividProp[]]>;

type Rect = { slot: string; x: number; y: number; w: number; h: number };
function sceneRects(bg: string): Rect[] {
  const r = (props: Array<{ slot: string; r: readonly [number, number, number, number] }>) => props.map((p) => ({ slot: p.slot, x: p.r[0], y: p.r[1], w: p.r[2], h: p.r[3] }));
  if (bg.startsWith("sc_")) return r(sichuanScene(bg as never).props);
  if (bg.startsWith("pku_")) return r(pkuSceneById(bg as never).props);
  for (const find of [mobilitySceneById, livestreamScene, guangdongScene] as Array<(id: never) => { props: Array<{ slot: string; r: readonly [number, number, number, number] }> } | undefined>) {
    const s = find(bg as never);
    if (s) return r(s.props);
  }
  const slots = (HOTSPOT_SLOTS as unknown as Record<string, Record<string, { x: number; y: number; w: number; h: number }>>)[bg] ?? {};
  return Object.entries(slots).map(([slot, b]) => ({ slot, x: (b.x / 100) * 1200, y: (b.y / 100) * 675, w: (b.w / 100) * 1200, h: (b.h / 100) * 675 }));
}
const overlap = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
const box = (p: VividProp) => {
  const [x, y, w, h] = vividBox(p);
  return { x, y, w, h };
};

describe("vivid prop hotspots", () => {
  it("fill every story campaign the brief names", () => {
    for (const bg of ["sc_noodle_shop", "sc_night_market", "dining_booth", "sauce_bar", "pku_weigongcun", "pku_studio", "chengdu_apartment_furnished", "douyin_livestream_studio", "metro_ticket_hall", "metro_platform_train", "dongguan_assembly_workshop", "dongguan_qc_testing_lab"]) expect(vividPropsFor(bg).length, bg).toBeGreaterThan(0);
  });
  for (const [bg, props] of scenes)
    it(`${bg}: word, pinyin, translations, anchor and foley for every prop`, () => {
      const spec = sceneHotspots(bg);
      expect(new Set(props.map((p) => p.id)).size, "unique ids").toBe(props.length);
      for (const [i, p] of props.entries()) {
        expect(p.hanzi, p.id).toMatch(/^[一-鿿]+$/);
        expect(p.pinyin.length, p.id).toBeGreaterThan(1);
        expect(p.translations.en && p.translations.vi, p.id).toBeTruthy();
        expect(FOLEY, p.id).toContain(p.foleyId);
        expect(VIVID_ART[p.art], p.id).toBeTruthy();
        expect(spec[i]).toMatchObject({ id: `${bg}:vivid:${p.id}`, hanzi: p.hanzi, foleyId: p.foleyId });
        const b = box(p);
        expect(Math.abs(spec[i].anchorX - (b.x + b.w / 2))).toBeLessThanOrEqual(1);
        expect(Math.abs(spec[i].anchorY - b.y)).toBeLessThanOrEqual(1);
        expect(vividHotspots(bg)[i].foleyId).toBe(p.foleyId);
      }
    });
  for (const [bg, props] of scenes)
    it(`${bg}: under the HUD band, left of the NPC, never over a prop it stands behind`, () => {
      const own = sceneRects(bg);
      const furniture = new Set(props.filter((p) => FURNITURE.has(p.id)).map((p) => p.id));
      for (const p of props) {
        const b = box(p);
        expect(b.y, `${p.id} top`).toBeGreaterThanOrEqual(DEPTH.HOT_MIN + 20);
        expect(b.y, `${p.id} clickable`).toBeLessThan(DEPTH.HOT_MAX - 8);
        expect(b.x, p.id).toBeGreaterThanOrEqual(0);
        expect(b.x + b.w, `${p.id} vs NPC`).toBeLessThanOrEqual(800);
        for (const o of own) {
          if (FURNITURE.has(o.slot) || overlap(b, o) < 30) continue;
          // in front of it (standing nearer the viewer) is fine: drawn over it, as in the room
          expect(b.y + b.h, `${p.id} sits behind ${o.slot}`).toBeGreaterThanOrEqual(o.y + o.h - 2);
        }
        for (const q of props) if (q !== p && !furniture.has(q.id) && !furniture.has(p.id)) expect(overlap(b, box(q)), `${p.id} × ${q.id}`).toBeLessThan(30);
      }
    });
});

describe("vivid props in the real stage", () => {
  const firsts = STORIES.flatMap((s) => {
    const seen = new Set<string>();
    return s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events)).filter((e) => VIVID_PROPS[e.backgroundId] && !seen.has(e.backgroundId) && seen.add(e.backgroundId)).map((e) => ({ s, e }));
  });
  it("covers every scene that has vivid props", () => {
    expect(new Set(firsts.map((f) => f.e.backgroundId))).toEqual(new Set(scenes.map(([bg]) => bg)));
  });
  for (const { s, e } of firsts)
    it(`${e.backgroundId}: drawn, grounded, tagged with its word and foley`, () => {
      const doc = new JSDOM(`<body>${renderStage(s.stage, e)}</body>`).window.document;
      for (const p of VIVID_PROPS[e.backgroundId]!) {
        const g = doc.querySelector(`[data-prop-id="vivid-${p.id}"]`);
        expect(g, p.id).toBeTruthy();
        expect(g!.getAttribute("data-word")).toBe(p.hanzi);
        expect(g!.getAttribute("data-foley")).toBe(p.foleyId);
        expect(Boolean(g!.querySelector("[data-contact-shadow]")), `${p.id} shadow`).toBe(!p.hang);
        // silhouette-only hover: the art is a .story-sil group, and no box outline is drawn
        expect(g!.querySelector(".story-sil[data-vivid]"), p.id).toBeTruthy();
        expect([...g!.querySelectorAll("rect")].some((r) => r.getAttribute("fill") === "transparent" && r.getAttribute("stroke")), p.id).toBe(false);
      }
      // the HTML hotspot boxes (Haidilao) or the SVG ones (the other stages) include the new words
      const clickable = [...doc.querySelectorAll('[data-testid="hotspot"]')].map((el) => el.getAttribute("data-word"));
      for (const p of VIVID_PROPS[e.backgroundId]!) expect(clickable, p.id).toContain(p.hanzi);
    });
});
