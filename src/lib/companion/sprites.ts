import { type Grid, outline } from "../garden/sprites";
import { PET_FILLS, type PetId, PLANT_TOPS, type PlantId, POT } from "./art";

export { COMPANION_PALETTE, type PetId, type PlantId } from "./art";

/**
 * Original 16×16 (pets) and 16×24 (plants) pixel art for the companion widget. Each sprite is a
 * fill grid; `outline()` adds the 1px ink border the rest of the app uses. "." is transparent.
 * Drawn for GAIA STUDIO (side-view chibi style); no third-party tiles are traced or copied.
 */

/** Which fill characters are flowers (hidden while the plant is still growing). */
const BLOOM = /[rRqxyhvwpY]/g;

export function petSprite(id: PetId): Grid {
  return outline(PET_FILLS[id] ?? PET_FILLS.cat);
}

/** Growth 0 = sprout in the pot, 1 = leafy (no flowers yet), 2 = full bloom. */
export function plantSprite(id: PlantId, growth: 0 | 1 | 2 = 2): Grid {
  const top = growth === 0 ? PLANT_TOPS.sprout : PLANT_TOPS[id] ?? PLANT_TOPS.sprout;
  const shaped = growth === 1 && id !== "sprout" ? top.map((r) => r.replace(BLOOM, (ch) => (ch === "w" && id === "lily" ? "g" : "g"))) : top;
  return outline([...shaped, ...POT]);
}

export const PET_IDS = Object.keys(PET_FILLS) as PetId[];
export const PLANT_IDS = Object.keys(PLANT_TOPS) as PlantId[];
