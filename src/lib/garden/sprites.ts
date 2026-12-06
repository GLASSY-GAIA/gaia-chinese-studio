import { PET_FILLS, type PetId, PLANT_TOPS, type PlantId } from "../companion/art";
import type { GardenCatalogId, GardenStage } from "./catalog";

/**
 * Original Gaia World pixel art. Trees are generated procedurally (seeded, deterministic) from a
 * species recipe; companions are small hand-drawn fill grids. Every sprite gets an automatic 1px
 * ink outline, so the art matches the app's ink-border sticker style.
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
  // Shared with the companion art (src/lib/companion/art.ts)
  q: "#F7A8B8", // light pink
  x: "#D66885", // pink accent
  v: "#C3A3E0", // violet
  a: "#8FC1E3", // sky blue
  A: "#5B86B5", // deep blue
  i: "#CFE8F5", // ice / belly
  m: "#E7C39B", // tan
  h: "#5C4033", // dark brown
  n: "#B9B4BE", // grey
  N: "#7D7684",
  t: "#E07A5F", // terracotta
  T: "#B85C45",
};

export type Grid = string[];

const W = 34;
const H = 34;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (s: string) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);

class Canvas {
  cells: string[][] = Array.from({ length: H }, () => Array(W).fill("."));
  set(x: number, y: number, ch: string) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && x < W && y >= 0 && y < H) this.cells[y][x] = ch;
  }
  get(x: number, y: number) {
    return x >= 0 && x < W && y >= 0 && y < H ? this.cells[y][x] : ".";
  }
  /** Filled disc with light (top-left) and shadow (bottom-right) shading. */
  blob(cx: number, cy: number, r: number, base: string, light: string, dark: string) {
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++)
      for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
        const dx = x - cx;
        const dy = y - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 > r * r + 0.6) continue;
        const lit = dx + dy;
        this.set(x, y, lit < -r * 1.05 ? light : lit > r * 0.55 ? dark : base);
      }
  }
  rect(x0: number, y0: number, w: number, h: number, ch: string) {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) this.set(x, y, ch);
  }
  /** Sprinkle accents on cells that are already filled with one of `on`. */
  sprinkle(rng: () => number, count: number, on: string, chars: string[], region?: { y1: number }) {
    let placed = 0;
    for (let tries = 0; placed < count && tries < count * 40; tries++) {
      const x = Math.floor(rng() * W);
      const y = Math.floor(rng() * (region?.y1 ?? H));
      if (!on.includes(this.get(x, y))) continue;
      this.set(x, y, chars[Math.floor(rng() * chars.length)]);
      placed++;
    }
  }
  toGrid(): Grid {
    return this.cells.map((r) => r.join(""));
  }
}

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

// ---------------------------------------------------------------------------
// Trees
// ---------------------------------------------------------------------------

type TreeId = "sakura" | "oak" | "pine" | "tropical_palm" | "golden_flower" | "autumn_maple";

interface Leaves {
  base: string;
  light: string;
  dark: string;
  accents: string[];
}

const LEAVES: Record<TreeId, Leaves> = {
  sakura: { base: "p", light: "w", dark: "P", accents: ["r", "w", "P"] },
  oak: { base: "g", light: "s", dark: "G", accents: ["b", "B"] },
  pine: { base: "G", light: "g", dark: "H", accents: ["b", "w"] },
  tropical_palm: { base: "g", light: "s", dark: "G", accents: ["b"] },
  golden_flower: { base: "y", light: "Y", dark: "u", accents: ["o"] },
  autumn_maple: { base: "o", light: "y", dark: "O", accents: ["y", "O", "r"] },
};

const BASE_Y = H - 2; // soil row

function soil(c: Canvas, cx: number, half: number) {
  for (let x = -half; x <= half; x++) c.set(cx + x, BASE_Y, "d");
  for (let x = -half + 1; x <= half - 1; x++) c.set(cx + x, BASE_Y - 1, "d");
}

function trunk(c: Canvas, cx: number, height: number, width: number) {
  const top = BASE_Y - 1 - height;
  for (let y = top; y < BASE_Y - 1; y++)
    for (let i = 0; i < width; i++) c.set(cx - Math.floor(width / 2) + i, y, i === width - 1 && width > 1 ? "B" : "b");
  // root flare
  if (width >= 2) {
    c.set(cx - Math.floor(width / 2) - 1, BASE_Y - 2, "b");
    c.set(cx - Math.floor(width / 2) + width, BASE_Y - 2, "B");
  }
  return top;
}

function sprout(c: Canvas, cx: number, leaf: Leaves, pine: boolean) {
  soil(c, cx, 4);
  c.set(cx, BASE_Y - 2, "G");
  c.set(cx, BASE_Y - 3, "G");
  c.set(cx, BASE_Y - 4, "G");
  const L = pine ? "G" : leaf.base === "p" || leaf.base === "o" || leaf.base === "y" ? "g" : leaf.base;
  for (const [dx, dy] of [[-1, -4], [-2, -5], [-1, -5], [1, -5], [2, -6], [1, -6], [-3, -5]] as const) c.set(cx + dx, BASE_Y + dy, L);
  if (pine) c.set(cx, BASE_Y - 6, "G");
}

function roundCanopy(c: Canvas, cx: number, top: number, r: number, leaf: Leaves, spread: number) {
  const cy = top - r + 2;
  c.blob(cx, cy, r, leaf.base, leaf.light, leaf.dark);
  if (spread > 0) {
    c.blob(cx - r * 0.85, cy + r * 0.35, r * spread, leaf.base, leaf.light, leaf.dark);
    c.blob(cx + r * 0.85, cy + r * 0.35, r * spread, leaf.base, leaf.light, leaf.dark);
  }
  return cy;
}

function pineCanopy(c: Canvas, cx: number, top: number, tiers: number, width: number, leaf: Leaves) {
  let y = top + 1;
  for (let t = 0; t < tiers; t++) {
    const tierH = 3 + Math.floor(width / 4);
    const w0 = 1 + t;
    for (let i = 0; i < tierH; i++) {
      const half = Math.round(w0 + (i / (tierH - 1)) * (width / 2 + t * 0.6 - w0));
      for (let x = -half; x <= half; x++) c.set(cx + x, y + i, x > half * 0.4 ? leaf.dark : x < -half * 0.6 ? leaf.light : leaf.base);
    }
    y += tierH - 1;
  }
  // tip
  c.set(cx, top, leaf.base);
}

function palm(c: Canvas, cx: number, height: number, fronds: number, nuts: boolean) {
  soil(c, cx, 5);
  // curved, ringed trunk
  let x = cx;
  const top = BASE_Y - 2 - height;
  for (let y = BASE_Y - 2; y > top; y--) {
    const k = (BASE_Y - 2 - y) / height;
    x = cx + Math.round(Math.sin(k * 1.4) * 2);
    c.set(x, y, (BASE_Y - y) % 2 ? "b" : "B");
    c.set(x + 1, y, "B");
  }
  const tx = x;
  const ty = top;
  const dirs = [
    [-1, -0.2], [1, -0.2], [-1, 0.4], [1, 0.4], [-0.5, -0.9], [0.5, -0.9], [-1, 0.9], [1, 0.9],
  ].slice(0, fronds);
  const len = 4 + Math.floor(height / 3);
  for (const [dx, dy] of dirs)
    for (let i = 0; i <= len; i++) {
      const fx = tx + dx * i;
      const fy = ty + dy * i + (i * i) / (len * 1.6);
      c.set(fx, fy, i % 2 ? "g" : "G");
      c.set(fx, fy + 1, "g");
    }
  if (nuts) {
    c.set(tx - 1, ty + 1, "B");
    c.set(tx + 1, ty + 1, "B");
    c.set(tx, ty + 2, "B");
  }
}

function flower(c: Canvas, cx: number, cy: number, r: number, leaf: Leaves) {
  for (let a = 0; a < 6; a++) {
    const ang = (a / 6) * Math.PI * 2;
    c.blob(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, r * 0.75, leaf.base, leaf.light, leaf.dark);
  }
  c.blob(cx, cy, Math.max(1, r * 0.6), "o", "y", "B");
}

function goldenFlower(c: Canvas, cx: number, stage: number, leaf: Leaves) {
  soil(c, cx, 6);
  const heads: Array<[number, number, number]> =
    stage === 2 ? [[0, 8, 1.4]] : stage === 3 ? [[0, 12, 2.2], [-4, 8, 1.4]] : [[0, 17, 2.8], [-6, 11, 2], [6, 13, 2]];
  for (const [dx, h, r] of heads) {
    for (let y = 0; y < h; y++) c.set(cx + dx + (y > h / 2 && dx ? Math.sign(-dx) : 0) * 0, BASE_Y - 2 - y, "G");
    c.set(cx + dx - 1, BASE_Y - 2 - Math.floor(h / 3), "g");
    c.set(cx + dx - 2, BASE_Y - 3 - Math.floor(h / 3), "g");
    c.set(cx + dx + 1, BASE_Y - 3 - Math.floor(h / 2), "g");
    c.set(cx + dx + 2, BASE_Y - 4 - Math.floor(h / 2), "g");
    if (stage === 2) {
      c.blob(cx + dx, BASE_Y - 2 - h, 1.2, "y", "Y", "u");
      c.set(cx + dx, BASE_Y - 1 - h, "g");
    } else flower(c, cx + dx, BASE_Y - 2 - h - r, r, leaf);
  }
}

export function treeGrid(id: TreeId, stage: GardenStage): Grid {
  const c = new Canvas();
  const cx = Math.floor(W / 2);
  const leaf = LEAVES[id];
  const rng = mulberry32(hash(`${id}:${stage}`));

  if (stage === 0) {
    soil(c, cx, 4);
    c.set(cx, BASE_Y - 2, "B");
    c.set(cx + 1, BASE_Y - 2, "b");
    return outline(c.toGrid());
  }
  if (stage === 1) {
    sprout(c, cx, leaf, id === "pine");
    return outline(c.toGrid());
  }
  if (id === "tropical_palm") {
    palm(c, cx, stage === 2 ? 6 : stage === 3 ? 11 : 17, stage === 2 ? 4 : stage === 3 ? 6 : 8, stage >= 3);
    return outline(c.toGrid());
  }
  if (id === "golden_flower") {
    goldenFlower(c, cx, stage, leaf);
    if (stage === 4) c.sprinkle(rng, 6, "G", ["g"]);
    return outline(c.toGrid());
  }

  const trunkH = stage === 2 ? 4 : stage === 3 ? 6 : 9;
  const trunkW = stage === 2 ? 1 : stage === 3 ? 2 : 3;
  soil(c, cx, stage === 2 ? 4 : stage === 3 ? 6 : 8);

  if (id === "pine") {
    const top = trunk(c, cx, trunkH, trunkW);
    const tiers = stage === 2 ? 2 : stage === 3 ? 3 : 4;
    const width = stage === 2 ? 6 : stage === 3 ? 10 : 14;
    const tierH = 3 + Math.floor(width / 4);
    pineCanopy(c, cx, top - tiers * (tierH - 1) + 2, tiers, width, leaf);
    if (stage >= 3) c.sprinkle(rng, stage === 4 ? 8 : 3, leaf.base, stage === 4 ? ["w", "b"] : ["b"]);
    return outline(c.toGrid());
  }

  const top = trunk(c, cx, trunkH, trunkW);
  const r = stage === 2 ? 3.2 : stage === 3 ? 5.5 : 8.2;
  roundCanopy(c, cx, top, r, leaf, stage === 4 ? 0.62 : stage === 3 ? 0.5 : 0);
  // Branches peeking out under the canopy at full size.
  if (stage === 4) {
    c.set(cx - 2, top + 1, "b");
    c.set(cx - 3, top, "b");
    c.set(cx + 2, top + 1, "B");
    c.set(cx + 3, top, "B");
  }
  const count = stage === 2 ? (id === "sakura" ? 2 : 0) : stage === 3 ? 7 : 16;
  if (count) c.sprinkle(rng, count, leaf.base + leaf.light + leaf.dark, leaf.accents, { y1: top + 1 });
  // Fallen leaves / petals at the foot of a full tree.
  if (stage === 4 && (id === "sakura" || id === "autumn_maple")) {
    for (const dx of [-7, -4, 5, 8]) c.set(cx + dx, BASE_Y - 2, leaf.accents[0]);
  }
  return outline(c.toGrid());
}

// ---------------------------------------------------------------------------
// Companions (original designs; fill-only grids, the ink outline is automatic)
// ---------------------------------------------------------------------------

type AnimalId = "mochi_cat" | "mimi_bunny" | "bobo_bear" | "pipi_duck";

const ADULT: Record<AnimalId, Grid> = {
  mochi_cat: [
    "..w.........w...",
    ".wpw.......wpw..",
    ".wppwwwwwwwppw..",
    "wwwwwwwwwwwwwww.",
    "wwwkwwwwwwwkwww.",
    "wwwkwwwwwwwkwww.",
    "wpwwwwwrwwwwwpw.",
    "wwwwwwkwkwwwwww.",
    ".wwwwwwwwwwwww..",
    "..wwwwwwwwwww...",
    ".wwwwwwwwwwwww.w",
    ".wwwwwwwwwwwwwww",
    ".wwwwwwwwwwwww.w",
    "..ww..www..ww...",
  ],
  mimi_bunny: [
    "...ll.....ll....",
    "..lpl....lpl....",
    "..lpl....lpl....",
    "..lpl....lpl....",
    "..lll....lll....",
    ".lllllllllllll..",
    "lllklllllllklll.",
    "lllklllllllklll.",
    "lplllllrlllllpl.",
    ".lllllkkkllllll.",
    "..lllllllllll...",
    ".llllllllllllcc.",
    ".llwllllllwllcc.",
    "..ll..lll..ll...",
  ],
  bobo_bear: [
    ".bb........bb...",
    "bBbbbbbbbbbbBb..",
    "bbbbbbbbbbbbbbb.",
    "bbbkbbbbbbbkbbb.",
    "bbbkbbbbbbbkbbb.",
    "bbbbbcccccbbbbb.",
    "bpbbccckcccbbpb.",
    ".bbbbcccccbbbb..",
    "..bbbbbbbbbbb...",
    ".bbbbbcccbbbbbb.",
    "bbbbbcccccbbbbb.",
    "bbbbbcccccbbbbb.",
    ".bbbbbcccbbbbb..",
    "..bbb.....bbb...",
  ],
  pipi_duck: [
    ".....yyyy.......",
    "....yyyyyy......",
    "....ykyyyy......",
    "..ooyyyyyy......",
    ".oooyyyyyy......",
    "....yyyyyy......",
    ".....yyyyy..yy..",
    "....yyyyyyyyyyy.",
    "...yyyyyyyyyyyy.",
    "...yyyyyuuuuyyy.",
    "...yyyyyyuuuyyy.",
    "....yyyyyyyyyy..",
    ".....yyyyyyyy...",
    "......o...o.....",
    ".....oo..oo.....",
  ],
};

const BABY: Record<AnimalId, Grid> = {
  mochi_cat: [".w......w.", "wpw....wpw", "wwwwwwwwww", "wwkwwwwkww", "wpwwrrwwpw", ".wwwwwwww.", ".wwwwwwww.", "..ww..ww.."],
  mimi_bunny: [".ll....ll.", ".lp....pl.", ".lp....pl.", "llllllllll", "llkllllkll", "lpllrrllpl", ".llllllll.", "..ll..ll.."],
  bobo_bear: ["bb......bb", "bBbbbbbbBb", "bbkbbbbkbb", "bbbcckccbb", ".bbccccbb.", ".bbbbbbbb.", "..bb..bb.."],
  pipi_duck: ["...yyy....", "..yyyyy...", "..ykyyy...", "ooyyyyy...", "..yyyyyyy.", "..yyyuuyy.", "...yyyyy..", "....o.o..."],
};

const EGG_SPOTS: Record<AnimalId, string> = { mochi_cat: "p", mimi_bunny: "l", bobo_bear: "b", pipi_duck: "y" };

function eggGrid(id: AnimalId): Grid {
  const rows = ["...eeee...", "..eeeeee..", ".eeeeeeee.", ".eeSeeeee.", "eeeeeeSee", "eeSeeeeeee", "eeeeeeeeee", "eeeeSeeeee", ".eeeeeeee.", "..eeeeee.."];
  const s = EGG_SPOTS[id];
  return rows.map((r) => r.replaceAll("S", s));
}

const NEST: Grid = ["..b.b..b.b..", ".bBbbBbbBbb.", "bdbBbdbBbdbb", ".bbBbbBbbBb."];

/** Special (stage 4) evolution: a rose scarf with a little gold bell, and a flower by one ear. */
const SPECIAL: Record<AnimalId, { scarfRow: number; bell: number; flower: [number, number] }> = {
  mochi_cat: { scarfRow: 8, bell: 7, flower: [12, 1] },
  mimi_bunny: { scarfRow: 10, bell: 7, flower: [11, 4] },
  bobo_bear: { scarfRow: 8, bell: 7, flower: [12, 1] },
  pipi_duck: { scarfRow: 6, bell: 7, flower: [8, 1] },
};

function special(id: AnimalId, grid: Grid): Grid {
  const { scarfRow, bell, flower } = SPECIAL[id];
  const rows = grid.map((r) => r.split(""));
  rows[scarfRow] = rows[scarfRow].map((ch) => (ch === "." ? ch : "r"));
  if (rows[scarfRow + 1]?.[bell] && rows[scarfRow + 1][bell] !== ".") rows[scarfRow + 1][bell] = "y";
  const [fx, fy] = flower;
  for (const [dx, dy, ch] of [[0, -1, "p"], [-1, 0, "p"], [1, 0, "p"], [0, 1, "p"], [0, 0, "y"]] as const)
    if (rows[fy + dy]?.[fx + dx] !== undefined) rows[fy + dy][fx + dx] = ch;
  return rows.map((r) => r.join(""));
}

export function animalGrid(id: AnimalId, stage: GardenStage): Grid {
  if (stage === 0) return outline(NEST);
  if (stage === 1) return outline(eggGrid(id));
  if (stage === 2) return outline(BABY[id]);
  if (stage === 3) return outline(ADULT[id]);
  return outline(special(id, ADULT[id]));
}

// ---------------------------------------------------------------------------
// Expansion companions & flowers (built from the original companion art)
// ---------------------------------------------------------------------------

const NEW_ANIMALS: Partial<Record<GardenCatalogId, PetId>> = {
  luna_unicorn: "unicorn",
  milo_dog: "dog",
  hatde_hamster: "hamster",
  bongbong_fish: "fish",
  chip_bird: "bird",
  tihon_mouse: "mouse",
  gomuc_beaver: "beaver",
  songnho_otter: "otter",
  xanh_dolphin: "dolphin",
  maytrang_whale: "whale",
  perry_platypus: "platypus",
  leo_sealion: "sea_lion",
};

const NEW_PLANTS: Partial<Record<GardenCatalogId, PlantId>> = {
  rose: "rose",
  sunflower: "sunflower",
  lily: "lily",
  cactus: "cactus",
  lotus: "lotus",
  bamboo: "bamboo",
};

/** Flower and sky-blue water fills are hidden while a plant is still leafy. */
const BLOOM = /[rRqxyhvwpY]/;

const pad = (grid: Grid, top: number, right: number, bottom: number, left: number): string[][] => {
  const w = Math.max(...grid.map((r) => r.length));
  const blank = () => Array(w + left + right).fill(".");
  return [
    ...Array.from({ length: top }, blank),
    ...grid.map((r) => [...Array(left).fill("."), ...r.padEnd(w, ".").split(""), ...Array(right).fill(".")]),
    ...Array.from({ length: bottom }, blank),
  ];
};

/** The colour a species is mostly made of (for its egg spots and petals). */
function mainColour(grid: Grid): string {
  const n = new Map<string, number>();
  for (const ch of grid.join("")) if (ch !== "." && ch !== "k" && ch !== "w") n.set(ch, (n.get(ch) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "p";
}

/** Baby form: the adult drawn at ~2/3 size, keeping the eyes (any ink in a block wins). */
export function shrink(grid: Grid, f = 0.66): Grid {
  const h = grid.length;
  const w = Math.max(...grid.map((r) => r.length));
  const H2 = Math.max(4, Math.round(h * f));
  const W2 = Math.max(4, Math.round(w * f));
  const out: string[] = [];
  for (let y = 0; y < H2; y++) {
    let row = "";
    for (let x = 0; x < W2; x++) {
      const y0 = Math.floor(y / f);
      const y1 = Math.max(y0 + 1, Math.floor((y + 1) / f));
      const x0 = Math.floor(x / f);
      const x1 = Math.max(x0 + 1, Math.floor((x + 1) / f));
      const counts = new Map<string, number>();
      let filled = 0;
      let cells = 0;
      let ink = false;
      for (let yy = y0; yy < Math.min(y1, h); yy++)
        for (let xx = x0; xx < Math.min(x1, w); xx++) {
          const ch = grid[yy]?.[xx] ?? ".";
          cells++;
          if (ch === ".") continue;
          filled++;
          if (ch === "k") ink = true;
          counts.set(ch, (counts.get(ch) ?? 0) + 1);
        }
      if (filled * 2 < cells) row += ".";
      else if (ink) row += "k";
      else row += [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
    }
    out.push(row);
  }
  return out;
}

/** A small four-point sparkle centred on (x, y). */
function sparkle(cells: string[][], x: number, y: number, ch = "Y") {
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] as const) if (cells[y + dy]?.[x + dx] === ".") cells[y + dy][x + dx] = dx || dy ? ch : "y";
}

/** "Tiến hóa rực rỡ": a flower crown on the head and sparkles all around. */
function radiant(grid: Grid, flowerCh = "q"): Grid {
  const cells = pad(grid, 4, 3, 1, 3);
  const top = cells.findIndex((r) => r.some((c) => c !== "."));
  const xs = cells[top].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0);
  const cx = xs[Math.floor(xs.length / 2)];
  // Crown: three tiny blossoms just above the head.
  for (const dx of [-3, 0, 3]) {
    const x = cx + dx;
    const y = top - 2;
    for (const [ox, oy, ch] of [[0, -1, flowerCh], [-1, 0, flowerCh], [1, 0, flowerCh], [0, 1, "g"], [0, 0, "y"]] as const)
      if (cells[y + oy]?.[x + ox] === ".") cells[y + oy][x + ox] = ch;
  }
  const w = cells[0].length;
  const h = cells.length;
  sparkle(cells, 1, 2);
  sparkle(cells, w - 2, 5);
  sparkle(cells, 1, h - 4);
  sparkle(cells, w - 2, h - 3);
  return cells.map((r) => r.join(""));
}

function newAnimalGrid(pet: PetId, stage: GardenStage): Grid {
  const adult = PET_FILLS[pet];
  if (stage === 0) return outline(NEST);
  if (stage === 1) {
    const spot = mainColour(adult);
    const rows = ["...eeee...", "..eeeeee..", ".eeeeeeee.", ".eeSeeeee.", "eeeeeeSeee", "eeSeeeeeee", "eeeeeeeeee", "eeeeSeeeee", ".eeeeeeee.", "..eeeeee.."];
    return outline(rows.map((r) => r.replaceAll("S", spot)));
  }
  if (stage === 2) return outline(shrink(adult));
  if (stage === 3) return outline(adult);
  return outline(radiant(adult, pet === "unicorn" ? "v" : "q"));
}

const SOIL = "dddddddddddd";

function newPlantGrid(plant: PlantId, stage: GardenStage): Grid {
  const full = PLANT_TOPS[plant];
  const w = Math.max(...full.map((r) => r.length));
  const soil = SOIL.slice(0, Math.max(6, w - 2)).padStart(Math.max(6, w - 2) + 1, ".").padEnd(w, ".");
  if (stage === 0) {
    const mid = Math.floor(w / 2);
    const seed = ".".repeat(mid - 1) + "Bb" + ".".repeat(w - mid - 1);
    return outline([seed, soil]);
  }
  if (stage === 1) return outline([...PLANT_TOPS.sprout.map((r) => r.padEnd(w, ".").slice(0, w)), soil]);
  // Stage 2 grows the stems and leaves first; flowers open at stage 3.
  const leafy = full.map((r) => r.split("").map((c) => (BLOOM.test(c) ? "g" : c)).join(""));
  if (stage === 2) return outline([...shrink(leafy, 0.8), soil.slice(0, Math.round(w * 0.8))]);
  if (stage === 3) return outline([...full, soil]);
  // Stage 4: in full bloom with petals on the ground and sparkles around.
  const petal = mainColour(full.map((r) => r.replace(/[gGHsBb]/g, ".")));
  const ground = soil.split("").map((c, x) => (c === "." && x % 3 === 0 ? petal : c)).join("");
  return outline(radiant([...full, ground], petal === "q" ? "p" : "q"));
}

/** Small flowers are drawn on a ~16 px canvas (trees use 34 px): show them twice as large. */
export const spriteScaleBoost = (id: GardenCatalogId) => (id in NEW_PLANTS ? 2 : 1);

const cache = new Map<string, Grid>();

export function gardenSprite(catalogId: GardenCatalogId, stage: GardenStage): Grid {
  const key = `${catalogId}:${stage}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const pet = NEW_ANIMALS[catalogId];
  const plant = NEW_PLANTS[catalogId];
  const g = pet
    ? newAnimalGrid(pet, stage)
    : plant
      ? newPlantGrid(plant, stage)
      : catalogId in ADULT
        ? animalGrid(catalogId as AnimalId, stage)
        : treeGrid(catalogId as TreeId, stage);
  cache.set(key, g);
  return g;
}

export const ANIMAL_RAW = { ADULT, BABY };
