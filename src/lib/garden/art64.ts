import type { GardenCatalogId, GardenStage } from "./catalog";

/**
 * Khu vườn Gaia sprites, all on ONE 64×64 grid (viewBox 0 0 64 64, crispEdges).
 *
 * One pixel artist's rules for every species and stage:
 *   - 1px ink (#37343A) outline around each shape, 1px interior details;
 *   - 3-tone shading per material (highlight top-left, midtone, shadow bottom-right);
 *   - a slender ground strip on rows 56–58 (grass top, two soil rows; water for pond / sea species),
 *     with the plant or animal standing on it — nothing floats;
 *   - stage 4 plants reach ~44–50px, stage 4 animals ~38–46px tall.
 *
 * Everything is drawn procedurally from small part recipes (ellipses, tapered strokes), so all
 * 28 species share the same pixel density. Characters map to GARDEN_PALETTE ("." = transparent).
 */

export const N = 64;
/** Rows 56–58: the ground strip. Feet and stems end on row 55. */
export const GROUND_TOP = 56;
const FOOT = GROUND_TOP - 1;

/** Three tones per material: [highlight, midtone, shadow]. */
type Tones = readonly [string, string, string];
const T = {
  white: ["w", "c", "j"],
  blush: ["w", "p", "P"],
  rose: ["q", "x", "R"],
  leaf: ["s", "g", "G"],
  pine: ["g", "G", "H"],
  amber: ["Y", "y", "u"],
  orange: ["y", "o", "O"],
  bark: ["m", "b", "B"],
  brown: ["m", "b", "B"],
  dark: ["b", "B", "h"],
  tan: ["c", "m", "b"],
  lav: ["l", "v", "L"],
  blue: ["i", "a", "A"],
  grey: ["f", "n", "N"],
  gold: ["Y", "y", "u"],
  cream: ["w", "c", "e"],
  terra: ["o", "t", "T"],
  soil: ["d", "d", "D"],
} as const satisfies Record<string, Tones>;

class Pix {
  c: string[][] = Array.from({ length: N }, () => Array(N).fill("."));
  set(x: number, y: number, ch: string) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && x < N && y >= 0 && y <= FOOT + 3) this.c[y][x] = ch;
  }
  get(x: number, y: number) {
    return x >= 0 && x < N && y >= 0 && y < N ? this.c[y][x] : ".";
  }
  /**
   * Shaded ellipse. `light` is where the shading is measured from (defaults to this ellipse), so
   * clustered blobs (a tree crown) share one light. `ink` first lays a 1px ink ring, so a part drawn
   * over another gets a clean separating line.
   */
  oval(cx: number, cy: number, rx: number, ry: number, t: Tones, o: { ink?: boolean; light?: [number, number, number, number] } = {}) {
    if (rx <= 0 || ry <= 0) return;
    if (o.ink) this.fill(cx, cy, rx + 1, ry + 1, () => "k");
    const [lx, ly, lrx, lry] = o.light ?? [cx, cy, rx, ry];
    this.fill(cx, cy, rx, ry, (x, y) => {
      const nx = (x - lx) / lrx;
      const ny = (y - ly) / lry;
      const d = nx * 0.55 + ny * 0.85;
      return d < -0.42 ? t[0] : d > 0.38 ? t[2] : t[1];
    });
  }
  private fill(cx: number, cy: number, rx: number, ry: number, ch: (x: number, y: number) => string) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x - cx) / (rx + 0.35);
        const dy = (y - cy) / (ry + 0.35);
        if (dx * dx + dy * dy <= 1) this.set(x, y, ch(x, y));
      }
  }
  /** Vertical stroke `w` wide, shaded left→right. */
  column(cx: number, y0: number, y1: number, w: number, t: Tones) {
    for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++)
      for (let i = 0; i < w; i++) this.set(cx - Math.floor(w / 2) + i, y, w === 1 ? t[1] : i === 0 ? t[0] : i === w - 1 ? t[2] : t[1]);
  }
  /** Straight stroke from a to b, `w` thick. */
  stroke(x0: number, y0: number, x1: number, y1: number, ch: string, w = 1) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5));
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = y0 + ((y1 - y0) * i) / n;
      for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) this.set(x + a - Math.floor(w / 2), y + b - Math.floor(w / 2), ch);
    }
  }
  /** Leaf: a pointed ellipse along a direction, midtone with a highlight edge and a shadow vein. */
  leaf(x: number, y: number, len: number, ang: number, t: Tones, wid = 0.32) {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const half = Math.max(1, len * wid);
    for (let i = 0; i <= len * 1.6; i++) {
      const s = i / (len * 1.6);
      const w = Math.sin(Math.PI * s) * half;
      for (let k = -Math.ceil(w); k <= Math.ceil(w); k++) {
        if (Math.abs(k) > w + 0.2) continue;
        const px = x + ca * s * len - sa * k;
        const py = y + sa * s * len + ca * k;
        this.set(px, py, k < -w * 0.35 ? t[0] : Math.abs(k) < 0.5 && s > 0.15 && s < 0.85 ? t[2] : t[1]);
      }
    }
  }
  /** 1px ink outline on every empty cell touching a filled one (4-neighbourhood). */
  outline() {
    const src = this.c.map((r) => [...r]);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        if (src[y][x] !== ".") continue;
        const near = [src[y - 1]?.[x], src[y + 1]?.[x], src[y][x - 1], src[y][x + 1]].some((ch) => ch && ch !== "." && ch !== "k");
        if (near) this.c[y][x] = "k";
      }
  }
  grid(): string[] {
    return this.c.map((r) => r.join(""));
  }
}

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) >>> 0;
  let t = seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hash = (s: string) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);

/** Ground strip, rows 56–58, `half` cells either side of x=32, with rounded ends. */
function ground(p: Pix, half: number, kind: "soil" | "grass" | "water" = "soil", cx = 32) {
  for (let x = -half; x <= half; x++) {
    const edge = Math.abs(x) === half;
    const top = kind === "water" ? (x % 3 === 0 ? "i" : "a") : x % 4 === 1 ? "s" : "g";
    if (!edge) p.set(cx + x, GROUND_TOP, top);
    p.set(cx + x, GROUND_TOP + 1, kind === "water" ? "a" : "d");
    if (!edge || half < 3) p.set(cx + x, GROUND_TOP + 2, kind === "water" ? "A" : "D");
  }
}

// ---------------------------------------------------------------------------------------------
// Plants
// ---------------------------------------------------------------------------------------------

type PlantKind =
  | "sakura"
  | "oak"
  | "pine"
  | "tropical_palm"
  | "golden_flower"
  | "autumn_maple"
  | "rose"
  | "sunflower"
  | "lily"
  | "cactus"
  | "lotus"
  | "bamboo"
  | "lantern_persimmon"
  | "moon_magnolia"
  | "matcha_terrace"
  | "starfruit_tree"
  | "hydrangea_bush"
  | "weeping_willow"
  | "pomegranate_tree"
  | "fern_hollow";

function seed(p: Pix, kind: PlantKind) {
  ground(p, 9, kind === "lotus" ? "water" : "soil");
  if (kind === "lotus") {
    p.oval(32, 54.5, 4, 1.2, T.leaf);
    return;
  }
  p.oval(32, 54.5, 5, 1.5, T.soil);
  p.oval(32, 53, 1.6, 1.2, T.bark);
}

function sprout(p: Pix, kind: PlantKind) {
  if (kind === "lotus") {
    ground(p, 11, "water");
    p.oval(31, 54.5, 6, 1.4, T.leaf);
    p.column(34, 50, 54, 1, T.leaf);
    p.oval(34, 49, 1.4, 1.8, T.blush);
    return;
  }
  ground(p, 10);
  if (kind === "cactus") {
    p.oval(32, 51, 3.2, 4, T.leaf);
    p.set(32, 47, "q");
    return;
  }
  if (kind === "bamboo") {
    p.column(32, 46, FOOT, 2, T.leaf);
    p.set(32, 50, "G");
    p.leaf(33, 47, 5, -0.5, T.leaf);
    return;
  }
  const tall = kind === "pine" ? 8 : 7;
  p.column(32, FOOT - tall, FOOT, 1, T.pine);
  p.leaf(32, FOOT - tall + 2, 5, Math.PI + 0.45, T.leaf);
  p.leaf(32, FOOT - tall, 6, -0.5, T.leaf);
}

function trunk(p: Pix, top: number, w: number, cx = 32) {
  p.column(cx, top, FOOT, w, T.bark);
  // Root flare and a couple of bark marks.
  p.set(cx - Math.floor(w / 2) - 1, FOOT, "b");
  p.set(cx - Math.floor(w / 2) + w, FOOT, "B");
  if (w >= 3) {
    p.set(cx, top + Math.floor((FOOT - top) / 2), "B");
    p.set(cx - 1, top + Math.floor((FOOT - top) / 3), "B");
  }
}

/** A crown of clustered blobs sharing one light. */
function crown(p: Pix, cx: number, cy: number, r: number, t: Tones, seedKey: string, lobes = 6) {
  const light: [number, number, number, number] = [cx, cy, r * 1.25, r];
  const R = rng(hash(seedKey));
  p.oval(cx, cy, r, r * 0.82, t, { light });
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2 + R() * 0.5;
    p.oval(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.55, r * (0.42 + R() * 0.12), r * (0.36 + R() * 0.1), t, { light });
  }
}

/** Accent dots (blossoms, fruit) placed only on filled crown cells. */
function dots(p: Pix, R: () => number, count: number, on: string, chars: string[], box: [number, number, number, number]) {
  let placed = 0;
  for (let tries = 0; placed < count && tries < count * 60; tries++) {
    const x = Math.round(box[0] + R() * (box[2] - box[0]));
    const y = Math.round(box[1] + R() * (box[3] - box[1]));
    if (!on.includes(p.get(x, y))) continue;
    p.set(x, y, chars[Math.floor(R() * chars.length)]);
    placed++;
  }
}

function roundTree(p: Pix, kind: "sakura" | "oak" | "autumn_maple", stage: 2 | 3 | 4) {
  const t = kind === "sakura" ? T.blush : kind === "oak" ? T.leaf : T.orange;
  const r = [0, 0, 7, 11, 15][stage];
  const trunkTop = FOOT - [0, 0, 7, 11, 14][stage];
  ground(p, [0, 0, 10, 14, 18][stage]);
  trunk(p, trunkTop - 2, [0, 0, 2, 3, 4][stage]);
  if (stage === 4) {
    p.stroke(31, trunkTop + 2, 25, trunkTop - 3, "b", 2);
    p.stroke(33, trunkTop + 1, 39, trunkTop - 4, "B", 2);
  }
  const cy = trunkTop - r * 0.55;
  crown(p, 32, cy, r, t, `${kind}${stage}`, stage === 2 ? 4 : 7);
  const R = rng(hash(`${kind}:dots:${stage}`));
  const box: [number, number, number, number] = [32 - r * 1.4, cy - r, 32 + r * 1.4, cy + r * 0.7];
  if (kind === "sakura") dots(p, R, [0, 0, 3, 9, 18][stage], t.join(""), ["w", "r", "q"], box);
  if (kind === "oak" && stage >= 3) dots(p, R, stage === 4 ? 10 : 4, t.join(""), ["b", "s"], box);
  if (kind === "autumn_maple") dots(p, R, [0, 0, 2, 8, 16][stage], t.join(""), ["Y", "O", "r"], box);
  // Fallen petals / leaves resting on the grass (touching the ground strip).
  if (stage === 4 && kind !== "oak") for (const dx of [-12, -8, 9, 13]) p.set(32 + dx, GROUND_TOP - 1, kind === "sakura" ? "q" : "O");
}

function pineTree(p: Pix, stage: 2 | 3 | 4) {
  const tiers = [0, 0, 2, 3, 4][stage];
  const width = [0, 0, 7, 10, 13][stage];
  const tierH = [0, 0, 7, 8, 9][stage];
  ground(p, [0, 0, 9, 12, 15][stage]);
  const trunkH = [0, 0, 4, 5, 6][stage];
  trunk(p, FOOT - trunkH, stage === 2 ? 2 : 3);
  let bottom = FOOT - trunkH + 1;
  for (let i = 0; i < tiers; i++) {
    const half = width - i * (width / (tiers + 1.2));
    const top = bottom - tierH;
    for (let y = top; y <= bottom; y++) {
      const k = (y - top) / tierH;
      const w = Math.max(1, half * (0.25 + 0.75 * k));
      for (let x = -Math.round(w); x <= Math.round(w); x++) {
        const s = x / w;
        p.set(32 + x, y, s < -0.45 ? T.pine[0] : s > 0.35 || k > 0.85 ? T.pine[2] : T.pine[1]);
      }
    }
    bottom = top + Math.round(tierH * 0.45);
  }
  p.set(32, bottom - Math.round(tierH * 0.45) - 1, T.pine[1]);
  if (stage === 4) dots(p, rng(hash("pine")), 6, "gGH", ["b", "w"], [20, 10, 44, 48]);
}

function palmTree(p: Pix, stage: 2 | 3 | 4) {
  const h = [0, 0, 16, 26, 36][stage];
  ground(p, [0, 0, 9, 12, 15][stage]);
  let tx = 32;
  const top = FOOT - h;
  for (let y = FOOT; y >= top; y--) {
    const k = (FOOT - y) / h;
    tx = 32 + Math.round(Math.sin(k * 1.5) * (stage === 4 ? 5 : 3));
    const ring = (FOOT - y) % 3 === 0;
    p.set(tx - 1, y, ring ? "b" : "m");
    p.set(tx, y, "b");
    p.set(tx + 1, y, ring ? "h" : "B");
  }
  const len = [0, 0, 8, 12, 16][stage];
  const fronds = stage === 2 ? [-0.3, Math.PI + 0.3, -1.2, Math.PI + 1.2] : [-0.25, Math.PI + 0.25, -0.9, Math.PI + 0.9, -1.45, Math.PI + 1.45, 0.45, Math.PI - 0.45];
  for (const a of fronds) {
    // Fronds droop: draw as a chain of leaves bending down.
    const steps = 3;
    let x = tx;
    let y = top;
    let ang = a;
    for (let i = 0; i < steps; i++) {
      p.leaf(x, y, len / steps + 1, ang, T.leaf, 0.42);
      x += Math.cos(ang) * (len / steps);
      y += Math.sin(ang) * (len / steps);
      ang += Math.cos(a) > 0 ? 0.32 : -0.32;
    }
  }
  if (stage >= 3) {
    p.oval(tx - 2, top + 2, 1.6, 1.6, T.dark, { ink: true });
    p.oval(tx + 2, top + 2, 1.6, 1.6, T.dark, { ink: true });
    if (stage === 4) p.oval(tx, top + 4, 1.6, 1.6, T.dark, { ink: true });
  }
}

/** A daisy-like head: petals around a centre. */
function blossom(p: Pix, x: number, y: number, r: number, petals: Tones, centre: Tones, n = 8) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    p.oval(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, Math.max(1, r * 0.42), Math.max(1, r * 0.42), petals, { light: [x, y, r, r] });
  }
  p.oval(x, y, Math.max(1, r * 0.42), Math.max(1, r * 0.42), centre);
}

function stem(p: Pix, x0: number, y1: number, bend = 0) {
  for (let y = FOOT; y >= y1; y--) {
    const k = (FOOT - y) / Math.max(1, FOOT - y1);
    p.set(x0 + Math.round(bend * k * k), y, k > 0.5 ? "g" : "G");
  }
  return x0 + Math.round(bend);
}

function goldenFlower(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 10, 13, 16][stage]);
  const heads: Array<[number, number, number, number]> =
    stage === 2 ? [[32, 16, 0, 0]] : stage === 3 ? [[32, 24, 0, 3.2], [27, 16, -2, 2.6]] : [[32, 34, 0, 4.2], [25, 24, -3, 3.4], [39, 27, 3, 3.6]];
  for (const [x, h, bend, r] of heads) {
    const tx = stem(p, x, FOOT - h, bend);
    p.leaf(x, FOOT - h * 0.35, 6, Math.PI + 0.5, T.leaf);
    p.leaf(x, FOOT - h * 0.55, 6, -0.5, T.leaf);
    if (stage === 2) p.oval(tx, FOOT - h - 1, 1.6, 2, T.leaf);
    else blossom(p, tx, FOOT - h - r, r, T.amber, T.orange);
  }
}

function roseBush(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 10, 13, 16][stage]);
  const h = [0, 0, 14, 22, 30][stage];
  const w = [0, 0, 6, 9, 12][stage];
  // Leafy bush made of leaves on short stems.
  const R = rng(hash(`rose${stage}`));
  for (let i = 0; i < [0, 0, 5, 8, 12][stage]; i++) {
    const x = 32 + (R() * 2 - 1) * w;
    const y = FOOT - 2 - R() * h * 0.75;
    p.stroke(32, FOOT, x, y, "G");
    p.leaf(x, y, 4 + R() * 2, R() * Math.PI * 2, T.leaf, 0.45);
  }
  if (stage === 2) return;
  const blooms: Array<[number, number, number]> =
    stage === 3 ? [[32, FOOT - h, 3], [26, FOOT - h + 7, 2.5]] : [[32, FOOT - h, 3.6], [24, FOOT - h + 8, 3], [40, FOOT - h + 6, 3.2], [33, FOOT - h + 13, 2.6]];
  for (const [x, y, r] of blooms) {
    p.stroke(32, FOOT, x, y + r, "G");
    p.oval(x, y, r, r * 0.9, T.rose, { ink: true });
    // Spiral of shadow lines suggests the folded petals.
    p.set(x, y, "R");
    p.set(x + 1, y, "x");
    p.set(x - 1, y - 1, "R");
    p.set(x + 1, y + 1, "R");
  }
}

function sunflower(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 9, 11, 13][stage]);
  const h = [0, 0, 18, 30, 40][stage];
  const tx = stem(p, 32, FOOT - h, 0);
  p.column(32, FOOT - h, FOOT, 2, T.leaf);
  for (const [k, side] of [[0.3, -1], [0.5, 1], [0.7, -1]] as const) if (k * h > 6) p.leaf(32, FOOT - k * h, 5 + h / 8, side < 0 ? Math.PI + 0.35 : -0.35, T.leaf, 0.4);
  if (stage === 2) {
    p.oval(tx, FOOT - h - 2, 2.4, 2.4, T.leaf, { ink: true });
    return;
  }
  const r = stage === 3 ? 6 : 8;
  blossom(p, tx, FOOT - h - r + 2, r, T.amber, T.dark, 12);
  // Seed texture.
  for (let dx = -1; dx <= 1; dx += 2) p.set(tx + dx, FOOT - h - r + 2, "u");
}

function lily(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 9, 12, 14][stage]);
  const h = [0, 0, 16, 26, 34][stage];
  for (const [x, side] of [[29, -1], [35, 1], [32, -1]] as const) p.leaf(x, FOOT, h * 0.7, -Math.PI / 2 + side * 0.32, T.leaf, 0.14);
  p.column(32, FOOT - h, FOOT, 1, T.pine);
  if (stage === 2) {
    p.oval(32, FOOT - h - 2, 1.5, 2.5, T.leaf, { ink: true });
    return;
  }
  const flowers: Array<[number, number, number]> = stage === 3 ? [[32, FOOT - h, -1]] : [[32, FOOT - h, -1], [27, FOOT - h + 8, 1], [37, FOOT - h + 5, -1]];
  for (const [x, y] of flowers) {
    p.stroke(32, FOOT - h * 0.5, x, y, "G");
    // Trumpet: three white petals flaring up and out, pale-yellow throat.
    p.leaf(x, y, 6, -Math.PI / 2 - 0.7, T.white, 0.42);
    p.leaf(x, y, 6, -Math.PI / 2 + 0.7, T.white, 0.42);
    p.leaf(x, y, 6.5, -Math.PI / 2, T.white, 0.42);
    p.set(x, y - 2, "Y");
    p.set(x, y - 3, "y");
  }
}

function cactus(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 9, 11, 13][stage], "soil");
  const h = [0, 0, 14, 24, 32][stage];
  const w = stage === 2 ? 3.5 : 4.5;
  // Column with rib shading.
  for (let y = FOOT - h; y <= FOOT; y++) {
    const top = y < FOOT - h + w ? Math.sqrt(Math.max(0, w * w - (FOOT - h + w - y) ** 2)) : w;
    for (let x = -Math.round(top); x <= Math.round(top); x++) p.set(32 + x, y, x <= -w * 0.5 ? "s" : x >= w * 0.5 ? "G" : x % 2 === 0 ? "g" : "s");
  }
  if (stage >= 3) {
    // Arms: elbow out then up.
    const arm = (side: number, y: number, up: number) => {
      p.stroke(32 + side * w, y, 32 + side * (w + 5), y, "g", 3);
      p.column(32 + side * (w + 5), y - up, y, 3, T.leaf);
      p.oval(32 + side * (w + 5), y - up, 1.5, 1.2, T.leaf);
    };
    arm(-1, FOOT - h * 0.45, 7);
    if (stage === 4) arm(1, FOOT - h * 0.6, 8);
  }
  // Spines.
  for (let y = FOOT - h + 4; y < FOOT - 1; y += 4) {
    p.set(32 - Math.round(w), y, "w");
    p.set(32 + Math.round(w), y + 2, "w");
  }
  if (stage === 4) {
    p.oval(30, FOOT - h - 1, 2, 1.6, T.blush, { ink: true });
    p.oval(34, FOOT - h, 1.8, 1.4, T.rose, { ink: true });
  }
}

function lotus(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 13, 16, 19][stage], "water");
  const pads: Array<[number, number]> = stage === 2 ? [[29, 7]] : stage === 3 ? [[27, 8], [40, 5]] : [[25, 8], [40, 7], [33, 5]];
  for (const [x, r] of pads) {
    p.oval(x, 54.5, r, 1.6, T.leaf, { ink: true });
    p.set(x + Math.round(r / 2), 54, "k");
  }
  const h = [0, 0, 8, 14, 20][stage];
  p.column(33, FOOT - h, FOOT - 1, 1, T.pine);
  if (stage === 2) {
    p.oval(33, FOOT - h - 2, 2, 3, T.blush, { ink: true });
    return;
  }
  const r = stage === 3 ? 5 : 7;
  const cy = FOOT - h - r * 0.4;
  // Layered petals, back row then front row.
  for (const a of [-1.15, -0.55, 0, 0.55, 1.15]) p.leaf(33, cy + r * 0.4, r * 1.15, -Math.PI / 2 + a, T.blush, 0.4);
  for (const a of [-0.8, 0.8]) p.leaf(33, cy + r * 0.5, r * 0.9, -Math.PI / 2 + a * 1.4, T.rose, 0.4);
  p.oval(33, cy + r * 0.35, 1.6, 1, T.amber);
}

function bamboo(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 9, 12, 15][stage]);
  const stalks: Array<[number, number]> = stage === 2 ? [[32, 20]] : stage === 3 ? [[30, 30], [36, 22]] : [[28, 40], [34, 34], [40, 26]];
  for (const [x, h] of stalks) {
    p.column(x, FOOT - h, FOOT, 3, T.leaf);
    for (let y = FOOT - 6; y > FOOT - h; y -= 7) {
      p.set(x - 1, y, "G");
      p.set(x, y, "G");
      p.set(x + 1, y, "H");
      p.leaf(x + 1, y, 6, -0.35 - (y % 2) * 0.3, T.leaf, 0.3);
      p.leaf(x - 1, y - 2, 5, Math.PI + 0.4, T.leaf, 0.3);
    }
    p.leaf(x, FOOT - h, 5, -Math.PI / 2 - 0.3, T.leaf, 0.3);
  }
}


// ----- Expansion plants (8): same grid, outline, 3-tone shading and ground strip as above -----

/** Five-point star fruit, 5×5. */
function star(p: Pix, x: number, y: number, t: Tones) {
  x = Math.round(x);
  y = Math.round(y);
  for (const [dx, dy, k] of [[0, -2, 0], [0, -1, 0], [-2, 0, 0], [-1, 0, 0], [0, 0, 1], [1, 0, 1], [2, 0, 2], [0, 1, 1], [-1, 2, 1], [1, 2, 2], [-1, 1, 1], [1, 1, 2]] as const) p.set(x + dx, y + dy, t[k]);
}

/** A hanging paper lantern on a 2px cord (attached to the crown). */
function lantern(p: Pix, x: number, y: number) {
  p.set(x, y, "B");
  p.set(x, y + 1, "B");
  p.oval(x, y + 3.5, 1.6, 2, ["t", "x", "R"], { ink: true });
  p.set(x, y + 3, "Y");
  p.set(x, y + 6, "u");
}

function persimmonTree(p: Pix, stage: 2 | 3 | 4) {
  const r = [0, 0, 7, 11, 15][stage];
  const trunkTop = FOOT - [0, 0, 7, 11, 14][stage];
  ground(p, [0, 0, 10, 14, 18][stage]);
  trunk(p, trunkTop - 2, [0, 0, 2, 3, 4][stage]);
  if (stage === 4) {
    p.stroke(31, trunkTop + 2, 24, trunkTop - 2, "b", 2);
    p.stroke(33, trunkTop + 1, 40, trunkTop - 3, "B", 2);
  }
  const cy = trunkTop - r * 0.55;
  // Autumn canopy: leaf green with amber turning at the top.
  crown(p, 32, cy, r, T.leaf, `persimmon${stage}`, stage === 2 ? 4 : 7);
  const R = rng(hash(`persimmon:${stage}`));
  const box: [number, number, number, number] = [32 - r * 1.4, cy - r, 32 + r * 1.4, cy + r * 0.7];
  dots(p, R, [0, 0, 3, 10, 18][stage], "sgG", ["y", "Y"], box);
  // Fruit: 2×2 orange-coral rounds with a dark calyx pixel.
  const fruit = [0, 0, 3, 7, 12][stage];
  for (let i = 0, tries = 0; i < fruit && tries < 400; tries++) {
    const x = Math.round(box[0] + R() * (box[2] - box[0]));
    const y = Math.round(cy - r * 0.2 + R() * r * 0.8);
    if (!"sgGyY".includes(p.get(x, y)) || !"sgGyY".includes(p.get(x + 1, y + 1))) continue;
    p.set(x, y, "o");
    p.set(x + 1, y, "O");
    p.set(x, y + 1, "O");
    p.set(x + 1, y + 1, "t");
    p.set(x, y - 1, "H");
    i++;
  }
  if (stage === 4) for (const dx of [-11, 10]) lantern(p, 32 + dx, Math.round(cy + r * 0.55));
}

function magnolia(p: Pix, stage: 2 | 3 | 4) {
  const r = [0, 0, 6, 10, 13][stage];
  const trunkTop = FOOT - [0, 0, 8, 12, 16][stage];
  ground(p, [0, 0, 10, 13, 17][stage]);
  trunk(p, trunkTop - 2, [0, 0, 2, 3, 3][stage]);
  p.stroke(32, trunkTop + 2, 26, trunkTop - 3, "B", stage === 4 ? 2 : 1);
  p.stroke(32, trunkTop + 1, 38, trunkTop - 4, "b", stage === 4 ? 2 : 1);
  const cy = trunkTop - r * 0.5;
  // Silver-tinted night foliage.
  crown(p, 32, cy, r, ["s", "n", "N"], `magnolia${stage}`, stage === 2 ? 3 : 6);
  const R = rng(hash(`magnolia:${stage}`));
  const cups = stage === 2 ? 2 : stage === 3 ? 5 : 8;
  for (let i = 0; i < cups; i++) {
    const a = (i / cups) * Math.PI * 2 + R() * 0.4;
    const x = 32 + Math.cos(a) * r * 0.85;
    const y = cy + Math.sin(a) * r * 0.55 - 1;
    // Chalice: two upright ivory petals and a blush base.
    p.leaf(x, y + 2, 4, -Math.PI / 2 - 0.35, ["w", "c", "p"], 0.45);
    p.leaf(x, y + 2, 4, -Math.PI / 2 + 0.35, ["w", "c", "P"], 0.45);
    p.set(x, y + 2, "P");
  }
  // Moonlit petals resting on the grass.
  if (stage === 4) for (const dx of [-13, -9, 8, 12]) p.set(32 + dx, GROUND_TOP - 1, dx < 0 ? "c" : "p");
}

function matchaTerrace(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 11, 14, 18][stage]);
  const tiers = [0, 0, 1, 2, 3][stage];
  const R = rng(hash(`matcha${stage}`));
  for (let i = 0; i < tiers; i++) {
    const w = [12, 9, 6][i] + (stage === 4 ? 4 : stage === 3 ? 2 : 0);
    const y = FOOT - 4 - i * 8;
    // Sculpted shrub row: a flat-bottomed dome with clipped rows of leaf texture.
    p.oval(32, y, w, 4.2, T.leaf, { ink: true });
    for (let x = 32 - w + 2; x <= 32 + w - 2; x += 3) p.set(x, y + 1, "G");
    for (let x = 32 - w + 3; x <= 32 + w - 3; x += 4) p.set(x, y - 2, "s");
  }
  if (stage === 2) {
    p.oval(32, FOOT - 9, 4, 3, T.leaf, { ink: true });
  }
  // Morning dew and tiny white tea flowers.
  dots(p, R, [0, 0, 2, 5, 9][stage], "sgG", ["w", "i"], [14, 20, 50, FOOT]);
  if (stage >= 3) dots(p, R, stage === 4 ? 6 : 3, "sgG", ["c"], [14, 20, 50, FOOT]);
  if (stage === 4) {
    // A white tea flower opening on the top tier.
    p.oval(32, FOOT - 25, 2, 1.6, ["w", "c", "Y"], { ink: true });
    p.set(32, FOOT - 25, "y");
  }
}

function starfruitTree(p: Pix, stage: 2 | 3 | 4) {
  const h = [0, 0, 10, 15, 19][stage];
  ground(p, [0, 0, 10, 13, 17][stage]);
  // Twisted driftwood trunk: a wavy 3px column.
  for (let y = FOOT; y >= FOOT - h; y--) {
    const k = (FOOT - y) / h;
    const x = 32 + Math.round(Math.sin(k * 5) * (stage === 4 ? 2 : 1));
    p.set(x - 1, y, "c");
    p.set(x, y, "m");
    p.set(x + 1, y, "b");
  }
  const r = [0, 0, 7, 10, 14][stage];
  const cy = FOOT - h - r * 0.45;
  crown(p, 32, cy, r, T.leaf, `starfruit${stage}`, stage === 2 ? 4 : 6);
  const fruits: Array<[number, number]> = stage === 2 ? [[28, cy + 3]] : stage === 3 ? [[26, cy + 4], [37, cy + 2], [31, cy + r * 0.7]] : [[24, cy + 4], [39, cy + 3], [31, cy + r * 0.7], [35, cy - 4], [27, cy - 3]];
  for (const [x, y] of fruits) star(p, x, y, T.gold);
  if (stage === 4) for (const [x, y] of fruits.slice(0, 3)) p.set(Math.round(x) + 2, Math.round(y) - 2, "w");
}

function hydrangea(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 10, 13, 17][stage]);
  const w = [0, 0, 7, 10, 14][stage];
  const h = [0, 0, 10, 16, 22][stage];
  const R = rng(hash(`hydrangea${stage}`));
  // Broad veined leaves around the base.
  for (let i = 0; i < [0, 0, 4, 7, 10][stage]; i++) {
    const side = i % 2 ? 1 : -1;
    p.leaf(32 + side * R() * 2, FOOT - R() * 2, 6 + R() * w * 0.6, side > 0 ? -0.3 - R() * 0.7 : Math.PI + 0.3 + R() * 0.7, T.leaf, 0.5);
  }
  if (stage === 2) {
    p.oval(32, FOOT - h, 3, 2.5, T.lav, { ink: true });
    return;
  }
  const heads: Array<[number, number, number, Tones]> =
    stage === 3
      ? [[28, FOOT - h + 3, 4.2, T.lav], [37, FOOT - h + 5, 3.8, ["i", "a", "A"]]]
      : [[25, FOOT - h + 7, 4.6, T.lav], [32, FOOT - h + 1, 5, ["i", "a", "A"]], [40, FOOT - h + 6, 4.4, T.blush], [33, FOOT - h + 10, 3.6, T.lav]];
  for (const [x, y, r, t] of heads) {
    // Each flower head sits on its own stem from the ground.
    p.stroke(32 + (x - 32) * 0.3, FOOT, x, y + r * 0.6, "G");
    p.leaf(32 + (x - 32) * 0.5, y + r + 2, 5, x < 32 ? Math.PI + 0.3 : -0.3, T.leaf, 0.5);
    p.oval(x, y, r, r * 0.9, t, { ink: true });
    // Four-petal florets texture.
    for (let dy = -Math.floor(r) + 1; dy < r; dy += 2) for (let dx = -Math.floor(r) + 1 + (dy & 1); dx < r; dx += 3) if (p.get(x + dx, y + dy) === t[1]) p.set(x + dx, y + dy, t[0]);
  }
}

function weepingWillow(p: Pix, stage: 2 | 3 | 4) {
  const trunkH = [0, 0, 10, 15, 20][stage];
  ground(p, [0, 0, 10, 14, 18][stage]);
  trunk(p, FOOT - trunkH, stage === 2 ? 2 : 3);
  const r = [0, 0, 6, 9, 12][stage];
  const top = FOOT - trunkH - 2;
  crown(p, 32, top, r, T.leaf, `willow${stage}`, 4);
  // Cascading mint fronds hang from the crown edge towards the ground.
  const R = rng(hash(`willow:${stage}`));
  for (let x = 32 - r - 2; x <= 32 + r + 2; x += 3) {
    const start = top + Math.round(Math.sqrt(Math.max(0, 1 - ((x - 32) / (r + 2)) ** 2)) * r * 0.5);
    const len = Math.round(trunkH * (0.55 + R() * 0.35));
    const sway = x < 32 ? -1 : 1;
    for (let i = 0; i < len; i++) {
      const fx = x + Math.round(Math.sin(i / 5) * 0.8 * sway);
      p.set(fx, start + i, i % 3 === 0 ? "s" : i % 3 === 1 ? "g" : "G");
    }
    if (stage === 4 && R() < 0.35) p.set(x + sway, start + len - 2, "Y");
  }
}

function pomegranate(p: Pix, stage: 2 | 3 | 4) {
  const r = [0, 0, 7, 10, 14][stage];
  const trunkTop = FOOT - [0, 0, 7, 10, 13][stage];
  ground(p, [0, 0, 10, 13, 17][stage]);
  trunk(p, trunkTop - 2, [0, 0, 2, 3, 3][stage]);
  const cy = trunkTop - r * 0.55;
  // Glossy dark-emerald foliage.
  crown(p, 32, cy, r, T.pine, `pomegranate${stage}`, stage === 2 ? 4 : 7);
  const R = rng(hash(`pomegranate:${stage}`));
  dots(p, R, [0, 0, 3, 6, 10][stage], "gGH", ["s"], [32 - r * 1.3, cy - r, 32 + r * 1.3, cy + r * 0.6]);
  const fruits: Array<[number, number]> = stage === 2 ? [[29, cy + 2]] : stage === 3 ? [[26, cy + 3], [37, cy + 1], [31, cy + r * 0.6]] : [[23, cy + 3], [40, cy + 2], [31, cy + r * 0.65], [35, cy - 5], [27, cy - 4]];
  for (const [x, y] of fruits) {
    p.oval(x, y, 2.4, 2.2, ["x", "R", "R"], { ink: true });
    p.set(Math.round(x) - 1, Math.round(y) - 1, "q");
    p.set(Math.round(x), Math.round(y - 3), "y");
  }
}

function fernHollow(p: Pix, stage: 2 | 3 | 4) {
  ground(p, [0, 0, 11, 14, 18][stage]);
  // Mossy stump.
  const sw = [0, 0, 5, 7, 10][stage];
  const sh = [0, 0, 7, 12, 19][stage];
  for (let y = FOOT - sh; y <= FOOT; y++) for (let x = -sw; x <= sw; x++) p.set(32 + x, y, x <= -sw + 1 ? "m" : x >= sw - 1 ? "B" : x % 3 === 0 ? "B" : "b");
  p.oval(32, FOOT - sh, sw, 1.6, ["c", "m", "b"], { ink: true });
  p.set(32, FOOT - sh, "B");
  p.set(31, FOOT - sh, "b");
  for (let x = -sw; x <= sw; x += 2) p.set(32 + x, FOOT - sh + 1, "g");
  // Unfurling fiddlehead ferns on both sides.
  const ferns = stage === 2 ? [[-1, 8]] : stage === 3 ? [[-1, 13], [1, 12]] : [[-1, 19], [1, 18], [-1, 13], [1, 12]];
  for (const [side, len] of ferns) {
    const x0 = 32 + side * (sw + 2);
    p.leaf(x0, FOOT, len, -Math.PI / 2 + side * 0.45, T.leaf, 0.3);
    const tipX = x0 + Math.cos(-Math.PI / 2 + side * 0.45) * len;
    const tipY = FOOT + Math.sin(-Math.PI / 2 + side * 0.45) * len;
    p.set(tipX + side, tipY, "G");
    p.set(tipX + side, tipY + 1, "G");
    p.set(tipX, tipY + 1, "s");
  }
  // Pastel toadstools.
  const caps: Array<[number, number, Tones]> =
    stage === 2 ? [[40, 3, T.blush]] : stage === 3 ? [[42, 5, T.blush], [21, 4, T.lav]] : [[46, 7, T.blush], [18, 6, T.lav], [40, 4, ["i", "W", "a"]], [25, 3, ["w", "Y", "y"]]];
  for (const [x, h, t] of caps) {
    p.column(x, FOOT - h, FOOT, 1, T.white);
    p.oval(x, FOOT - h - 1, Math.max(2, h * 0.7), 1.6, t, { ink: true });
    p.set(x - 1, FOOT - h - 2, "w");
  }
  if (stage === 4) {
    // A glowing toadstool growing out of the stump's top.
    const top = FOOT - sh + 1;
    p.column(35, top - 4, top, 1, T.white);
    p.oval(35, top - 5, 2.5, 1.5, ["w", "W", "a"], { ink: true });
    p.set(34, top - 6, "w");
  }
}

function plant(kind: PlantKind, stage: GardenStage): Pix {
  const p = new Pix();
  if (stage === 0) seed(p, kind);
  else if (stage === 1) sprout(p, kind);
  else {
    const s = stage as 2 | 3 | 4;
    if (kind === "sakura" || kind === "oak" || kind === "autumn_maple") roundTree(p, kind, s);
    else if (kind === "pine") pineTree(p, s);
    else if (kind === "tropical_palm") palmTree(p, s);
    else if (kind === "golden_flower") goldenFlower(p, s);
    else if (kind === "rose") roseBush(p, s);
    else if (kind === "sunflower") sunflower(p, s);
    else if (kind === "lily") lily(p, s);
    else if (kind === "cactus") cactus(p, s);
    else if (kind === "lotus") lotus(p, s);
    else if (kind === "lantern_persimmon") persimmonTree(p, s);
    else if (kind === "moon_magnolia") magnolia(p, s);
    else if (kind === "matcha_terrace") matchaTerrace(p, s);
    else if (kind === "starfruit_tree") starfruitTree(p, s);
    else if (kind === "hydrangea_bush") hydrangea(p, s);
    else if (kind === "weeping_willow") weepingWillow(p, s);
    else if (kind === "pomegranate_tree") pomegranate(p, s);
    else if (kind === "fern_hollow") fernHollow(p, s);
    else bamboo(p, s);
  }
  return p;
}

// ---------------------------------------------------------------------------------------------
// Animals
// ---------------------------------------------------------------------------------------------

type AnimalKind =
  | "mochi_cat"
  | "mimi_bunny"
  | "bobo_bear"
  | "pipi_duck"
  | "luna_unicorn"
  | "milo_dog"
  | "hatde_hamster"
  | "bongbong_fish"
  | "chip_bird"
  | "tihon_mouse"
  | "gomuc_beaver"
  | "songnho_otter"
  | "xanh_dolphin"
  | "maytrang_whale"
  | "perry_platypus"
  | "leo_sealion"
  | "kitsune_fox"
  | "porcelain_crane"
  | "teacup_tortoise"
  | "starlight_tanuki";

interface Critter {
  fur: Tones;
  belly?: Tones;
  ears: "cat" | "bunny" | "round" | "floppy" | "mouse" | "none" | "horse";
  inner?: string;
  muzzle?: Tones;
  nose?: string;
  tail?: "curl" | "puff" | "stub" | "flat" | "long" | "fan" | "none";
  beak?: Tones;
  feet?: Tones;
  wings?: boolean;
  horn?: boolean;
  mane?: Tones;
  teeth?: boolean;
  flippers?: boolean;
  cheeks?: boolean;
  /** Body / head proportions. */
  body?: [number, number];
  head?: [number, number];
  water?: boolean;
}

const CRITTERS: Partial<Record<AnimalKind, Critter>> = {
  mochi_cat: { fur: T.white, belly: T.white, ears: "cat", inner: "p", nose: "x", tail: "curl", cheeks: true },
  mimi_bunny: { fur: T.lav, belly: T.cream, ears: "bunny", inner: "p", nose: "x", tail: "puff", cheeks: true },
  bobo_bear: { fur: T.brown, belly: T.tan, ears: "round", inner: "m", muzzle: T.tan, nose: "h", tail: "stub" },
  pipi_duck: { fur: T.amber, ears: "none", beak: T.orange, feet: T.orange, wings: true, tail: "fan", body: [12, 10.5], head: [9.5, 8.5] },
  luna_unicorn: { fur: T.white, belly: T.white, ears: "horse", inner: "p", horn: true, mane: T.lav, tail: "long", nose: "p", head: [9, 8.5] },
  milo_dog: { fur: T.tan, belly: T.cream, ears: "floppy", muzzle: T.cream, nose: "h", tail: "curl" },
  hatde_hamster: { fur: T.orange, belly: T.cream, ears: "round", inner: "p", nose: "x", cheeks: true, tail: "none", body: [12, 10], head: [10, 8] },
  chip_bird: { fur: T.brown, belly: T.cream, ears: "none", beak: T.amber, feet: T.orange, wings: true, tail: "fan", body: [11.5, 10.5], head: [9.5, 8.5] },
  tihon_mouse: { fur: T.grey, belly: T.white, ears: "mouse", inner: "p", nose: "x", tail: "long", cheeks: true, body: [9, 8], head: [9, 7.5] },
  gomuc_beaver: { fur: T.brown, belly: T.tan, ears: "round", inner: "B", muzzle: T.tan, nose: "h", teeth: true, tail: "flat" },
  songnho_otter: { fur: T.dark, belly: T.tan, ears: "round", inner: "h", muzzle: T.cream, nose: "h", tail: "long", body: [10, 11], head: [9, 7.5] },
  perry_platypus: { fur: T.dark, belly: T.tan, ears: "none", beak: T.grey, feet: T.grey, tail: "flat", body: [12, 10], head: [9.5, 8.5] },
  leo_sealion: { fur: T.grey, belly: T.white, ears: "none", muzzle: T.white, nose: "h", flippers: true, tail: "none", body: [10, 12], head: [8.5, 7.5] },
  // Expansion companions.
  kitsune_fox: { fur: ["y", "o", "O"], belly: T.cream, ears: "cat", inner: "w", muzzle: T.cream, nose: "h", tail: "none", cheeks: true, head: [10, 8] },
  porcelain_crane: { fur: T.white, belly: T.white, ears: "none", feet: T.grey, wings: true, tail: "none", body: [10.5, 10], head: [8, 7.5] },
  starlight_tanuki: { fur: ["m", "b", "B"], belly: T.cream, ears: "round", inner: "h", muzzle: T.cream, nose: "h", tail: "none", cheeks: true, body: [12, 10], head: [10, 8.5] },
};

/** Every companion's eye: 2×2 ink with a 1px white catchlight (babies included). */
function eye(p: Pix, x: number, y: number, _big: boolean) {
  void _big;
  p.set(x, y, "k");
  p.set(x, y + 1, "k");
  p.set(x + 1, y, "w");
  p.set(x + 1, y + 1, "k");
}

/**
 * Sitting chibi companion. `s` scales the whole creature (baby 0.66, adult 1, special 1.1);
 * babies get a relatively bigger head. Feet rest on row 55.
 */
function critter(p: Pix, c: Critter, s: number, baby: boolean) {
  const [brx, bry] = (c.body ?? [11, 9.5]).map((v) => v * s);
  const hb = baby ? 1.12 : 1;
  const [hrx, hry] = (c.head ?? [10, 8.5]).map((v) => v * s * hb);
  const bcx = 32;
  const bcy = FOOT - bry;
  const hcy = bcy - bry - hry * 0.35;
  const hcx = 32;
  const big = s >= 0.9;

  // Behind the body: tail.
  if (c.tail === "curl") {
    p.stroke(bcx + brx * 0.7, bcy + bry * 0.4, bcx + brx + 4 * s, bcy - bry * 0.3, c.fur[2], Math.max(2, Math.round(2 * s)));
    p.oval(bcx + brx + 4 * s, bcy - bry * 0.4, 2 * s, 2 * s, c.fur);
  } else if (c.tail === "puff") p.oval(bcx + brx * 0.9, bcy + bry * 0.4, 3.2 * s, 3 * s, T.cream, { ink: true });
  else if (c.tail === "stub") p.oval(bcx + brx * 0.9, bcy + bry * 0.4, 2 * s, 2 * s, c.fur, { ink: true });
  else if (c.tail === "long") {
    p.stroke(bcx + brx * 0.6, FOOT - 1, bcx + brx + 7 * s, FOOT - 1, c.mane?.[1] ?? c.fur[2], Math.max(1, Math.round(2 * s)));
    p.stroke(bcx + brx + 7 * s, FOOT - 1, bcx + brx + 9 * s, FOOT - 5 * s, c.mane?.[2] ?? c.fur[2], Math.max(1, Math.round(2 * s)));
  } else if (c.tail === "flat") p.oval(bcx + brx + 2 * s, FOOT - 1.5 * s, 6 * s, 2 * s, T.dark, { ink: true });
  else if (c.tail === "fan") {
    p.leaf(bcx + brx * 0.6, bcy, 7 * s, -0.5, c.fur, 0.35);
    p.leaf(bcx + brx * 0.6, bcy + 1, 6 * s, -0.15, c.fur, 0.35);
  }

  // Body.
  p.oval(bcx, bcy, brx, bry, c.fur, { ink: true });
  if (c.belly) p.oval(bcx - brx * 0.05, bcy + bry * 0.2, brx * 0.55, bry * 0.62, c.belly);
  if (c.wings) {
    p.leaf(bcx + brx * 0.15, bcy - bry * 0.3, brx * 0.9, 0.55, c.fur, 0.38);
    p.stroke(bcx + brx * 0.2, bcy - bry * 0.05, bcx + brx * 0.75, bcy + bry * 0.35, c.fur[2]);
  }
  if (c.flippers) {
    p.leaf(bcx - brx * 0.7, bcy + bry * 0.2, 6 * s, Math.PI * 0.75, c.fur, 0.4);
    p.leaf(bcx + brx * 0.7, bcy + bry * 0.2, 6 * s, Math.PI * 0.25, c.fur, 0.4);
  }
  // Feet.
  const ft = c.feet ?? c.fur;
  for (const dx of [-brx * 0.5, brx * 0.5]) p.oval(bcx + dx, FOOT - 1 * s, Math.max(1.5, 2.6 * s), Math.max(1, 1.4 * s), ft, { ink: true });

  // Ears behind the head.
  const er = Math.max(1.5, 3 * s * hb);
  const ex = hrx * 0.62;
  const ey = hcy - hry * 0.72;
  if (c.ears === "cat" || c.ears === "horse") {
    for (const side of [-1, 1]) {
      for (let i = 0; i < er * 2.2; i++) {
        const w = Math.max(0, er * 1.1 - i * 0.5);
        for (let k = -Math.round(w); k <= Math.round(w); k++) p.set(hcx + side * ex + k, ey - i + 1, Math.abs(k) < w - 1 && i < er * 1.4 ? (c.inner ?? c.fur[1]) : c.fur[1]);
      }
    }
  } else if (c.ears === "bunny") {
    for (const side of [-1, 1]) {
      p.oval(hcx + side * hrx * 0.38, ey - 6 * s * hb, 2.4 * s * hb, 7.5 * s * hb, c.fur, { ink: true });
      p.oval(hcx + side * hrx * 0.38, ey - 5.5 * s * hb, 1 * s * hb, 5.5 * s * hb, [c.inner ?? "p", c.inner ?? "p", "P"]);
    }
  } else if (c.ears === "round" || c.ears === "mouse") {
    const r = c.ears === "mouse" ? er * 1.75 : er;
    const ox = c.ears === "mouse" ? ex + r * 0.35 : ex;
    const oy = c.ears === "mouse" ? ey - r * 0.2 : ey + 1;
    for (const side of [-1, 1]) {
      p.oval(hcx + side * ox, oy, r, r, c.fur, { ink: true });
      p.oval(hcx + side * ox, oy + 0.4, r * 0.55, r * 0.55, [c.inner ?? "p", c.inner ?? "p", c.inner ?? "p"]);
    }
  }

  // Unicorn mane runs down the back of the head.
  if (c.mane) {
    p.oval(hcx + hrx * 0.55, hcy - hry * 0.2, 3.5 * s, hry * 0.95, c.mane, { ink: true });
    p.oval(hcx + hrx * 0.1, hcy - hry * 0.85, 4 * s, 2.4 * s, c.mane, { ink: true });
  }

  // Head.
  p.oval(hcx, hcy, hrx, hry, c.fur, { ink: true });
  if (c.ears === "floppy")
    for (const side of [-1, 1]) {
      p.oval(hcx + side * (hrx + 0.5), hcy - hry * 0.1, 2.6 * s * hb, 5 * s * hb, T.dark, { ink: true });
    }
  if (c.horn) {
    for (let i = 0; i < 7 * s; i++) {
      const w = Math.max(0, 1.6 * s - i * 0.25);
      for (let k = -Math.round(w); k <= Math.round(w); k++) p.set(hcx - 1 + k, hcy - hry - i, i % 2 ? "y" : "Y");
    }
  }
  if (c.muzzle) p.oval(hcx, hcy + hry * 0.38, hrx * 0.42, hry * 0.32, c.muzzle);

  // Face.
  const eyeY = Math.round(hcy - hry * 0.05);
  const eyeDx = Math.round(hrx * 0.45);
  eye(p, hcx - eyeDx - (big ? 1 : 0), eyeY, big);
  eye(p, hcx + eyeDx - (big ? 1 : 0), eyeY, big);
  if (c.cheeks || baby) {
    p.set(hcx - eyeDx - 2, eyeY + 2, "q");
    p.set(hcx + eyeDx + 1, eyeY + 2, "q");
  }
  if (c.beak) {
    const by = eyeY + 2;
    p.oval(hcx, by + 0.5, Math.max(1.5, 3 * s * hb), Math.max(1, 1.4 * s * hb), c.beak, { ink: true });
  } else if (c.nose) {
    const ny = Math.round(hcy + hry * (c.muzzle ? 0.25 : 0.3));
    p.set(hcx, ny, c.nose);
    p.set(hcx - 1, ny, c.nose);
    p.set(hcx - 1, ny + 1, "k");
    p.set(hcx, ny + 1, "k");
    if (c.teeth) {
      p.set(hcx - 1, ny + 2, "w");
      p.set(hcx, ny + 2, "w");
    }
  }
  return { hcx, hcy, hrx, hry, bcy, bry, brx };
}

/** Egg shell patterns, one per species family. */
type EggPattern =
  | { kind: "stars" }
  | { kind: "spots"; on: [string, string] }
  | { kind: "stripes"; on: [string, string] }
  | { kind: "waves"; on: [string, string] }
  | { kind: "speckles"; on: [string, string] }
  | { kind: "sunny" };

const EGG_PATTERN: Record<AnimalKind, EggPattern> = {
  luna_unicorn: { kind: "stars" },
  milo_dog: { kind: "spots", on: ["C", "b"] },
  bobo_bear: { kind: "spots", on: ["C", "b"] },
  mimi_bunny: { kind: "stripes", on: ["P", "r"] },
  mochi_cat: { kind: "stripes", on: ["P", "r"] },
  xanh_dolphin: { kind: "waves", on: ["W", "a"] },
  maytrang_whale: { kind: "waves", on: ["W", "a"] },
  songnho_otter: { kind: "waves", on: ["W", "a"] },
  bongbong_fish: { kind: "waves", on: ["W", "a"] },
  leo_sealion: { kind: "waves", on: ["W", "a"] },
  perry_platypus: { kind: "spots", on: ["W", "a"] },
  pipi_duck: { kind: "sunny" },
  chip_bird: { kind: "sunny" },
  hatde_hamster: { kind: "speckles", on: ["M", "Q"] },
  gomuc_beaver: { kind: "speckles", on: ["M", "Q"] },
  tihon_mouse: { kind: "speckles", on: ["M", "Q"] },
  kitsune_fox: { kind: "stripes", on: ["o", "O"] },
  porcelain_crane: { kind: "spots", on: ["x", "R"] },
  teacup_tortoise: { kind: "speckles", on: ["M", "Q"] },
  starlight_tanuki: { kind: "spots", on: ["C", "b"] },
};

/** Egg outline: 27 wide × 32 tall (rows 24–55), round bottom, gently tapered top. */
const EGG = { cx: 32, top: 24, bottom: 55, rx: 13 };
function eggHalfWidth(y: number): number {
  const ry = (EGG.bottom - EGG.top + 1) / 2;
  const cy = EGG.top + ry - 0.5;
  const v = (y - cy) / ry;
  if (Math.abs(v) > 1) return -1;
  // Widest a little below the middle; the top narrows like a real egg.
  return EGG.rx * Math.sqrt(1 - v * v) * (0.9 + 0.12 * Math.min(1, v + 0.55));
}

/**
 * Trứng (0–299 XP): a 64×64 egg nestled in a slender grass and straw tuft on the ground strip.
 * Shell in three tones (#FFFDF9 highlight, #F5ECE0 base, #DFD0BE shadow) with the species' pattern.
 */
function egg(p: Pix, kind: AnimalKind) {
  ground(p, 16, "grass");
  const pat = EGG_PATTERN[kind] ?? { kind: "spots", on: ["l", "L"] };
  const shell: Tones = pat.kind === "sunny" ? ["I", "J", "K"] : ["E", "F", "Z"];
  const ry = (EGG.bottom - EGG.top + 1) / 2;
  const cy = EGG.top + ry - 0.5;
  const inside = (x: number, y: number) => {
    const hw = eggHalfWidth(y);
    return hw >= 0 && Math.abs(x - EGG.cx) <= hw;
  };
  for (let y = EGG.top; y <= EGG.bottom; y++) {
    const hw = eggHalfWidth(y);
    for (let x = Math.floor(EGG.cx - hw); x <= Math.ceil(EGG.cx + hw); x++) {
      if (!inside(x, y)) continue;
      const nx = (x - EGG.cx) / EGG.rx;
      const ny = (y - cy) / ry;
      const d = nx * 0.6 + ny * 0.8;
      p.set(x, y, d < -0.38 ? shell[0] : d > 0.42 ? shell[2] : shell[1]);
    }
  }
  const shade = (x: number, y: number, on: [string, string]) => {
    if (!inside(x, y)) return;
    p.set(x, y, p.get(x, y) === shell[2] ? on[1] : on[0]);
  };
  const blob = (x: number, y: number, r: number, on: [string, string]) => {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r + r * 0.6) shade(x + dx, y + dy, on);
  };
  switch (pat.kind) {
    case "stars": {
      // Lavender blotches and little gold four-point stars.
      for (const [x, y, r] of [[26, 33, 2], [37, 41, 2], [29, 49, 2], [38, 30, 1], [24, 43, 1]] as const) blob(x, y, r, ["v", "L"]);
      for (const [x, y] of [[33, 30], [27, 40], [35, 48], [40, 36], [31, 37]] as const) {
        shade(x, y, ["y", "u"]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) shade(x + dx, y + dy, ["Y", "y"]);
      }
      break;
    }
    case "spots":
      for (const [x, y, r] of [[28, 31, 2], [36, 36, 3], [26, 42, 2], [35, 47, 2], [41, 43, 1], [31, 52, 1], [33, 27, 1]] as const) blob(x, y, r, pat.on);
      break;
    case "stripes":
      // Two soft zig-zag bands around the egg's middle.
      for (const by of [36, 44])
        for (let x = 18; x <= 46; x++) {
          const z = (x >> 1) % 2;
          shade(x, by + z, pat.on);
          shade(x, by + z + 1, pat.on);
        }
      break;
    case "waves":
      for (const by of [34, 42, 50])
        for (let x = 18; x <= 46; x++) {
          const w = Math.round(Math.sin((x + by) * 0.75) * 1.2);
          shade(x, by + w, pat.on);
          shade(x, by + w + 1, pat.on);
          if (by !== 50 && x % 4 === 0) shade(x, by + w - 3, [pat.on[0], pat.on[0]]);
        }
      break;
    case "speckles": {
      const R = rng(hash(kind));
      for (let i = 0; i < 46; i++) {
        const x = Math.round(EGG.cx - 12 + R() * 24);
        const y = Math.round(EGG.top + 3 + R() * 28);
        shade(x, y, pat.on);
        if (R() < 0.35) shade(x + 1, y, pat.on);
      }
      break;
    }
    case "sunny":
      for (const [x, y] of [[29, 33], [36, 39], [27, 46], [38, 49], [33, 44]] as const) shade(x, y, ["E", "I"]);
      break;
  }
  // Glossy highlight on the upper left.
  for (const [x, y] of [[26, 30], [25, 31], [25, 32], [24, 33], [24, 34], [27, 29]] as const) if (inside(x, y)) p.set(x, y, "w");
  // Grass and straw tuft cupping the base (in front of the shell, rows 48–55).
  const R = rng(hash(`${kind}-tuft`));
  const STRAW = ["y", "u", "Y", "g", "G", "u", "g", "y"];
  for (let x = 17; x <= 47; x += 1 + Math.round(R())) {
    const edge = Math.abs(x - 32) / 15;
    const h = Math.round(2 + (1 - edge) * 3 + R() * 3);
    const lean = (x - 32) / 9 + (R() - 0.5) * 1.5;
    p.stroke(x, FOOT, x + lean, FOOT - h, STRAW[Math.floor(R() * STRAW.length)]);
  }
}

/** Stage 4 flourish: a rose scarf with a gold bell at the neck and a blossom on the head. */
function flourish(p: Pix, f: { hcx: number; hcy: number; hrx: number; hry: number; bcy: number; bry: number; brx: number }) {
  // Just under the chin, where the body shows below the head.
  const y = Math.round(f.hcy + f.hry) + 1;
  for (let x = Math.round(32 - f.brx * 0.75); x <= Math.round(32 + f.brx * 0.75); x++) {
    if (p.get(x, y) === "." || p.get(x, y) === "k") continue;
    p.set(x, y, "x");
    if (p.get(x, y + 1) !== "." && p.get(x, y + 1) !== "k") p.set(x, y + 1, "R");
  }
  p.oval(32, y + 2.2, 1.2, 1.2, T.gold, { ink: true });
  const fx = Math.round(f.hcx + f.hrx * 0.55);
  const fy = Math.round(f.hcy - f.hry * 0.75);
  for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]] as const) p.set(fx + dx, fy + dy, "q");
  p.set(fx, fy, "y");
}

function fishBowl(p: Pix, s: number, baby: boolean) {
  ground(p, Math.round(11 * s) + 2, "grass");
  const r = 11 * s;
  const cy = FOOT - r + 1;
  p.oval(32, cy, r, r, ["w", "i", "i"], { ink: true });
  // Water fills the lower two thirds.
  for (let y = Math.round(cy - r * 0.35); y <= FOOT; y++)
    for (let x = 32 - Math.round(r); x <= 32 + Math.round(r); x++) if (p.get(x, y) === "i" || p.get(x, y) === "w") p.set(x, y, y > cy + r * 0.5 ? "A" : "a");
  // Fish.
  const fs = baby ? 0.75 : 1;
  p.oval(31, cy + 1, 4.5 * s * fs, 3 * s * fs, T.orange, { ink: true });
  p.leaf(31 + 4 * s * fs, cy + 1, 4 * s * fs, -0.5, T.orange, 0.5);
  p.leaf(31 + 4 * s * fs, cy + 1, 4 * s * fs, 0.5, T.orange, 0.5);
  p.set(Math.round(31 - 2 * s * fs), Math.round(cy), "k");
  // Rim and bubbles (inside the glass, so attached).
  for (let x = 32 - Math.round(r * 0.55); x <= 32 + Math.round(r * 0.55); x++) p.set(x, Math.round(cy - r), "f");
  p.set(28, Math.round(cy - r * 0.55), "w");
  p.set(29, Math.round(cy - r * 0.7), "w");
}

/** Sea creatures rest on a water strip: a dolphin leaping in a low arc, tail still in the water. */
function dolphin(p: Pix, s: number) {
  ground(p, Math.round(14 * s), "water");
  const len = 26 * s;
  const x0 = 32 - len / 2;
  const light: [number, number, number, number] = [32, FOOT - 10 * s, 15 * s, 8 * s];
  // Dorsal fin first, so the body overlaps its root.
  p.leaf(31, FOOT - 13 * s, 5 * s, -Math.PI / 2 - 0.6, T.blue, 0.5);
  // Tail flukes at the water line.
  p.leaf(x0 + 1, FOOT - 3 * s, 5 * s, Math.PI + 0.9, T.blue, 0.5);
  p.leaf(x0 + 1, FOOT - 3 * s, 5 * s, Math.PI - 0.15, T.blue, 0.5);
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const x = x0 + k * len;
    const y = FOOT - 3 * s - Math.sin(k * Math.PI * 0.9) * 8 * s;
    const r = (2 + 4.2 * Math.sin(Math.min(1, k * 1.25) * Math.PI * 0.85)) * s;
    p.oval(x, y, r, r * 0.85, T.blue, { light });
  }
  // Pale belly along the lower edge, snout and eye.
  for (let i = 3; i <= steps - 2; i++) {
    const k = i / steps;
    const x = x0 + k * len;
    const y = FOOT - 3 * s - Math.sin(k * Math.PI * 0.9) * 8 * s;
    p.set(x, y + 3 * s, "i");
  }
  const sx = x0 + len;
  const sy = FOOT - 3 * s - Math.sin(Math.PI * 0.9) * 8 * s;
  p.oval(sx + 2 * s, sy + 1, 2.2 * s, 1.1 * s, T.blue);
  p.set(Math.round(sx - 2 * s), Math.round(sy - 1.5 * s), "k");
  p.set(Math.round(sx - 2 * s), Math.round(sy - 1.5 * s) + 1, "k");
  return { hcx: sx - 2 * s, hcy: sy - 2 * s, hrx: 4 * s, hry: 2 * s, bcy: sy, bry: 3 * s, brx: 3 * s };
}

function whale(p: Pix, s: number) {
  ground(p, Math.round(17 * s), "water");
  const rx = 15 * s;
  const ry = 9 * s;
  const cy = FOOT - ry + 1;
  p.leaf(32 - rx + 2, cy, 8 * s, Math.PI + 0.6, T.blue, 0.5);
  p.leaf(32 - rx + 2, cy, 8 * s, Math.PI - 0.1, T.blue, 0.5);
  p.oval(32, cy, rx, ry, T.blue, { ink: true });
  p.oval(34, cy + ry * 0.45, rx * 0.7, ry * 0.4, T.white);
  for (let x = Math.round(32 - rx * 0.4); x < 32 + rx * 0.7; x += 3) p.set(x, Math.round(cy + ry * 0.45), "f");
  p.set(Math.round(32 + rx * 0.55), Math.round(cy - ry * 0.1), "k");
  p.set(Math.round(32 + rx * 0.55), Math.round(cy - ry * 0.1) + 1, "k");
  p.set(Math.round(32 + rx * 0.7), Math.round(cy + ry * 0.15), "q");
  // Spout, attached to the blowhole.
  const sx = Math.round(32 + rx * 0.2);
  const top = Math.round(cy - ry);
  p.leaf(sx, top, 6 * s, -Math.PI / 2 - 0.5, ["w", "w", "i"], 0.35);
  p.leaf(sx, top, 6 * s, -Math.PI / 2 + 0.5, ["w", "w", "i"], 0.35);
  p.leaf(sx, top, 7 * s, -Math.PI / 2, ["w", "w", "i"], 0.3);
  return { hcx: 32 + rx * 0.5, hcy: cy - ry * 0.4, hrx: 4 * s, hry: 3 * s, bcy: cy, bry: ry, brx: rx * 0.5 };
}


/** Fluffy fox tails fanned behind the body (one as a kit, five once fully grown), pastel tips. */
function foxTails(p: Pix, s: number, count: number) {
  const base: [number, number] = [32 + 7 * s, FOOT - 5 * s];
  const tips: Tones[] = [T.cream, T.blush, T.lav, ["i", "W", "a"], T.cream];
  for (let i = 0; i < count; i++) {
    const a = count === 1 ? -0.55 : -0.05 - (i / (count - 1)) * 1.45;
    const len = (count === 1 ? 11 : 17 - (i % 2) * 2) * s;
    p.leaf(base[0], base[1], len, a, ["y", "o", "O"], 0.4);
    const tx = base[0] + Math.cos(a) * len * 0.92;
    const ty = base[1] + Math.sin(a) * len * 0.92;
    p.oval(tx, ty, 2.2 * s, 2 * s, tips[i % tips.length], { ink: true });
  }
  const a = count === 1 ? -0.55 : -1.5;
  return { x: base[0] + Math.cos(a) * 17 * s, y: base[1] + Math.sin(a) * 17 * s - 2 };
}

/** Moss-and-jade tortoise: domed shell with plates, head peeking out to the left. */
function tortoise(p: Pix, s: number, stage: GardenStage) {
  ground(p, Math.round(15 * s) + 2, "grass");
  const rx = 13 * s;
  const ry = 8 * s;
  const cy = FOOT - ry * 0.55;
  // Legs and head first (the shell overlaps their roots).
  for (const dx of [-rx * 0.6, rx * 0.55]) p.oval(32 + dx, FOOT - 1.2 * s, 2.6 * s, 2 * s, ["s", "g", "G"], { ink: true });
  const hx = 32 - rx - 2.5 * s;
  const hy = cy - ry * 0.15;
  p.oval(hx, hy, 4.2 * s, 3.4 * s, ["s", "g", "G"], { ink: true });
  eye(p, Math.round(hx - 1.5 * s), Math.round(hy - 1), s >= 0.9);
  p.set(Math.round(hx - 2.5 * s), Math.round(hy + 1.5 * s), "q");
  // Shell: upper half-dome in jade with darker plate seams, moss rim along the bottom.
  for (let y = Math.floor(cy - ry); y <= Math.round(cy + ry * 0.35); y++)
    for (let x = Math.floor(32 - rx); x <= Math.ceil(32 + rx); x++) {
      const nx = (x - 32) / rx;
      const ny = (y - cy) / ry;
      if (nx * nx + ny * ny > 1 || ny > 0.35) continue;
      const d = nx * 0.55 + ny * 0.85;
      p.set(x, y, ny > 0.12 ? "G" : d < -0.4 ? "M" : d > 0.35 ? "g" : "Q");
    }
  // Hexagonal plate seams.
  for (const [x, y] of [[-0.35, -0.35], [0.3, -0.4], [0, 0], [-0.62, 0.02], [0.6, -0.02]] as const) {
    const px = Math.round(32 + x * rx);
    const py = Math.round(cy + y * ry);
    for (const [dx, dy] of [[-2, 0], [2, 0], [-1, -2], [1, -2], [-1, 2], [1, 2]] as const) if ("MQg".includes(p.get(px + dx, py + dy))) p.set(px + dx, py + dy, "H");
  }
  if (stage === 4) {
    // A tiny tea sprout blooming on top of the shell.
    const top = Math.round(cy - ry);
    p.column(32, top - 5, top - 1, 1, T.pine);
    p.leaf(32, top - 3, 4, Math.PI + 0.5, T.leaf, 0.45);
    p.leaf(32, top - 4, 4, -0.5, T.leaf, 0.45);
    p.oval(32, top - 6.5, 1.6, 1.4, ["w", "c", "Y"], { ink: true });
    p.set(32, top - 6, "y");
  }
  return { hcx: hx, hcy: hy, hrx: 4 * s, hry: 3 * s, bcy: cy, bry: ry, brx: rx };
}

/** Raccoon-dog eye mask: dark patches on the fur either side of each eye. */
function tanukiMask(p: Pix, f: { hcx: number; hcy: number; hrx: number; hry: number }) {
  const ey = Math.round(f.hcy - f.hry * 0.05);
  const edx = Math.round(f.hrx * 0.45);
  for (const cx of [f.hcx - edx - 1, f.hcx + edx - 1])
    for (let dy = -1; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const x = Math.round(cx + dx);
        const y = ey + dy;
        if ("mbBc".includes(p.get(x, y))) p.set(x, y, "h");
      }
}

/** A broad leaf worn as a hat; stage 4 adds a night-blue scarf with gold stars. */
function leafHat(p: Pix, f: { hcx: number; hcy: number; hry: number }) {
  const y = f.hcy - f.hry - 1;
  p.leaf(f.hcx - 5, y + 1, 10, -0.25, T.leaf, 0.45);
  p.set(Math.round(f.hcx - 6), Math.round(y + 2), "G");
}
function starScarf(p: Pix, f: { hcy: number; hry: number; brx: number }) {
  const y = Math.round(f.hcy + f.hry) + 1;
  for (let x = Math.round(32 - f.brx * 0.75); x <= Math.round(32 + f.brx * 0.75); x++) {
    if (p.get(x, y) === "." || p.get(x, y) === "k") continue;
    p.set(x, y, x % 4 === 0 ? "Y" : "A");
    if (p.get(x, y + 1) !== "." && p.get(x, y + 1) !== "k") p.set(x, y + 1, x % 4 === 2 ? "y" : "A");
  }
  // Scarf tail.
  p.stroke(32 + f.brx * 0.6, y + 1, 32 + f.brx * 0.9, y + 5, "A", 2);
  p.set(Math.round(32 + f.brx * 0.9), y + 5, "Y");
}

function animal(kind: AnimalKind, stage: GardenStage): Pix {
  const p = new Pix();
  const c = CRITTERS[kind];
  // Animals start as an egg (stage 0 = Trứng; stage 1 is only reached by old saved data).
  if (stage <= 1) {
    egg(p, kind);
    return p;
  }
  const s = stage === 2 ? 0.66 : stage === 3 ? 1 : 1.12;
  const baby = stage === 2;
  let f;
  if (kind === "bongbong_fish") {
    fishBowl(p, s, baby);
    return p;
  } else if (kind === "xanh_dolphin") f = dolphin(p, s);
  else if (kind === "teacup_tortoise") {
    tortoise(p, s, stage);
    return p;
  }
  else if (kind === "maytrang_whale") f = whale(p, s);
  else {
    ground(p, Math.round(14 * s) + 2, "grass");
    // Luna's mythic form: feathered wings fan out behind the body.
    if (kind === "luna_unicorn" && stage === 4) {
      const wy = FOOT - 9.5 * s * 1.6;
      for (const side of [-1, 1]) {
        p.leaf(32 + side * 5, wy, 15, -Math.PI / 2 + side * 0.95, T.lav, 0.36);
        p.leaf(32 + side * 5, wy + 3, 12, -Math.PI / 2 + side * 1.35, ["w", "l", "v"], 0.34);
      }
    }
    // Kitsune: tails fan out behind the body; the grown fox carries a small spirit flame on one tip.
    const flame = kind === "kitsune_fox" ? foxTails(p, s, stage === 4 ? 5 : 1) : null;
    if (flame && stage === 4) {
      p.leaf(flame.x, flame.y + 1, 5, -Math.PI / 2, ["i", "W", "a"], 0.45);
      p.set(Math.round(flame.x), Math.round(flame.y - 3), "w");
    }
    // Crane: slate-blue tail feathers; the grown crane rests on a ring of lotus petals.
    if (kind === "porcelain_crane") {
      if (stage === 4) for (const a of [-2.95, -2.55, -2.15, -0.99, -0.59, -0.19]) p.leaf(32, FOOT - 1, 17, a, T.blush, 0.36);
      p.leaf(32 + 7 * s, FOOT - 7 * s, 9 * s, -0.35, ["n", "N", "A"], 0.35);
      p.leaf(32 + 7 * s, FOOT - 6 * s, 8 * s, 0.05, ["f", "n", "A"], 0.35);
    }
    if (kind === "starlight_tanuki") {
      // Striped bushy tail.
      p.oval(32 + 12 * s, FOOT - 5 * s, 4 * s, 3.2 * s, ["m", "b", "B"], { ink: true });
      for (let dx = -2; dx <= 2; dx += 2) p.set(Math.round(32 + 12 * s + dx * s), Math.round(FOOT - 5 * s), "h");
    }
    f = critter(p, c!, s, baby);
    if (kind === "porcelain_crane") {
      // Long slim amber beak, crimson crown on the head, slate wingtip.
      const by = Math.round(f.hcy + f.hry * 0.25);
      const bx = Math.round(f.hcx - f.hrx * 0.55);
      for (let i = 0; i < Math.round(6 * s); i++) {
        p.set(bx - i, by, i === 0 ? "u" : "y");
        if (i < 3 * s) p.set(bx - i, by + 1, "u");
      }
      p.set(bx - Math.round(6 * s), by + 1, "k");
      const top = Math.round(f.hcy - f.hry);
      for (const dx of [-1, 0, 1]) p.set(Math.round(f.hcx) + dx, top + 1, "x");
      p.set(Math.round(f.hcx), top, "R");
      p.set(Math.round(32 + f.brx * 0.75), Math.round(f.bcy + f.bry * 0.3), "A");
      p.set(Math.round(32 + f.brx * 0.65), Math.round(f.bcy + f.bry * 0.4), "A");
    }
    if (kind === "starlight_tanuki") {
      tanukiMask(p, f);
      // Re-draw the eyes over the mask (white catchlights stay visible).
      const ey = Math.round(f.hcy - f.hry * 0.05);
      const edx = Math.round(f.hrx * 0.45);
      eye(p, f.hcx - edx - (s >= 0.9 ? 1 : 0), ey, s >= 0.9);
      eye(p, f.hcx + edx - (s >= 0.9 ? 1 : 0), ey, s >= 0.9);
      leafHat(p, f);
      if (stage === 4) {
        starScarf(p, f);
        return p;
      }
    }
    if (kind === "luna_unicorn" && stage === 4) {
      // Horn glow (the twinkling stars are a DOM overlay, so nothing floats in the sprite).
      const tipY = Math.round(f.hcy - f.hry - 7 * s);
      for (const [dx, dy] of [[-3, 0], [1, 0], [-1, -2], [-1, 2], [-3, -2], [1, -2]] as const) if (p.get(31 + dx, tipY + dy) === ".") p.set(31 + dx, tipY + dy, "Y");
    }
  }
  if (stage === 4 && kind !== "porcelain_crane") flourish(p, f);
  return p;
}

// ---------------------------------------------------------------------------------------------

const PLANTS = new Set<string>([
  "sakura",
  "oak",
  "pine",
  "tropical_palm",
  "golden_flower",
  "autumn_maple",
  "rose",
  "sunflower",
  "lily",
  "cactus",
  "lotus",
  "bamboo",
  "lantern_persimmon",
  "moon_magnolia",
  "matcha_terrace",
  "starfruit_tree",
  "hydrangea_bush",
  "weeping_willow",
  "pomegranate_tree",
  "fern_hollow",
]);

/** 64×64 sprite rows for a catalog species at a growth stage (0 seed/egg → 4 full/special). */
export function sprite64(id: GardenCatalogId, stage: GardenStage): string[] {
  const p = PLANTS.has(id) ? plant(id as PlantKind, stage) : animal(id as AnimalKind, stage);
  p.outline();
  groundShadow(p);
  return p.grid();
}

/**
 * The same soft baseline under every species: a 2px translucent ink shadow ("~",
 * rgba(55,52,58,0.18)) on rows 60–61, as wide as the ground strip it sits under.
 */
function groundShadow(p: Pix) {
  const row = GROUND_TOP + 2;
  let l = N;
  let r = -1;
  for (let x = 0; x < N; x++)
    if (p.c[row][x] !== ".") {
      l = Math.min(l, x);
      r = Math.max(r, x);
    }
  if (r < 0) return;
  for (let x = l + 1; x <= r - 1; x++) p.c[60][x] = "~";
  for (let x = l + 3; x <= r - 3; x++) p.c[61][x] = "~";
}
