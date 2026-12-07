import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, GARDEN_PRESETS, propsFor, resolveBackground, useGardenBg } from "@/lib/garden/backgrounds";
import { SCENE_H, SCENE_W, sceneRects } from "@/lib/garden/scenes";

describe("garden backgrounds", () => {
  it("leads with the 5 featured themes, every non-meadow preset is a procedural scene inside the grid", () => {
    expect(GARDEN_PRESETS.filter((p) => p.featured).map((p) => p.name)).toEqual(["Đồng cỏ mùa xuân", "Hoàng hôn bên hồ", "Vườn đêm đầy sao", "Sân vườn trà đạo", "Bờ biển san hô"]);
    expect(GARDEN_PRESETS).toHaveLength(9);
    for (const p of GARDEN_PRESETS.slice(1)) {
      const r = sceneRects(p.id)!;
      expect(r.length).toBeGreaterThan(200);
      for (const [x, y, w, h] of r) {
        expect(w).toBeGreaterThan(0);
        expect(h).toBeGreaterThan(0);
        expect(x + w).toBeLessThanOrEqual(SCENE_W);
        expect(y + h).toBeLessThanOrEqual(SCENE_H);
      }
      // Ground covers the bottom rows where sprites stand.
      for (let y = 56; y < SCENE_H; y += 8) {
        const cols = new Set<number>();
        for (const [x, ry, w, h] of r) if (ry <= y && ry + h > y) for (let c = x; c < x + w; c++) cols.add(c);
        expect(cols.size, `${p.id} row ${y}`).toBe(SCENE_W);
      }
    }
  });
  it("prefers a real image file, then the procedural scene, then the classic meadow", () => {
    expect(resolveBackground("preset:sakura-courtyard", { urls: {}, files: { "sakura-courtyard": "/images/garden/sakura-courtyard.jpg" } })).toEqual({ kind: "image", url: "/images/garden/sakura-courtyard.jpg" });
    expect(resolveBackground("preset:sakura-courtyard", { urls: {}, files: {} })).toEqual({ kind: "scene", scene: "sakura-courtyard" });
    expect(resolveBackground("preset:default-meadow", { urls: {}, files: {} })).toEqual({ kind: "meadow" });
    expect(resolveBackground("custom:abc", { urls: { abc: "blob:x" }, files: {} })).toEqual({ kind: "image", url: "blob:x" });
    expect(resolveBackground("custom:gone", { urls: {}, files: {} })).toEqual({ kind: "meadow" });
  });
  it("moves an entity to another zone for one week and drops its dragged position", () => {
    useGardenBg.setState({ ...DEFAULT_PREFS, positions: { "preset:default-meadow": { a: [10, 10], b: [20, 20] } } });
    useGardenBg.getState().setZone("2026-W49", "a", "pond");
    const s = useGardenBg.getState();
    expect(s.zones).toEqual({ "2026-W49": { a: "pond" } });
    expect(s.positions["preset:default-meadow"]).toEqual({ b: [20, 20] });
    useGardenBg.getState().toggleProp("lantern");
    expect(propsFor("preset:default-meadow", useGardenBg.getState().props)).toEqual({ fence: true, pond: true, lantern: true });
    expect(propsFor("preset:coral-cove", useGardenBg.getState().props)).toEqual({ fence: false, pond: false, lantern: false });
  });
});
