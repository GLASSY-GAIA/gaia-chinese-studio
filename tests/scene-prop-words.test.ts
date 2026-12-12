import { describe, expect, it } from "vitest";
import { DEFAULT_SLOT_ICON, SLOT_FALLBACK } from "@/components/story/ScenarioStage";
import { DRESSING } from "@/components/story/art/SceneDetails";
import { propIconSurface, surfaceAt } from "@/data/story/surfaces";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import type { BackgroundId } from "@/types/story";

/*
 * Every prop the Haidilao stage draws on its own (default slot art, slot fallbacks, table dressing)
 * answers a click with its own word, not 桌子 from the table under it. The real clicks are checked
 * in the browser by scripts/e2e-haidilao-props.mjs; this guards the word table.
 */
describe("drawn scene props have their own word", () => {
  const icons = new Set<string>([
    ...Object.values(DEFAULT_SLOT_ICON).flatMap((m) => Object.values(m ?? {})),
    ...Object.values(SLOT_FALLBACK),
    ...Object.values(DRESSING).flatMap((xs) => (xs ?? []).map(([icon]) => icon)),
  ]);
  for (const icon of icons)
    it(`${icon} → its own word`, () => {
      const key = propIconSurface(icon);
      expect(key, `${icon} has no word`).toBeTruthy();
      const h = surfaceAt("dining_booth", 50, 60, key);
      expect(["桌子", "墙", "地板"]).not.toContain(h.word);
    });

  it("a click on the pork plate in the booth says 肥牛", () => {
    const b = HOTSPOT_SLOTS.dining_booth.plate_l;
    const icon = DEFAULT_SLOT_ICON.dining_booth!.plate_l;
    expect(surfaceAt("dining_booth" as BackgroundId, b.x + b.w / 2, b.y + b.h * 0.8, propIconSurface(icon)).word).toBe("肥牛");
  });
});
