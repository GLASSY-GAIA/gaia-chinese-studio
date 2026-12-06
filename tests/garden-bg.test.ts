import { describe, expect, it } from "vitest";
import { GARDEN_PRESETS, resolveBackground } from "@/lib/garden/backgrounds";
import { SCENE_H, SCENE_W, sceneRects } from "@/lib/garden/scenes";

describe("garden backgrounds", () => {
  it("has 5 presets, 4 of them with an original procedural scene inside the grid", () => {
    expect(GARDEN_PRESETS.map((p) => p.id)).toEqual(["default-meadow", "sakura-courtyard", "lakeside-picnic", "pixel-tea-shop", "classical-pavilion"]);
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
      expect(r.some(([x, y, w, h]) => x <= 0 && w >= SCENE_W && y <= 56 && y + h >= SCENE_H)).toBe(true);
    }
  });
  it("prefers a real image file, then the procedural scene, then the classic meadow", () => {
    expect(resolveBackground("preset:sakura-courtyard", { urls: {}, files: { "sakura-courtyard": "/images/garden/sakura-courtyard.jpg" } })).toEqual({ kind: "image", url: "/images/garden/sakura-courtyard.jpg" });
    expect(resolveBackground("preset:sakura-courtyard", { urls: {}, files: {} })).toEqual({ kind: "scene", scene: "sakura-courtyard" });
    expect(resolveBackground("preset:default-meadow", { urls: {}, files: {} })).toEqual({ kind: "meadow" });
    expect(resolveBackground("custom:abc", { urls: { abc: "blob:x" }, files: {} })).toEqual({ kind: "image", url: "blob:x" });
    expect(resolveBackground("custom:gone", { urls: {}, files: {} })).toEqual({ kind: "meadow" });
  });
});
