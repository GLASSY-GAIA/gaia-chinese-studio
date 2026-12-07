import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, GARDEN_PRESETS, propsFor, resolveBackground, useGardenBg } from "@/lib/garden/backgrounds";
import { SCENE_H, SCENE_W, sceneRects } from "@/lib/garden/scenes";
import { PANO_H, PANO_W, SCENE320_IDS, scenePixels } from "@/lib/garden/scenes320";

describe("garden backgrounds", () => {
  it("paints the 12 Đổi cảnh nền scenes as detailed 960×180 panoramas with three filled wings", () => {
    expect(SCENE320_IDS).toHaveLength(12);
    expect(GARDEN_PRESETS.filter((p) => p.featured).map((p) => p.id).sort()).toEqual([...SCENE320_IDS].sort());
    for (const id of SCENE320_IDS) {
      const px = scenePixels(id);
      expect(px).toHaveLength(PANO_W * PANO_H);
      expect(px.every((c) => /^#[0-9a-f]{6}$/i.test(c)), id).toBe(true);
      expect(new Set(px).size, id).toBeGreaterThan(30);
      // Each wing is painted, not a copy of the sky colour.
      for (const wing of [0, 1, 2]) {
        const cols = new Set<string>();
        for (let y = 0; y < PANO_H; y += 2) for (let x = wing * 320; x < wing * 320 + 320; x += 2) cols.add(px[y * PANO_W + x]);
        expect(cols.size, `${id} wing ${wing}`).toBeGreaterThan(20);
      }
      // The left wing's foreground is water (Bờ hồ): the lake centre differs from the centre's ground.
      expect(px[160 * PANO_W + 256], id).not.toBe(px[176 * PANO_W + 420]);
    }
  });
  it("legacy procedural scenes stay inside the grid", () => {
    expect(GARDEN_PRESETS.filter((p) => p.featured).map((p) => p.name)).toEqual([
      "Đồng cỏ hoa anh đào",
      "Hoàng hôn bên hồ",
      "Vườn đêm đom đóm",
      "Sân vườn trà đạo Kyoto",
      "Bờ biển san hô",
      "Khu rừng nấm cổ tích",
      "Nhà kính thực vật",
      "Thảo nguyên cối xay gió",
      "Phố đèn lồng cổ trấn",
      "Thung lũng mây & khinh khí cầu",
      "Vườn thu hoạch mùa thu",
      "Suối nước nóng tuyết rơi",
    ]);
    expect(GARDEN_PRESETS).toHaveLength(17);
    for (const p of GARDEN_PRESETS.filter((q) => !q.featured && q.id !== "default-meadow")) {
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
    expect(resolveBackground("preset:greenhouse", { urls: {}, files: {} })).toEqual({ kind: "art", scene: "greenhouse" });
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
