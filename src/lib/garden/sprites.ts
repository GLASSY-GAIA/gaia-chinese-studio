import { sprite64 } from "./art64";
import type { GardenCatalogId, GardenStage } from "./catalog";

/**
 * Khu vườn Gaia pixel art. Every plant and companion, at every stage, is drawn on the same
 * 64×64 grid by ./art64 (1px ink outlines, 3-tone shading, ground strip on rows 56–58).
 *
 * Grid characters map to GARDEN_PALETTE; "." is transparent.
 */

export const GARDEN_PALETTE: Record<string, string> = {
  k: "#37343A", // ink outline / eyes
  w: "#FFFFFF",
  c: "#FFF9F1", // cream
  e: "#F7EFE3", // egg shell
  p: "#F5D5DD", // blush
  P: "#EBA9BA", // deeper blush (sakura petals)
  r: "#D77992", // rose
  R: "#B95C76",
  s: "#C9DCC5", // sage
  g: "#8FB289", // leaf
  G: "#5E8C61", // deep leaf
  H: "#3F6B4B", // pine shadow
  l: "#DDD5F1", // lavender
  L: "#A99AD6",
  y: "#E9B949", // amber
  Y: "#F6E2A6", // pale yellow
  u: "#C99227", // deep amber
  o: "#E08E45", // orange
  O: "#C8553D", // red-orange
  b: "#B08968", // bark / bear
  B: "#7A5C47", // dark bark
  d: "#9C7A5B", // soil
  D: "#7D6356", // dark soil (expansion sprites)
  // Shared with the companion art (src/lib/companion/art.ts)
  q: "#F7A8B8", // light pink
  x: "#D66885", // pink accent
  v: "#C3A3E0", // violet
  a: "#8FC1E3", // sky blue
  A: "#5B86B5", // deep blue
  i: "#CFE8F5", // ice / belly
  m: "#E7C39B", // tan
  h: "#5C4033", // dark brown
  f: "#DCD8E0", // light grey (3-tone grey highlight)
  j: "#E9E0E5", // white-fur shadow
  n: "#B9B4BE", // grey
  N: "#7D7684",
  t: "#E07A5F", // terracotta
  T: "#B85C45",
  // Egg stage (Trứng)
  E: "#FFFDF9", // shell highlight
  F: "#F5ECE0", // shell base
  Z: "#DFD0BE", // shell shadow
  I: "#FFF6C9", // sunny shell highlight
  J: "#F9DE77", // sunny shell
  K: "#E6BC4A", // sunny shell shadow
  C: "#C98A52", // caramel spots
  W: "#8ED8D2", // aqua waves
  M: "#A9DEC2", // mint speckles
  Q: "#79BFA0", // mint speckles (shadow side)
  "~": "rgba(55, 52, 58, 0.18)", // ground shadow under every species (rows 60–61)
};

export type Grid = string[];

/** Add a 1px ink outline around every filled shape and crop to the content (+outline). */
export function outline(grid: Grid): Grid {
  const h = grid.length;
  const w = Math.max(...grid.map((r) => r.length));
  const rows = grid.map((r) => r.padEnd(w, "."));
  // Pad by one so outlines never clip.
  const padded = [".".repeat(w + 2), ...rows.map((r) => `.${r}.`), ".".repeat(w + 2)];
  const out = padded.map((r) => r.split(""));
  for (let y = 0; y < h + 2; y++)
    for (let x = 0; x < w + 2; x++) {
      if (padded[y][x] !== ".") continue;
      const near = [padded[y - 1]?.[x], padded[y + 1]?.[x], padded[y]?.[x - 1], padded[y]?.[x + 1]].some((c) => c && c !== "." && c !== "k");
      if (near) out[y][x] = "k";
    }
  return crop(out.map((r) => r.join("")));
}

export function crop(grid: Grid): Grid {
  const filled = (r: string) => /[^.]/.test(r);
  let top = 0;
  let bottom = grid.length - 1;
  while (top < bottom && !filled(grid[top])) top++;
  while (bottom > top && !filled(grid[bottom])) bottom--;
  const rows = grid.slice(top, bottom + 1);
  let left = Infinity;
  let right = -1;
  for (const r of rows)
    for (let x = 0; x < r.length; x++)
      if (r[x] !== ".") {
        left = Math.min(left, x);
        right = Math.max(right, x);
      }
  if (right < 0) return rows;
  return rows.map((r) => r.slice(left, right + 1).padEnd(right - left + 1, "."));
}

const cache = new Map<string, Grid>();

export function gardenSprite(catalogId: GardenCatalogId, stage: GardenStage): Grid {
  const key = `${catalogId}:${stage}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const g = sprite64(catalogId, stage);
  cache.set(key, g);
  return g;
}
