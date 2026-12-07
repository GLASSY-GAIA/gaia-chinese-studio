/*
 * The 12 "Đổi cảnh nền" garden scenes: original, high-density pixel art panoramas, 960×180
 * (left wing · centre · right wing, each 320 wide).
 *
 * Each scene is painted pixel by pixel into a buffer (ordered-dither sky / water gradients,
 * multi-tone shading, layered depth), then turned into a tiny PNG in the browser and shown with
 * `image-rendering: pixelated`, so a scene costs one <img> instead of thousands of SVG rects.
 *
 * The ground line sits around row 62 (39%), so plants and companions — which stand in the lower
 * ~62% of the diorama — are always on grass, sand, stone or floor.
 */

/** One panel of the panorama, in the original 320×160 drawing coordinates. */
export const ART_W = 320;
export const ART_H = 160;
/** The panorama: three panels (left wing, centre, right wing) and 20 extra rows of foreground. */
export const PANO_W = 960;
export const PANO_H = 180;

export type Scene320Id =
  | "sakura-meadow"
  | "sunset-lakeside"
  | "starry-night"
  | "zen-courtyard"
  | "coral-cove"
  | "mushroom-forest"
  | "greenhouse"
  | "windmill-hills"
  | "lantern-town"
  | "cloud-valley"
  | "autumn-orchard"
  | "snowy-onsen";

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const hex2 = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
function rgb(c: string): [number, number, number] {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}
export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return `#${hex2(r1 + (r2 - r1) * t)}${hex2(g1 + (g2 - g1) * t)}${hex2(b1 + (b2 - b1) * t)}`;
}

/**
 * A pixel buffer drawn in panel coordinates: x 0..320 is the centre panel, the left wing is
 * x −320..0 and the right wing x 320..640 (`ox` shifts them into the buffer). Rows run 0..180;
 * anything that reached the old bottom row (160) is carried down to the new one.
 */
export class PixelCanvas {
  readonly px: string[];
  private seed: number;
  constructor(
    seed: number,
    readonly w = ART_W,
    readonly h = ART_H,
    fill = "#FFFFFF",
    readonly ox = 0,
  ) {
    this.seed = seed;
    this.px = new Array(w * h).fill(fill);
  }
  /** Leftmost / one-past-rightmost drawable x in panel coordinates. */
  get x0() {
    return -this.ox;
  }
  get x1() {
    return this.w - this.ox;
  }
  /** Rows that reached the bottom of a 160-row panel reach the bottom of this canvas. */
  bottom(y: number) {
    return y >= ART_H ? this.h : y;
  }
  rand() {
    this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
    return this.seed / 4294967296;
  }
  ri(a: number, b: number) {
    return Math.floor(a + this.rand() * (b - a + 1));
  }
  pick<T>(xs: readonly T[]): T {
    return xs[Math.floor(this.rand() * xs.length)];
  }
  set(x: number, y: number, c: string) {
    x = Math.round(x) + this.ox;
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c;
  }
  get(x: number, y: number) {
    x = Math.round(x) + this.ox;
    y = Math.round(y);
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.px[y * this.w + x] : "#000000";
  }
  /** Blend toward a colour (sunbeams, light pools). */
  tint(x: number, y: number, c: string, t: number) {
    this.set(x, y, mix(this.get(x, y), c, t));
  }
  rect(x: number, y: number, w: number, h: number, c: string) {
    for (let yy = Math.round(y); yy < Math.round(y + h); yy++) for (let xx = Math.round(x); xx < Math.round(x + w); xx++) this.set(xx, yy, c);
  }
  /** Vertical gradient through `stops`, ordered-dithered between neighbouring colours. */
  vgrad(y0: number, y1: number, stops: string[], x0 = this.x0, x1 = this.x1) {
    const span = Math.max(1, y1 - y0);
    for (let y = y0; y < this.bottom(y1); y++) {
      const t = Math.min(1, (y - y0) / span) * (stops.length - 1);
      const i = Math.min(stops.length - 2, Math.floor(t));
      const f = t - i;
      for (let x = x0; x < x1; x++) this.set(x, y, f * 16 > BAYER[y & 3][x & 3] + 0.5 ? stops[i + 1] : stops[i]);
    }
  }
  /** Dithered blend region: `t(x, y)` in 0..1 picks between a and b. */
  ditherFill(x0: number, y0: number, x1: number, y1: number, a: string, b: string, t: (x: number, y: number) => number, inside: (x: number, y: number) => boolean = () => true) {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (inside(x, y)) this.set(x, y, t(x, y) * 16 > BAYER[y & 3][x & 3] + 0.5 ? b : a);
  }
  oval(cx: number, cy: number, rx: number, ry: number, c: string) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x - cx) / (rx + 0.3);
        const dy = (y - cy) / (ry + 0.3);
        if (dx * dx + dy * dy <= 1) this.set(x, y, c);
      }
  }
  /** Shaded blob: light upper-left, dark lower-right, optional outline. */
  shaded(cx: number, cy: number, rx: number, ry: number, [l, m, d]: readonly [string, string, string], ink?: string) {
    if (ink) this.oval(cx, cy, rx + 1, ry + 1, ink);
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
        const dx = (x - cx) / (rx + 0.3);
        const dy = (y - cy) / (ry + 0.3);
        if (dx * dx + dy * dy > 1) continue;
        const k = dx * 0.55 + dy * 0.85;
        this.set(x, y, k < -0.4 ? l : k > 0.35 ? d : m);
      }
  }
  line(x0: number, y0: number, x1: number, y1: number, c: string, w = 1) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4));
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = y0 + ((y1 - y0) * i) / n;
      for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) this.set(x + a - Math.floor(w / 2), y + b - Math.floor(w / 2), c);
    }
  }
  /** Filled triangle (pines, roofs, sails). */
  tri(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, c: string) {
    const minY = Math.floor(Math.min(ay, by, cy));
    const maxY = Math.ceil(Math.max(ay, by, cy));
    for (let y = minY; y <= maxY; y++) {
      const xs: number[] = [];
      for (const [p, q] of [
        [[ax, ay], [bx, by]],
        [[bx, by], [cx, cy]],
        [[cx, cy], [ax, ay]],
      ] as const) {
        const [x1, y1] = p;
        const [x2, y2] = q;
        if ((y >= y1 && y <= y2) || (y >= y2 && y <= y1)) {
          if (y1 === y2) xs.push(x1, x2);
          else xs.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1));
        }
      }
      if (xs.length < 2) continue;
      for (let x = Math.round(Math.min(...xs)); x <= Math.round(Math.max(...xs)); x++) this.set(x, y, c);
    }
  }
  speckle(x: number, y: number, w: number, h: number, colors: readonly string[], n: number, inside: (x: number, y: number) => boolean = () => true) {
    for (let i = 0; i < n; i++) {
      const px = x + this.rand() * w;
      const py = y + this.rand() * h;
      if (inside(Math.round(px), Math.round(py))) this.set(px, py, this.pick(colors));
    }
  }
  /** Rolling hill: fills below a sine ridge, with a lighter crest line and dithered body. */
  hill(base: number, amp: number, period: number, phase: number, [crest, body, deep]: readonly [string, string, string], bottom = this.h, x0 = this.x0, x1 = this.x1) {
    bottom = this.bottom(bottom);
    for (let x = x0; x < x1; x++) {
      const top = Math.round(base - amp * Math.sin((x / period) * Math.PI * 2 + phase) - amp * 0.35 * Math.sin((x / (period * 0.37)) * Math.PI * 2 + phase * 1.7));
      for (let y = Math.max(0, top); y < bottom; y++) {
        const d = y - top;
        this.set(x, y, d < 1 ? crest : d < 6 && (d * 3 > BAYER[y & 3][x & 3]) ? body : d < 6 ? crest : (y - top) / (bottom - top) * 16 > BAYER[y & 3][x & 3] + 6 ? deep : body);
      }
    }
  }
  ridgeAt(base: number, amp: number, period: number, phase: number, x: number) {
    return Math.round(base - amp * Math.sin((x / period) * Math.PI * 2 + phase) - amp * 0.35 * Math.sin((x / (period * 0.37)) * Math.PI * 2 + phase * 1.7));
  }
}

// ---------------------------------------------------------------------------------------------
// Shared motifs
// ---------------------------------------------------------------------------------------------

function cloud(c: PixelCanvas, cx: number, cy: number, w: number, tones: readonly [string, string, string] = ["#FFFFFF", "#F3F0F8", "#DCD6E8"]) {
  const puffs = Math.max(3, Math.round(w / 9));
  for (let i = 0; i < puffs; i++) {
    const t = i / (puffs - 1);
    const x = cx - w / 2 + t * w;
    const r = (w / puffs) * (0.9 + Math.sin(t * Math.PI) * 0.9);
    c.shaded(x, cy - Math.sin(t * Math.PI) * r * 0.45, r, r * 0.62, tones);
  }
  // Flat, shaded underside.
  for (let x = Math.round(cx - w / 2 - 2); x <= cx + w / 2 + 2; x++) {
    c.set(x, cy + 3, tones[2]);
    if ((x & 1) === 0) c.set(x, cy + 2, tones[1]);
  }
}

/** How many of `n` (counted for one 320-wide panel) to scatter across the whole canvas. */
function spread(c: PixelCanvas, n: number, y0: number, y1: number): [number, number] {
  const deep = y1 >= ART_H - 10 ? c.h - ART_H : 0;
  return [Math.round(n * (c.w / ART_W) * ((y1 + deep - y0) / Math.max(1, y1 - y0))), y1 + deep];
}

function grassTufts(c: PixelCanvas, y0: number, y1: number, tones: readonly string[], n: number, inside: (x: number, y: number) => boolean = () => true) {
  [n, y1] = spread(c, n, y0, y1);
  for (let i = 0; i < n; i++) {
    const x = c.ri(c.x0, c.x1 - 1);
    const y = c.ri(y0, y1);
    if (!inside(x, y)) continue;
    const col = c.pick(tones);
    const h = 1 + Math.round(((y - y0) / Math.max(1, y1 - y0)) * 3);
    for (let k = 0; k < h; k++) c.set(x, y - k, col);
    c.set(x - 1, y, col);
    if (h > 2) c.set(x + 1, y - 1, col);
  }
}

function flowers(c: PixelCanvas, y0: number, y1: number, colors: readonly string[], n: number, inside: (x: number, y: number) => boolean = () => true) {
  [n, y1] = spread(c, n, y0, y1);
  for (let i = 0; i < n; i++) {
    const x = c.ri(c.x0, c.x1 - 1);
    const y = c.ri(y0, y1);
    if (!inside(x, y)) continue;
    const col = c.pick(colors);
    const big = y > (y0 + y1) / 2;
    c.set(x, y + 1, "#5E8C61");
    c.set(x, y, col);
    if (big) {
      c.set(x - 1, y, col);
      c.set(x + 1, y, col);
      c.set(x, y - 1, col);
      c.set(x, y, "#F6E2A6");
      c.set(x, y + 2, "#5E8C61");
    }
  }
}

const PINK_CROWN = ["#FBE3EA", "#F4BCCB", "#D98AA2"] as const;

function sakuraTree(c: PixelCanvas, x: number, base: number, h: number, lean: number) {
  const trunk = ["#9C7A5B", "#7A5C47", "#5C4033"] as const;
  // Trunk with a dark right edge and bark flecks.
  for (let y = base; y > base - h * 0.55; y--) {
    const k = (base - y) / h;
    const cx = x + lean * k * 10;
    const w = Math.max(2, Math.round(5 - k * 5));
    for (let i = -w; i <= w; i++) c.set(cx + i, y, i < -w + 1 ? trunk[0] : i > w - 2 ? trunk[2] : trunk[1]);
    if (c.rand() < 0.25) c.set(cx + c.ri(-w + 1, w - 1), y, trunk[2]);
  }
  // Branches.
  const top = base - h * 0.55;
  const tx = x + lean * 5.5;
  c.line(tx, top, tx - 16, top - 12, trunk[1], 2);
  c.line(tx, top, tx + 15, top - 14, trunk[1], 2);
  c.line(tx, top + 6, tx + 22 * Math.sign(lean || 1), top - 2, trunk[1], 2);
  // Crown: many shaded blossom clusters.
  const clusters: Array<[number, number, number]> = [];
  for (let i = 0; i < 16; i++) clusters.push([tx + c.ri(-28, 28), top - c.ri(4, 26), c.ri(6, 11)]);
  clusters.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, r] of clusters) c.shaded(cx, cy, r, r * 0.72, PINK_CROWN);
  c.speckle(tx - 32, top - 36, 64, 40, ["#FFFFFF", "#FFF4F7", "#E89BB0"], 90, (px, py) => PINK_CROWN.includes(c.get(px, py) as (typeof PINK_CROWN)[number]));
}

function petals(c: PixelCanvas, n: number, y0: number, y1: number, colors: readonly string[] = ["#F7C6D3", "#FBE3EA", "#EBA9BA"]) {
  [n, y1] = spread(c, n, y0, y1);
  for (let i = 0; i < n; i++) {
    const x = c.ri(c.x0, c.x1 - 1);
    const y = c.ri(y0, y1);
    const col = c.pick(colors);
    c.set(x, y, col);
    if (c.rand() < 0.5) c.set(x + 1, y, col);
  }
}

function picketFence(c: PixelCanvas, x0: number, x1: number, base: number, h: number) {
  const white = "#FFFDF8";
  const shade = "#E4DDD6";
  const ink = "#8E8590";
  c.rect(x0, base - h + 3, x1 - x0, 2, shade);
  c.rect(x0, base - 4, x1 - x0, 2, shade);
  c.rect(x0, base - h + 3, x1 - x0, 1, white);
  c.rect(x0, base - 4, x1 - x0, 1, white);
  for (let x = x0; x < x1; x += 6) {
    c.rect(x, base - h, 3, h, white);
    c.rect(x + 2, base - h, 1, h, shade);
    c.set(x + 1, base - h - 1, white);
    c.rect(x - 1, base - h, 1, h, ink);
    c.rect(x + 3, base - h, 1, h, ink);
    c.set(x, base - h - 1, ink);
    c.set(x + 2, base - h - 1, ink);
    c.set(x + 1, base - h - 2, ink);
  }
}

function pond(c: PixelCanvas, cx: number, cy: number, rx: number, ry: number, water: readonly [string, string, string], opts: { lily?: boolean; koi?: boolean; lotus?: boolean } = {}) {
  // Stone rim.
  for (let a = 0; a < Math.PI * 2; a += 0.11) {
    const x = cx + Math.cos(a) * (rx + 2);
    const y = cy + Math.sin(a) * (ry + 1.5);
    c.shaded(x, y, 2.4, 1.6, ["#E6E2DA", "#BDB6AE", "#8E877F"]);
  }
  c.ditherFill(Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(cx + rx) + 1, Math.ceil(cy + ry) + 1, water[0], water[1], (_x, y) => (y - (cy - ry)) / (2 * ry), (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1);
  // Deep centre and shimmer.
  c.ditherFill(Math.floor(cx - rx), Math.floor(cy - ry), Math.ceil(cx + rx) + 1, Math.ceil(cy + ry) + 1, water[1], water[2], (x, y) => 1 - Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2) * 1.4, (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 0.55);
  for (let i = 0; i < rx * 0.8; i++) {
    const x = cx + c.ri(-rx * 0.8, rx * 0.8);
    const y = cy + c.ri(-ry * 0.6, ry * 0.6);
    if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.8) {
      c.set(x, y, "#FFFFFF");
      c.set(x + 1, y, "#E4F4FB");
    }
  }
  if (opts.lily || opts.lotus)
    for (let i = 0; i < 6; i++) {
      const x = cx + c.ri(-rx * 0.7, rx * 0.7);
      const y = cy + c.ri(-ry * 0.5, ry * 0.5);
      c.shaded(x, y, 3.2, 1.6, ["#A7D38F", "#7FB36F", "#5E8C61"]);
      c.set(x + 1, y - 1, water[1]);
      c.set(x + 2, y - 1, water[1]);
      if (i % 2 === 0) {
        const pink = opts.lotus ? "#F4A3BA" : "#F7C6D3";
        c.set(x - 1, y - 2, pink);
        c.set(x, y - 3, "#FBE3EA");
        c.set(x + 1, y - 2, pink);
        c.set(x, y - 2, "#F6E2A6");
      }
    }
  if (opts.koi)
    for (let i = 0; i < 3; i++) {
      const x = cx + c.ri(-rx * 0.5, rx * 0.5);
      const y = cy + c.ri(-ry * 0.3, ry * 0.3);
      const body = i === 1 ? "#FFFDF8" : "#F08A4B";
      c.rect(x, y, 4, 2, body);
      c.set(x + 1, y, i === 1 ? "#F08A4B" : "#FFFDF8");
      c.set(x - 1, y, body);
      c.set(x - 2, y - 1, body);
      c.set(x - 2, y + 1, body);
      c.set(x + 3, y, "#37343A");
    }
}

function stoneLantern(c: PixelCanvas, x: number, base: number, lit: boolean, moss = false) {
  const stone = ["#C9C5BE", "#A19C95", "#77726C"] as const;
  c.rect(x - 7, base - 3, 15, 3, stone[2]);
  c.rect(x - 6, base - 4, 13, 2, stone[1]);
  c.rect(x - 2, base - 16, 5, 12, stone[1]);
  c.rect(x - 2, base - 16, 1, 12, stone[0]);
  c.rect(x + 2, base - 16, 1, 12, stone[2]);
  c.rect(x - 6, base - 18, 13, 3, stone[1]);
  c.rect(x - 5, base - 26, 11, 8, stone[1]);
  c.rect(x - 5, base - 26, 2, 8, stone[0]);
  c.rect(x + 4, base - 26, 2, 8, stone[2]);
  c.rect(x - 2, base - 24, 5, 4, lit ? "#FFD27A" : "#5A5560");
  if (lit) {
    c.set(x, base - 23, "#FFF3C4");
    c.set(x - 1, base - 22, "#FFF3C4");
  }
  c.tri(x - 10, base - 26, x + 10, base - 26, x, base - 33, stone[1]);
  c.line(x - 10, base - 26, x, base - 33, stone[0]);
  c.rect(x - 1, base - 35, 3, 3, stone[2]);
  if (moss) c.speckle(x - 10, base - 34, 20, 34, ["#8FB289", "#7FAF76", "#A7D38F"], 40, (px, py) => (stone as readonly string[]).includes(c.get(px, py)));
}

function lightPool(c: PixelCanvas, cx: number, cy: number, rx: number, ry: number, warm: string, strength = 0.5) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d > 1) continue;
      const t = (1 - d) * strength;
      if (t * 16 > BAYER[y & 3][x & 3]) c.tint(x, y, warm, 0.35 + t * 0.4);
    }
}

function pine(c: PixelCanvas, x: number, base: number, h: number, tones: readonly [string, string, string]) {
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const top = base - h + (i * h) / (tiers + 1);
    const w = (h / 3) * (0.55 + i * 0.22);
    const bottom = top + h / 2.6;
    c.tri(x, top, x - w, bottom, x + w, bottom, tones[1]);
    c.tri(x, top, x - w, bottom, x - w * 0.3, bottom, tones[0]);
    c.line(x + w * 0.2, bottom, x + w, bottom, tones[2]);
  }
  c.rect(x - 1, base - h / 6, 3, h / 6, tones[2]);
}

// ---------------------------------------------------------------------------------------------
// Panorama motifs (wings and the four newer scenes)
// ---------------------------------------------------------------------------------------------

type Tones = readonly [string, string, string];
const TRUNK: Tones = ["#9C7A5B", "#7A5C47", "#5C4033"];
const LEAF_GREEN: Tones = ["#A7D38F", "#7FB36F", "#5E8C61"];

/** Rounded hill in a wing: a dithered dome from `top` down to `base`. */
function mound(c: PixelCanvas, cx: number, top: number, rx: number, base: number, [crest, body, deep]: Tones) {
  for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const k = (x - cx) / rx;
    const y0 = Math.round(base - (base - top) * Math.sqrt(Math.max(0, 1 - k * k)));
    for (let y = y0; y < base; y++) {
      const d = y - y0;
      c.set(x, y, d < 1 ? crest : d < 4 ? (d * 4 > BAYER[y & 3][x & 3] ? body : crest) : d > 12 && d * 2 > BAYER[y & 3][x & 3] + 20 ? deep : body);
    }
  }
}

/** Round-crowned tree (maple, persimmon, apple, willow-ish) with optional fruit dots. */
function roundTree(c: PixelCanvas, x: number, base: number, h: number, crown: Tones, fruit?: readonly string[], trunk: Tones = TRUNK) {
  const top = Math.round(base - h * 0.45);
  for (let y = base; y > top; y--) {
    const w = Math.max(1, Math.round(3 - ((base - y) / h) * 3));
    for (let i = -w; i <= w; i++) c.set(x + i, y, i === -w ? trunk[0] : i === w ? trunk[2] : trunk[1]);
  }
  c.line(x, top + 4, x - h * 0.2, top - h * 0.1, trunk[1], 2);
  c.line(x, top + 4, x + h * 0.22, top - h * 0.12, trunk[1], 2);
  const clusters: Array<[number, number, number]> = [];
  for (let i = 0; i < 15; i++) clusters.push([x + c.ri(-h * 0.3, h * 0.3), top - c.ri(0, h * 0.4), c.ri(Math.max(3, Math.round(h * 0.1)), Math.max(4, Math.round(h * 0.16)))]);
  clusters.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, r] of clusters) c.shaded(cx, cy, r, r * 0.75, crown);
  if (fruit) c.speckle(x - h * 0.45, top - h * 0.6, h * 0.9, h * 0.62, fruit, Math.round(h * 0.8), (px, py) => (crown as readonly string[]).includes(c.get(px, py)));
}

/** Small cottage: wall, shaded gable roof, door and two windows (lit at night). */
function cottage(c: PixelCanvas, x: number, base: number, w: number, h: number, wall: readonly [string, string], roof: Tones, lit = false) {
  const l = Math.round(x - w / 2);
  c.rect(l, base - h, w, h, wall[0]);
  c.rect(l + w - 3, base - h, 3, h, wall[1]);
  const rh = Math.round(w * 0.42);
  const ry = base - h;
  c.tri(l - 4, ry, l + w + 4, ry, x, ry - rh, roof[1]);
  for (let y = ry - rh + 3; y < ry; y += 3) {
    const half = ((y - (ry - rh)) * (w / 2 + 4)) / rh;
    c.line(x - half, y, x + half, y, roof[2]);
  }
  c.line(l - 4, ry, x, ry - rh, roof[0]);
  c.rect(l - 4, ry, w + 8, 1, roof[2]);
  c.rect(x - 3, base - 9, 6, 9, "#9C7A5B");
  c.set(x + 1, base - 5, "#F6E2A6");
  const glass = lit ? "#FFD27A" : "#8FC1E3";
  for (const wx of [l + 3, l + w - 9]) {
    c.rect(wx, ry + 4, 6, 5, "#7A5C47");
    c.rect(wx + 1, ry + 5, 4, 3, glass);
    if (!lit) c.set(wx + 1, ry + 5, "#FFFFFF");
  }
  if (lit) lightPool(c, x, base + 2, w * 0.7, 5, "#FFD27A", 0.5);
}

/** Cattails and reeds along a shore. */
function reeds(c: PixelCanvas, x0: number, x1: number, base: number, stem = "#7A8A44", gold = "#E3B85A", head = "#7A4E35") {
  for (let x = x0; x < x1; x += c.ri(3, 6)) {
    const b = base + c.ri(-2, 3);
    const h = c.ri(12, 26);
    const lean = c.ri(-2, 2);
    c.line(x, b, x + lean, b - h, c.rand() < 0.3 ? gold : stem);
    if (c.rand() < 0.5) {
      c.rect(x + lean - 1, b - h - 5, 3, 6, head);
      c.set(x + lean, b - h - 6, "#5C4033");
    }
  }
}

/** Snow on the upper edges of whatever was just drawn in a box. */
function snowCaps(c: PixelCanvas, x0: number, y0: number, x1: number, y1: number, isSolid: (col: string) => boolean, snow = "#FFFFFF", shade = "#DDE8F2") {
  // Bottom-up, so fresh snow never counts as "open sky" for the pixel below it.
  for (let x = x0; x < x1; x++)
    for (let y = y1 - 1; y > y0; y--) {
      if (isSolid(c.get(x, y)) && !isSolid(c.get(x, y - 1))) {
        c.set(x, y, snow);
        if (c.rand() < 0.6) c.set(x, y + 1, shade);
      }
    }
}

/** Hot-air balloon with striped envelope, ropes and a wicker basket. */
function balloon(c: PixelCanvas, x: number, y: number, r: number, stripes: readonly string[]) {
  for (let yy = Math.floor(y - r); yy <= y + r * 1.15; yy++)
    for (let xx = Math.floor(x - r); xx <= x + r; xx++) {
      const dy = yy < y ? (yy - y) / r : (yy - y) / (r * 1.15);
      const narrow = yy > y ? 1 - ((yy - y) / (r * 1.15)) * 0.55 : 1;
      const dx = (xx - x) / (r * narrow);
      if (dx * dx + dy * dy > 1 && !(yy > y && Math.abs(dx) <= 1 && dy <= 1)) continue;
      if (Math.abs(dx) > 1) continue;
      const band = Math.floor(((Math.asin(Math.max(-1, Math.min(1, dx))) / Math.PI + 0.5) * stripes.length * 2)) % stripes.length;
      const shade = dx > 0.55 ? 0.22 : dx < -0.6 ? -0.25 : 0;
      const col = stripes[band];
      c.set(xx, yy, shade > 0 ? mix(col, "#6E5886", shade) : shade < 0 ? mix(col, "#FFFFFF", -shade) : col);
    }
  const by = Math.round(y + r * 1.15);
  c.line(x - r * 0.45, by, x - 3, by + 7, "#7A5C47");
  c.line(x + r * 0.45, by, x + 3, by + 7, "#7A5C47");
  c.rect(x - 3, by + 7, 7, 5, "#B08968");
  c.rect(x - 3, by + 7, 7, 1, "#D2B08A");
  c.rect(x + 2, by + 8, 2, 4, "#7A5C47");
}

/** Floating sky island: grassy top, rocky underside tapering to a point. */
function skyIsland(c: PixelCanvas, cx: number, cy: number, rx: number, depth: number, grass: Tones = ["#C9E8B0", "#A7D38F", "#7FB36F"]) {
  for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const k = Math.abs(x - cx) / rx;
    const under = Math.round(cy + depth * (1 - k) ** 1.4 + Math.sin(x * 1.7) * 1.2);
    for (let y = cy; y <= under; y++) {
      const t = (y - cy) / Math.max(1, depth);
      c.set(x, y, t * 16 > BAYER[y & 3][x & 3] + 6 ? "#9C8AA8" : x > cx + rx * 0.35 ? "#B9A8BF" : "#D2C3CF");
    }
    const top = cy - Math.round(2 * Math.sqrt(Math.max(0, 1 - k * k)));
    for (let y = top; y < cy + 2; y++) c.set(x, y, y === top ? grass[0] : y < cy + 1 ? grass[1] : grass[2]);
  }
}

/** A string of red paper lanterns sagging between two points, each with a warm glow. */
function lanternString(c: PixelCanvas, x0: number, x1: number, y: number, sag: number, step = 14) {
  const at = (x: number) => y + Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * sag;
  for (let x = x0; x <= x1; x++) c.set(x, at(x), "#5C4033");
  for (let x = x0 + step / 2; x < x1; x += step) {
    const ly = Math.round(at(x)) + 1;
    lightPool(c, x, ly + 4, 7, 6, "#FFB37A", 0.55);
    c.set(x, ly, "#37343A");
    c.rect(x - 2, ly + 1, 5, 1, "#37343A");
    c.rect(x - 3, ly + 2, 7, 5, "#E0483E");
    c.rect(x - 2, ly + 2, 2, 5, "#F27A62");
    c.rect(x + 2, ly + 2, 1, 5, "#A8302E");
    c.rect(x - 3, ly + 4, 7, 1, "#FFB37A");
    c.rect(x - 2, ly + 7, 5, 1, "#37343A");
    c.set(x, ly + 8, "#F2C94C");
  }
}

/** Snow-covered pine. */
function snowyPine(c: PixelCanvas, x: number, base: number, h: number) {
  const tones: Tones = ["#5E8C74", "#41705E", "#2F5649"];
  pine(c, x, base, h, tones);
  snowCaps(c, x - h / 2, base - h - 2, x + h / 2, base, (col) => (tones as readonly string[]).includes(col));
}

// ---------------------------------------------------------------------------------------------
// The left wing is always "Bờ hồ" (water in the foreground, where pond companions stand), the
// centre "Vườn hoa" and the right wing "Đồi cỏ" (open ground). LAKE_X / LAKE_Y keep the water
// under the pond slots of GardenDiorama.
// ---------------------------------------------------------------------------------------------
const LAKE_X = -64;
const LAKE_Y = 160;

// ---------------------------------------------------------------------------------------------
// 1. Đồng cỏ hoa anh đào
// ---------------------------------------------------------------------------------------------
function sakuraMeadow(c: PixelCanvas) {
  c.vgrad(0, 64, ["#BFDDF2", "#D3E7F6", "#E8EFF8", "#F8E9EF", "#FDF1EC"]);
  for (const [x, y, w] of [[-250, 22, 40], [-120, 14, 52], [60, 18, 46], [190, 12, 60], [280, 26, 34], [420, 16, 50], [560, 24, 44]] as const) cloud(c, x, y, w);
  c.hill(56, 5, 140, 0.6, ["#D4E8CF", "#C2DDBB", "#B1D2A9"], 80);
  c.hill(64, 4, 90, 2.1, ["#B9DBAE", "#A5CF98", "#93C487"], 96);
  c.vgrad(70, 160, ["#A8D59A", "#9CCD8E", "#8FC383", "#84B979"]);
  for (let x = c.x0; x < c.x1; x++) if (c.get(x, 70) === "#A8D59A") c.set(x, 70, "#BFE3B0");
  // Right wing: a rolling grassy hill.
  mound(c, 500, 78, 150, 120, ["#BFE3B0", "#A8D59A", "#9CCD8E"]);
  // Cobblestone path winding to the horizon.
  for (let y = 72; y < c.h; y++) {
    const k = (y - 72) / 88;
    const cx = 150 + Math.sin(y / 17) * 16 * k + k * 10;
    const half = 3 + k * 22;
    for (let x = Math.round(cx - half); x <= cx + half; x++) {
      const cell = ((Math.floor((x + (Math.floor(y / 5) % 2) * 3) / (4 + k * 5)) + Math.floor(y / (3 + k * 3))) & 1) === 0;
      const edge = Math.abs(x - cx) > half - 1;
      c.set(x, y, edge ? "#B3A58F" : (y % Math.round(3 + k * 3) === 0 || (x % Math.round(4 + k * 5)) === 0) ? "#C9BBA5" : cell ? "#ECE2D2" : "#E2D6C3");
    }
  }
  sakuraTree(c, -262, 120, 92, 0.5);
  sakuraTree(c, 26, 118, 96, 0.6);
  sakuraTree(c, 296, 122, 100, -0.6);
  sakuraTree(c, 540, 104, 90, -0.4);
  picketFence(c, -236, -150, 92, 13);
  picketFence(c, 40, 118, 92, 13);
  picketFence(c, 188, 262, 92, 13);
  picketFence(c, 360, 452, 96, 13);
  pond(c, 246, 132, 38, 13, ["#B9DCF0", "#8FC1E3", "#6FA6D2"], { lily: true });
  // Left wing: the lake with lilies, koi and a little wooden jetty.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#B9DCF0", "#8FC1E3", "#6FA6D2"], { lily: true, koi: true });
  reeds(c, -136, -118, 160, "#6E9E6B", "#B8DDA9", "#9C7A5B");
  c.rect(-24, 150, 30, 4, "#B08968");
  for (let x = -24; x < 6; x += 5) c.rect(x, 150, 1, 4, "#7A5C47");
  for (const x of [-22, -6, 4]) c.rect(x, 154, 2, 7, "#7A5C47");
  // Right wing: a picnic blanket and a wooden swing under the tree.
  for (let y = 0; y < 10; y++) for (let x = 0; x < 26; x++) c.set(410 + x + Math.round(y * 0.4), 136 + y, ((x >> 2) + (y >> 1)) % 2 ? "#F7C6D3" : "#FFFDF8");
  c.rect(560, 72, 1, 30, "#7A5C47");
  c.rect(572, 70, 1, 32, "#7A5C47");
  c.rect(558, 102, 17, 2, "#B08968");
  grassTufts(c, 74, 158, ["#7FB36F", "#B8DDA9", "#6E9E6B"], 520, (x, y) => !["#ECE2D2", "#E2D6C3", "#C9BBA5"].includes(c.get(x, y)) && !c.get(x, y).startsWith("#8F") && !c.get(x, y).startsWith("#B9"));
  flowers(c, 76, 156, ["#FFFFFF", "#F7A8B8", "#F6E2A6", "#C3A3E0", "#FBE3EA"], 160, (x, y) => ["#A8D59A", "#9CCD8E", "#8FC383", "#84B979"].includes(c.get(x, y)));
  petals(c, 60, 10, 150);
}

// ---------------------------------------------------------------------------------------------
// 2. Hoàng hôn bên hồ
// ---------------------------------------------------------------------------------------------
function sunsetLakeside(c: PixelCanvas) {
  c.vgrad(0, 66, ["#5E4E8E", "#8A68A8", "#C27FAE", "#EC9C9E", "#F7B98C", "#FBD69C"]);
  // Sun with a dithered glow ring.
  c.ditherFill(170, 30, 270, 70, "#FBD69C", "#FFE7B0", (x, y) => 1 - Math.hypot(x - 220, (y - 58) * 1.3) / 48, (x, y) => Math.hypot(x - 220, (y - 58) * 1.3) < 48 && y < 66);
  c.shaded(220, 58, 14, 14, ["#FFF6D2", "#FFE7A0", "#FFCF7A"]);
  for (const [x, y, w, t] of [[-240, 18, 56, 0], [-90, 30, 40, 1], [70, 22, 50, 0], [150, 36, 34, 1], [400, 20, 60, 0], [560, 34, 42, 1]] as const)
    cloud(c, x, y, w, t ? ["#F9CFB8", "#E7A3A8", "#B784A6"] : ["#F4C2C8", "#D99AB4", "#A97BA8"]);
  // Birds heading home.
  for (const [x, y] of [[-150, 24], [-142, 28], [330, 18], [338, 22], [346, 17]] as const) {
    c.set(x, y, "#4E3E68");
    c.set(x - 1, y - 1, "#4E3E68");
    c.set(x + 1, y - 1, "#4E3E68");
  }
  // Pine silhouette hills.
  c.hill(64, 6, 120, 1.2, ["#8A6E9A", "#7A6290", "#6E5886"], 72);
  for (let x = c.x0 + 4; x < c.x1; x += 9) pine(c, x + c.ri(-2, 2), c.ridgeAt(64, 6, 120, 1.2, x) + 3, c.ri(10, 18), ["#6E5886", "#5E4A78", "#4E3E68"]);
  c.hill(70, 3, 70, 0.3, ["#5A4870", "#4E3E66", "#44365C"], 74);
  // Lake reflecting the sky.
  c.vgrad(72, 122, ["#EAA89E", "#C98FAE", "#9C7CAE", "#7A6AA0", "#5E5890"]);
  for (let y = 74; y < 120; y += 2) {
    const k = (y - 72) / 50;
    const w = 26 - k * 10 + c.ri(-3, 3);
    const x = 220 - w / 2 + c.ri(-4, 4);
    c.rect(x, y, w, 1, k < 0.35 ? "#FFE7A0" : "#F7C98C");
    if (c.rand() < 0.6) c.rect(x + w + 3, y, c.ri(2, 6), 1, "#F2B48A");
  }
  for (let i = 0; i < 210; i++) c.rect(c.ri(c.x0, c.x1 - 4), c.ri(76, 120), c.ri(2, 6), 1, c.pick(["#F0B7B8", "#B897C2", "#8E80B8"]));
  // A rowboat drifting on the left.
  c.tri(-226, 96, -186, 96, -192, 102, "#7A5C47");
  c.tri(-226, 96, -220, 102, -192, 102, "#7A5C47");
  c.rect(-224, 95, 36, 1, "#B08968");
  c.rect(-206, 90, 1, 6, "#5C4033");
  // Warm shoreline grass.
  c.hill(124, 3, 80, 0.9, ["#D9C27A", "#C4AE64", "#A89A52"], 160);
  c.vgrad(132, 160, ["#C4AE64", "#B4A25A", "#9E9450"]);
  mound(c, 500, 104, 140, 132, ["#E3C87A", "#D9C27A", "#C4AE64"]);
  grassTufts(c, 124, 158, ["#E3C87A", "#A89A52", "#8E8A4E", "#F0D78E"], 420);
  // Cattails and golden reeds (left of the centre).
  reeds(c, 14, 94, 132);
  // Left wing: a sheltered inlet in the foreground.
  pond(c, LAKE_X, LAKE_Y, 58, 14, ["#C98FAE", "#9C7CAE", "#7A6AA0"], { lily: true });
  for (let y = LAKE_Y - 8; y < LAKE_Y + 10; y += 3) c.rect(LAKE_X + c.ri(-20, 10), y, c.ri(6, 14), 1, "#F7C98C");
  reeds(c, -150, -118, 164);
  reeds(c, -6, 14, 164);
  // Wooden dock with a tiny lantern, reaching into the right wing.
  const dy = 112;
  c.rect(232, dy, 112, 5, "#B08968");
  for (let x = 232; x < 344; x += 7) c.rect(x, dy, 1, 5, "#7A5C47");
  c.rect(232, dy + 5, 112, 1, "#5C4033");
  for (const x of [236, 262, 290, 314, 340]) c.rect(x, dy + 6, 3, 12, "#7A5C47");
  for (let x = 232; x < 344; x++) if (x % 3) c.set(x, dy + 19, "#F3B98E");
  c.rect(240, dy - 14, 2, 14, "#5C4033");
  c.rect(237, dy - 20, 8, 6, "#37343A");
  c.rect(238, dy - 19, 6, 4, "#FFD27A");
  c.set(240, dy - 18, "#FFF3C4");
  lightPool(c, 241, dy - 17, 12, 9, "#FFE3A0", 0.6);
  // Right wing: a cabin with lit windows on the warm hill.
  cottage(c, 520, 112, 30, 16, ["#E8C9A8", "#C9A47E"], ["#B07A6A", "#8A5A4E", "#6E4A40"], true);
  for (const x of [452, 470, 590, 606]) pine(c, x, 118 + c.ri(-2, 2), c.ri(16, 24), ["#6E5886", "#5E4A78", "#4E3E68"]);
}

// ---------------------------------------------------------------------------------------------
// 3. Vườn đêm đom đóm
// ---------------------------------------------------------------------------------------------
function starryNight(c: PixelCanvas) {
  c.vgrad(0, 84, ["#141230", "#1E1B42", "#2A2A5C", "#363C72", "#43508A"]);
  for (let i = 0; i < 510; i++) c.set(c.ri(c.x0, c.x1 - 1), c.ri(0, 70), c.pick(["#FFFFFF", "#FFF4C8", "#C9D4FF", "#8E96C8"]));
  for (let i = 0; i < 26; i++) {
    const x = c.ri(c.x0 + 10, c.x1 - 10);
    const y = c.ri(6, 56);
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] as const) c.set(x + dx, y + dy, dx || dy ? "#C9D4FF" : "#FFFFFF");
    c.set(x + 2, y, "#6E78B0");
    c.set(x - 2, y, "#6E78B0");
  }
  // A faint milky way across the wings.
  c.ditherFill(c.x0, 4, c.x1, 50, "#1E1B42", "#2E3266", (x, y) => 0.45 - Math.abs(y - 26 - Math.sin(x / 160) * 14) / 30, (x, y) => c.get(x, y) === "#1E1B42" || c.get(x, y) === "#141230");
  // Crescent moon with a soft halo.
  c.ditherFill(30, 4, 100, 58, "#1E1B42", "#3A3F78", (x, y) => 1 - Math.hypot(x - 64, y - 28) / 30, (x, y) => Math.hypot(x - 64, y - 28) < 30);
  c.shaded(64, 28, 13, 13, ["#FFFBE6", "#FFF1BE", "#EBD58C"]);
  c.oval(70, 24, 12, 12, "#2A2A5C");
  c.ditherFill(56, 14, 84, 44, "#2A2A5C", "#363C72", () => 0.3, (x, y) => c.get(x, y) === "#2A2A5C");
  // Layered forest.
  c.hill(72, 5, 100, 0.5, ["#22304E", "#1E2A46", "#1A253E"], 100);
  for (let x = c.x0; x < c.x1; x += 7) pine(c, x + c.ri(-2, 2), c.ridgeAt(72, 5, 100, 0.5, x) + 4, c.ri(16, 28), ["#263A58", "#1E2E4A", "#16223A"]);
  c.hill(88, 4, 70, 1.9, ["#25453F", "#1F3B37", "#1A322F"], 104);
  for (let x = c.x0 + 3; x < c.x1; x += 11) c.shaded(x, c.ridgeAt(88, 4, 70, 1.9, x) + 2, c.ri(6, 10), c.ri(4, 7), ["#2E5249", "#25453F", "#1A322F"]);
  c.vgrad(98, 160, ["#2F5246", "#2A4A40", "#244139", "#1F3A33"]);
  mound(c, 500, 102, 140, 130, ["#3E6B57", "#35604E", "#2F5246"]);
  grassTufts(c, 100, 158, ["#3E6B57", "#35604E", "#4C7A62"], 520);
  flowers(c, 104, 156, ["#C9D4FF", "#E8D8FF", "#FFF4C8"], 60);
  // Left wing: a moonlit pond with the moon's reflection.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#2E4A78", "#24406A", "#1C3058"], { lily: true });
  for (let y = LAKE_Y - 8; y < LAKE_Y + 10; y += 2) c.rect(LAKE_X - 30 + c.ri(-3, 3), y, c.ri(4, 9), 1, "#FFF1BE");
  reeds(c, -140, -118, 160, "#2E5249", "#3E6B57", "#1A322F");
  roundTree(c, -250, 128, 70, ["#2E5249", "#25453F", "#1A322F"]);
  // Stone lanterns with warm light pools.
  for (const [x, base] of [[-176, 146], [70, 132], [252, 140], [400, 140]] as const) {
    lightPool(c, x, base - 2, 34, 12, "#E9C46A", 0.7);
    lightPool(c, x, base - 22, 16, 14, "#FFD27A", 0.5);
    stoneLantern(c, x, base, true);
  }
  // Path of stepping stones between them, carried into the right wing.
  for (let i = 0; i < 14; i++) c.shaded(110 + i * 20, 146 - Math.sin(i / 2) * 6, 6, 2.5, ["#7D8AA8", "#5E6A86", "#45506A"]);
  // Right wing: a little house with a lit window on the hill.
  cottage(c, 540, 118, 30, 16, ["#6E7A9C", "#56607E"], ["#4E5878", "#3A4260", "#2C3350"], true);
  // Fireflies.
  for (let i = 0; i < 140; i++) {
    const x = c.ri(c.x0 + 4, c.x1 - 4);
    const y = c.ri(60, 170);
    c.tint(x - 1, y, "#E9C46A", 0.35);
    c.tint(x + 1, y, "#E9C46A", 0.35);
    c.tint(x, y - 1, "#E9C46A", 0.35);
    c.tint(x, y + 1, "#E9C46A", 0.35);
    c.set(x, y, c.pick(["#FFE57A", "#FFF3B0", "#F5D35A"]));
  }
}

// ---------------------------------------------------------------------------------------------
// 4. Sân vườn trà đạo Kyoto
// ---------------------------------------------------------------------------------------------
function zenCourtyard(c: PixelCanvas) {
  c.vgrad(0, 50, ["#DCEBE2", "#E8F0E6", "#F3F2E4"]);
  // Bamboo grove: stalks with nodes and leaf sprigs.
  const stalk = (x: number, w: number, tones: Tones, bottom: number) => {
    for (let y = 0; y < bottom; y++) {
      for (let i = 0; i < w; i++) c.set(x + i, y, i === 0 ? tones[0] : i === w - 1 ? tones[2] : tones[1]);
      if ((y + x) % 15 === 0) {
        for (let i = -1; i <= w; i++) c.set(x + i, y, tones[2]);
        c.set(x + w, y + 1, tones[2]);
      }
    }
  };
  for (let i = 0; i < 78; i++) stalk(c.ri(c.x0, c.x1 - 4), 3, ["#B7D3A8", "#9CC596", "#7FAF76"], 66);
  for (let i = 0; i < 54; i++) stalk(c.ri(c.x0, c.x1 - 6), 4, ["#A7CF95", "#7FAF76", "#5E8C61"], 66);
  for (let i = 0; i < 420; i++) {
    const x = c.ri(c.x0, c.x1 - 2);
    const y = c.ri(2, 56);
    const dir = c.rand() < 0.5 ? -1 : 1;
    const col = c.pick(["#7FAF76", "#9CC596", "#5E8C61", "#B7D3A8"]);
    for (let k = 0; k < 5; k++) c.set(x + dir * k, y + Math.floor(k / 2), col);
    c.set(x + dir * 2, y + 2, col);
  }
  // Plaster wall with a dark tiled cap.
  const W = c.x1 - c.x0;
  c.rect(c.x0, 52, W, 3, "#5A5560");
  for (let x = c.x0; x < c.x1; x += 4) c.set(x, 51, "#6E6874");
  c.rect(c.x0, 55, W, 9, "#EFE7D6");
  c.rect(c.x0, 63, W, 1, "#D3C8B2");
  // Raked white sand with ripples.
  c.rect(c.x0, 64, W, c.h - 64, "#F3EDE0");
  for (let y = 66; y < c.h; y += 3) for (let x = c.x0; x < c.x1; x++) if ((x + Math.round(Math.sin(x / 9 + y) * 1.5)) % 2 === 0) c.set(x, y + Math.round(Math.sin(x / 14) * 1), "#E1D7C4");
  // Right wing: a mossy hill garden.
  mound(c, 520, 92, 130, c.h + 20, ["#A7D38F", "#8FC383", "#7FB36F"]);
  c.speckle(390, 92, 260, 58, ["#B7D3A8", "#6E9E6B"], 260, (x, y) => ["#8FC383", "#7FB36F"].includes(c.get(x, y)));
  // Rocks with moss islands and concentric rakes.
  for (const [x, y, r] of [[52, 98, 12], [130, 120, 8], [-220, 110, 10]] as const) {
    for (let k = 1; k <= 3; k++)
      for (let a = 0; a < Math.PI * 2; a += 0.05) {
        c.set(x + Math.cos(a) * (r + 5 * k), y + Math.sin(a) * (r * 0.5 + 2.5 * k), "#F3EDE0");
        c.set(x + Math.cos(a) * (r + 5 * k), y + Math.sin(a) * (r * 0.5 + 2.5 * k) + 1, "#DACFB9");
      }
    c.shaded(x, y + 2, r + 3, r * 0.45 + 2, ["#A7D38F", "#7FB36F", "#5E8C61"]);
    c.shaded(x, y - 2, r, r * 0.6, ["#BDB8B0", "#94908A", "#6E6A66"]);
    c.speckle(x - r, y - r, r * 2, r, ["#8FB289", "#A7D38F"], r * 2, (px, py) => ["#BDB8B0", "#94908A"].includes(c.get(px, py)));
  }
  stoneLantern(c, 98, 96, false, true);
  // Left wing: red maple, a stone water basin and the big koi pond.
  roundTree(c, -270, 112, 72, ["#F4A07A", "#E0624A", "#B8443A"]);
  c.shaded(-160, 132, 9, 5, ["#BDB8B0", "#94908A", "#6E6A66"]);
  c.oval(-160, 130, 5, 2, "#7FB8C9");
  c.rect(-170, 122, 14, 1, "#7FAF76");
  c.rect(-157, 122, 1, 8, "#7FAF76");
  pond(c, LAKE_X, LAKE_Y, 60, 15, ["#A8D7DF", "#7FB8C9", "#5C98AE"], { koi: true, lotus: true });
  // Koi pond with stepping stones and a vermilion bridge.
  pond(c, 248, 132, 60, 18, ["#A8D7DF", "#7FB8C9", "#5C98AE"], { koi: true, lotus: true });
  for (let i = 0; i < 5; i++) c.shaded(150 + i * 14, 150 - i * 3, 5, 2.2, ["#CFCAC2", "#A19C95", "#77726C"]);
  const bx0 = 198;
  const bx1 = 300;
  const arch = (x: number) => 130 - Math.sin(((x - bx0) / (bx1 - bx0)) * Math.PI) * 16;
  for (let x = bx0; x <= bx1; x++) {
    const y = arch(x);
    c.rect(x, y, 1, 3, "#D9603F");
    c.set(x, y, "#EE8A66");
    c.set(x, y + 3, "#9E3F2E");
    c.set(x, y - 9, "#D9603F");
    c.set(x, y - 10, "#EE8A66");
    if ((x - bx0) % 6 === 0) c.rect(x, y - 9, 1, 9, "#C8553D");
  }
  for (const x of [bx0 + 2, bx1 - 2]) c.rect(x, arch(x) + 3, 2, 8, "#9E3F2E");
  // Right wing: a tea house with an engawa veranda.
  const tx = 470;
  c.rect(tx - 40, 72, 80, 26, "#F6EFE0");
  for (let x = tx - 40; x < tx + 40; x += 10) c.rect(x, 72, 1, 26, "#8A6A55");
  for (let y = 78; y < 98; y += 6) c.rect(tx - 40, y, 80, 1, "#CDBFAA");
  c.rect(tx - 46, 98, 92, 4, "#B08968");
  c.rect(tx - 46, 102, 92, 1, "#7A5C47");
  for (const x of [tx - 44, tx - 10, tx + 24, tx + 42]) c.rect(x, 103, 3, 8, "#7A5C47");
  c.tri(tx - 54, 72, tx + 54, 72, tx, 52, "#5A5560");
  c.rect(tx - 54, 70, 108, 3, "#4A4650");
  for (let y = 56; y < 70; y += 3) c.line(tx - (y - 52) * 2.7, y, tx + (y - 52) * 2.7, y, "#6E6874");
  stoneLantern(c, 392, 128, false, true);
  pine(c, 604, 120, 34, ["#7FAF76", "#5E8C61", "#3F6B4B"]);
}

// ---------------------------------------------------------------------------------------------
// 5. Bờ biển san hô
// ---------------------------------------------------------------------------------------------
function coralCove(c: PixelCanvas) {
  c.vgrad(0, 52, ["#9FD6EE", "#BDE4F2", "#DDF2F6", "#EEF8F6"]);
  for (const [x, y, w] of [[-230, 20, 50], [-80, 12, 40], [70, 18, 40], [230, 12, 56], [420, 22, 46], [580, 14, 52]] as const) cloud(c, x, y, w);
  // Seagulls.
  for (const [x, y] of [[-170, 30], [-160, 26], [380, 34], [520, 28]] as const) {
    c.set(x, y, "#6E7A7C");
    c.set(x - 1, y - 1, "#6E7A7C");
    c.set(x + 1, y - 1, "#6E7A7C");
    c.set(x - 2, y - 1, "#6E7A7C");
    c.set(x + 2, y - 1, "#6E7A7C");
  }
  // Ocean: turquoise to cerulean, foam crests.
  c.vgrad(52, 104, ["#3F8FC0", "#4A9CC4", "#5FB3CF", "#7FC8D8", "#9ED9D8"]);
  for (let y = 56; y < 100; y += 5) {
    const off = c.ri(0, 12);
    for (let x = c.x0 + off; x < c.x1; x += c.ri(14, 24)) {
      const w = c.ri(4, 9);
      for (let i = 0; i < w; i++) c.set(x + i, y - Math.round(Math.sin((i / w) * Math.PI) * 1.5), i % 3 ? "#FFFFFF" : "#DFF3F5");
    }
  }
  // A small sailboat far out.
  c.tri(-200, 62, -186, 62, -190, 66, "#B08968");
  c.tri(-194, 44, -194, 61, -182, 61, "#FFFDF8");
  c.tri(-196, 48, -196, 61, -204, 61, "#F7C6D3");
  // Coral reef in the shallows.
  for (let i = 0; i < 36; i++) {
    const x = c.ri(c.x0 + 10, c.x1 - 10);
    const base = c.ri(98, 104);
    const col = c.pick(["#F29B9B", "#E77A8A", "#F5B77F", "#F7A8B8"]);
    for (let b = 0; b < 4; b++) {
      const dx = c.ri(-5, 5);
      c.line(x, base, x + dx, base - c.ri(4, 9), col);
      c.set(x + dx, base - 9, "#FFD2D2");
    }
  }
  // Shore foam.
  for (let x = c.x0; x < c.x1; x++) {
    const y = 104 + Math.round(Math.sin(x / 13) * 2);
    c.set(x, y, "#FFFFFF");
    if (x % 3) c.set(x, y + 1, "#E7F6F4");
  }
  c.vgrad(106, 160, ["#F7E6C0", "#F3DDB0", "#EDD3A2", "#E5C893"]);
  for (let x = c.x0; x < c.x1; x++) c.set(x, 106 + Math.round(Math.sin(x / 13) * 2), "#D9C9A4");
  c.speckle(c.x0, 108, c.x1 - c.x0, c.h - 108, ["#E5C893", "#FFF0CF", "#D9B57E", "#F7E6C0"], 3200);
  // Right wing: grassy dunes.
  mound(c, 500, 98, 150, c.h + 30, ["#CFE3A0", "#B9D48A", "#9FC07A"]);
  for (let i = 0; i < 90; i++) {
    const x = c.ri(360, 640);
    const y = c.ri(100, 138);
    if (!["#B9D48A", "#9FC07A", "#CFE3A0"].includes(c.get(x, y))) continue;
    c.line(x, y, x + c.ri(-2, 2), y - c.ri(4, 8), c.pick(["#7FA66E", "#9FC07A", "#6E9662"]));
  }
  // Palms.
  const palm = (x: number, base: number, lean: number) => {
    const top: [number, number] = [x + lean * 22, base - 70];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const px = x + lean * 22 * t * t;
      const py = base - 70 * t;
      for (let k = -2; k <= 2; k++) c.set(px + k, py, k === -2 ? "#D2B08A" : k === 2 ? "#7A5C47" : "#B08968");
      if (i % 3 === 0) c.rect(px - 2, py, 5, 1, "#8A6A55");
    }
    for (let a = -2.9; a <= -0.2; a += 0.38) {
      for (let r = 0; r < 30; r++) {
        const droop = (r / 30) ** 2 * 14;
        const lx = top[0] + Math.cos(a) * r;
        const ly = top[1] + Math.sin(a) * r * 0.55 + droop;
        c.set(lx, ly, r > 22 ? "#4E8C52" : "#6FAE6A");
        if (r % 3 === 0) {
          c.set(lx, ly + 1, "#9CCB86");
          c.set(lx, ly + 2, "#4E8C52");
        }
      }
    }
    for (const [dx, dy] of [[-2, 3], [2, 4], [0, 5]] as const) c.shaded(top[0] + dx, top[1] + dy, 2, 2, ["#B08968", "#7A5C47", "#5C4033"]);
  };
  palm(-286, 150, 0.7);
  palm(26, 150, 0.8);
  palm(296, 154, -0.9);
  palm(614, 140, -0.8);
  // Left wing: a turquoise tide pool among rocks.
  pond(c, LAKE_X, LAKE_Y, 58, 14, ["#9ED9D8", "#5FB3CF", "#3F8FC0"], {});
  for (const [x, y, r] of [[-130, 152, 7], [-118, 162, 5], [-2, 166, 6], [-40, 144, 4]] as const) c.shaded(x, y, r, r * 0.7, ["#CFCAC2", "#A19C95", "#77726C"]);
  // Right wing: a straw beach hut and a striped umbrella.
  const hx = 520;
  c.rect(hx - 18, 108, 36, 20, "#E8C9A8");
  c.rect(hx + 14, 108, 4, 20, "#C9A47E");
  for (let x = hx - 18; x < hx + 18; x += 4) c.rect(x, 108, 1, 20, "#C9A47E");
  c.rect(hx - 5, 116, 10, 12, "#7A5C47");
  c.tri(hx - 26, 108, hx + 26, 108, hx, 90, "#E3C87A");
  for (let y = 94; y < 108; y += 3) c.line(hx - (y - 90) * 1.45, y, hx + (y - 90) * 1.45, y, "#C4AE64");
  c.rect(420, 112, 1, 26, "#7A5C47");
  for (let i = -16; i <= 16; i++) {
    const y = 112 - Math.round(Math.sqrt(256 - i * i) * 0.45);
    c.line(420, 104, 420 + i, y, Math.floor((i + 16) / 5) % 2 ? "#F7A8B8" : "#FFFDF8");
  }
  // Seashells and a starfish.
  for (const [x, y, col] of [[110, 132, "#F7C6D3"], [170, 146, "#FFF4E0"], [214, 128, "#F5B77F"], [250, 148, "#F7C6D3"], [-200, 140, "#FFF4E0"], [400, 152, "#F5B77F"]] as const) {
    c.shaded(x, y, 3, 2.4, ["#FFFFFF", col, "#D9A7A0"]);
    c.set(x - 1, y, "#D9A7A0");
    c.set(x + 1, y, "#D9A7A0");
    c.set(x, y + 2, "#B98A80");
  }
  for (const [sx, sy] of [[150, 120], [-240, 160]] as const) {
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
      c.line(sx, sy, sx + Math.cos(a) * 4, sy + Math.sin(a) * 4, "#E08E45");
    }
    c.set(sx, sy, "#F5B77F");
  }
}

// ---------------------------------------------------------------------------------------------
// 6. Khu rừng nấm cổ tích
// ---------------------------------------------------------------------------------------------
function mushroomForest(c: PixelCanvas) {
  c.vgrad(0, 100, ["#5E8C61", "#77A37A", "#93BC8F", "#A9CCA0", "#B9D6AE"]);
  // Canopy.
  for (let i = 0; i < 210; i++) c.shaded(c.ri(c.x0 - 10, c.x1 + 10), c.ri(-6, 26), c.ri(10, 22), c.ri(6, 12), ["#6E9E6B", "#4E7E55", "#3F6B4B"]);
  c.speckle(c.x0, 0, c.x1 - c.x0, 34, ["#8FB289", "#A7D38F", "#3F6B4B"], 1500, (x, y) => ["#6E9E6B", "#4E7E55", "#3F6B4B"].includes(c.get(x, y)));
  // Distant trunks.
  for (let i = 0; i < 27; i++) {
    const x = c.ri(c.x0, c.x1 - 8);
    c.rect(x, 20, c.ri(4, 7), 80, c.pick(["#8DA889", "#7E9C7C"]));
  }
  // Ground and winding brook.
  c.vgrad(96, 160, ["#8DBA7C", "#7FA66E", "#6E9662", "#61895A"]);
  mound(c, 500, 104, 140, 140, ["#9CC88A", "#8DBA7C", "#7FA66E"]);
  for (let y = 96; y < c.h; y++) {
    const k = (y - 96) / 64;
    const cx = 175 + Math.sin(y / 12) * 14 + k * 60;
    const half = 2 + k * 13;
    for (let x = Math.round(cx - half); x <= cx + half; x++) c.set(x, y, Math.abs(x - cx) > half - 1.2 ? "#5C98AE" : (x + y) % 7 === 0 ? "#FFFFFF" : y % 4 === 0 && x % 3 === 0 ? "#B9E1EE" : "#8FC8DF");
    if (y % 5 === 0) {
      c.shaded(cx - half - 2, y, 2, 1.4, ["#C9C5BE", "#A19C95", "#77726C"]);
      c.shaded(cx + half + 2, y + 2, 2, 1.4, ["#C9C5BE", "#A19C95", "#77726C"]);
    }
  }
  // Left wing: a clear forest pool fed by a tiny spring.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#B9E1EE", "#8FC8DF", "#5C98AE"], { lily: true });
  // Sunbeams through the canopy.
  for (const bx of [-250, -140, 70, 150, 240, 400, 520]) for (let y = 20; y < 150; y++) for (let w = 0; w < 14; w++) if ((w + y) % 2 === 0) c.tint(bx + w + (y - 20) * 0.45, y, "#FFF6D2", 0.22);
  // Mossy ancient trunks.
  for (const [x, w] of [[-300, 18], [-196, 14], [18, 16], [112, 12], [292, 20], [440, 14], [612, 18]] as const) {
    for (let y = 12; y < 112; y++) for (let i = 0; i < w; i++) c.set(x + i, y, i < 3 ? "#9C7A5B" : i > w - 4 ? "#5C4033" : "#7A5C47");
    for (let i = 0; i < 40; i++) c.rect(x + c.ri(2, w - 3), c.ri(14, 108), 1, c.ri(2, 5), "#5C4033");
    c.speckle(x - 2, 60, w + 4, 52, ["#8FB289", "#A7D38F", "#6E9E6B"], 90, (px, py) => ["#9C7A5B", "#7A5C47", "#5C4033"].includes(c.get(px, py)));
    c.shaded(x + w / 2, 113, w * 0.8, 3, ["#7FAF76", "#5E8C61", "#3F6B4B"]);
  }
  // A fallen mossy log by the pool.
  c.rect(-180, 140, 50, 8, "#7A5C47");
  c.rect(-180, 140, 50, 2, "#9C7A5B");
  c.oval(-180, 144, 3, 4, "#C9A47E");
  c.speckle(-178, 138, 48, 4, ["#8FB289", "#A7D38F"], 40);
  // Giant spotted mushrooms.
  const shroom = (x: number, base: number, s: number) => {
    c.rect(x - 2 * s, base - 9 * s, 4 * s, 9 * s, "#F5EBDD");
    c.rect(x + s, base - 9 * s, s, 9 * s, "#DCCBB5");
    c.rect(x - 2 * s, base - 9 * s, 1, 9 * s, "#FFF8EE");
    c.shaded(x, base - 9 * s, 7 * s, 3.5 * s, ["#EE7C6F", "#D9534F", "#A83A3A"], "#37343A");
    for (let y = base - 9 * s; y < base - 8 * s; y++) for (let i = -6 * s; i <= 6 * s; i++) c.set(x + i, y + 1, "#FFF4E0");
    for (let i = 0; i < 5 * s; i++) {
      const sx = x + c.ri(-5 * s, 5 * s);
      const sy = base - 9 * s - c.ri(1, Math.round(3 * s));
      if (c.get(sx, sy) !== "#37343A") {
        c.set(sx, sy, "#FFF4E0");
        c.set(sx + 1, sy, "#FFF4E0");
      }
    }
  };
  shroom(-250, 132, 1.8);
  shroom(60, 132, 2.2);
  shroom(82, 138, 1.3);
  shroom(250, 128, 2.6);
  shroom(226, 142, 1.4);
  shroom(140, 112, 1);
  shroom(590, 134, 1.6);
  // Right wing: a mushroom cottage with a round door and a glowing window.
  shroom(510, 124, 3.4);
  c.rect(506, 108, 8, 16, "#9C7A5B");
  c.oval(510, 108, 4, 3, "#9C7A5B");
  c.set(512, 116, "#F6E2A6");
  c.rect(496, 100, 5, 5, "#FFD27A");
  c.rect(498, 100, 1, 5, "#7A5C47");
  // Ferns.
  const fern = (x: number, base: number) => {
    for (const dir of [-1, 1])
      for (let f = 0; f < 3; f++) {
        const len = 12 - f * 2;
        for (let r = 0; r < len; r++) {
          const fx = x + dir * r;
          const fy = base - f * 3 - Math.sin((r / len) * Math.PI) * 6;
          c.set(fx, fy, "#5E8C61");
          if (r % 2 === 0) c.set(fx, fy - 1, "#8FB289");
        }
      }
  };
  for (const [x, y] of [[-280, 158], [-150, 128], [36, 150], [104, 154], [200, 150], [282, 152], [160, 122], [380, 150], [460, 160], [560, 150], [626, 166]] as const) fern(x, y);
  grassTufts(c, 100, 158, ["#5E8C61", "#8FB289", "#4E7E55"], 380, (x, y) => !c.get(x, y).startsWith("#8F") || c.get(x, y) === "#8FB289");
  flowers(c, 104, 156, ["#FFF4E0", "#F7C6D3", "#F6E2A6"], 50);
}

// ---------------------------------------------------------------------------------------------
// 7. Nhà kính thực vật
// ---------------------------------------------------------------------------------------------
function greenhouse(c: PixelCanvas) {
  const iron = "#4F5A5C";
  const W = c.x1 - c.x0;
  // Glass, lighter toward the top: three arched bays side by side.
  c.vgrad(0, 86, ["#F3FAFA", "#E4F3F5", "#D2EBEF", "#C4E3E8"]);
  const roof = (x: number) => Math.round(26 - Math.sin((((x % 320) + 320) % 320 / 320) * Math.PI) * 22);
  for (let x = c.x0; x < c.x1; x++) {
    const y = roof(x);
    c.set(x, y, iron);
    c.set(x, y + 1, "#6E7A7C");
    for (let yy = 0; yy < y; yy++) c.set(x, yy, (x + yy) % 2 ? "#EAF6F7" : "#DCEFF2");
  }
  for (let x = c.x0; x <= c.x1; x += 32) c.rect(x, 0, 2, 86, iron);
  for (const x of [0, 320]) c.rect(x - 1, 0, 4, 86, iron);
  for (let y = 30; y < 86; y += 18) c.rect(c.x0, y, W, 1, "#6E7A7C");
  for (let x = c.x0 + 16; x < c.x1; x += 32) c.rect(x, 26, 1, 60, "#8E9A9C");
  // Sun glints and rays.
  for (let i = 0; i < 120; i++) c.set(c.ri(c.x0, c.x1 - 1), c.ri(28, 84), "#FFFFFF");
  for (const bx of [-260, -120, 40, 160, 250, 400, 540]) for (let y = 8; y < 150; y++) for (let w = 0; w < 10; w++) if ((w + y) % 2 === 0) c.tint(bx + w + (y - 8) * 0.35, y, "#FFF6D2", 0.18);
  // Back bed of lush foliage.
  for (let i = 0; i < 120; i++) c.shaded(c.ri(c.x0, c.x1), c.ri(66, 84), c.ri(6, 12), c.ri(4, 8), c.pick([LEAF_GREEN, ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
  c.speckle(c.x0, 58, W, 30, ["#F7A8B8", "#FFFFFF", "#F6E2A6", "#C3A3E0"], 210, (x, y) => ["#7FB36F", "#6FAE6A", "#A7D38F", "#9CCB86"].includes(c.get(x, y)));
  // Tiled floor with sunlit patches.
  for (let y = 88; y < c.h; y++) {
    const k = (y - 88) / 72;
    const size = Math.round(6 + Math.min(1, k) * 10);
    for (let x = c.x0; x < c.x1; x++) {
      const tx = Math.floor((x - 160) / size + 1000);
      const ty = Math.floor((y - 88) / (size * 0.6));
      const grout = (x - 160 + 1000 * size) % size === 0 || (y - 88) % Math.max(2, Math.round(size * 0.6)) === 0;
      c.set(x, y, grout ? "#CDBFAA" : (tx + ty) % 2 ? "#EFE6D8" : "#E3D5C1");
    }
  }
  c.rect(c.x0, 86, W, 2, "#B9AB95");
  for (const [x, y] of [[-200, 130], [90, 120], [230, 132], [480, 128]] as const) lightPool(c, x, y, 40, 12, "#FFF6D2", 0.6);
  // Left wing: a tiled reflecting pool with a little fountain.
  pond(c, LAKE_X, LAKE_Y, 58, 14, ["#C4E3E8", "#8FC8DF", "#5C98AE"], { lily: true });
  c.rect(LAKE_X - 2, LAKE_Y - 16, 5, 14, "#E6E2DA");
  c.rect(LAKE_X - 6, LAKE_Y - 18, 13, 3, "#BDB6AE");
  for (let i = 0; i < 18; i++) {
    const a = (i / 17) * Math.PI;
    c.set(LAKE_X - Math.cos(a) * 10, LAKE_Y - 20 - Math.sin(a) * 9, "#B9E1EE");
    c.set(LAKE_X - Math.cos(a) * 6, LAKE_Y - 21 - Math.sin(a) * 12, "#FFFFFF");
  }
  // Potting shelves with terracotta planters.
  const shelf = (x0: number, x1: number, y: number) => {
    c.rect(x0, y, x1 - x0, 3, "#B08968");
    c.rect(x0, y + 3, x1 - x0, 1, "#7A5C47");
    c.rect(x0 + 2, y + 4, 2, 30, "#9C7A5B");
    c.rect(x1 - 4, y + 4, 2, 30, "#9C7A5B");
    for (let x = x0 + 6; x < x1 - 8; x += 13) {
      c.rect(x, y - 7, 9, 7, "#E07A5F");
      c.rect(x - 1, y - 8, 11, 2, "#F09A80");
      c.rect(x + 7, y - 7, 2, 7, "#B85C45");
      c.shaded(x + 4, y - 12, c.ri(4, 6), c.ri(3, 5), c.pick([LEAF_GREEN, ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
      if (c.rand() < 0.6) {
        const col = c.pick(["#F7A8B8", "#F6E2A6", "#C3A3E0", "#FFFFFF"]);
        c.set(x + 3, y - 15, col);
        c.set(x + 5, y - 14, col);
      }
    }
  };
  shelf(-300, -200, 100);
  shelf(6, 92, 96);
  shelf(6, 92, 122);
  shelf(230, 316, 100);
  shelf(230, 316, 126);
  // Hanging flower baskets.
  for (const x of [-250, -70, 70, 160, 250, 390, 560]) {
    c.line(x - 6, roof(x - 6) + 2, x, 44, "#8A6A55");
    c.line(x + 6, roof(x + 6) + 2, x, 44, "#8A6A55");
    c.shaded(x, 50, 9, 4, ["#C9A47E", "#B08968", "#7A5C47"], "#5C4033");
    c.shaded(x, 46, 9, 3, LEAF_GREEN);
    for (let i = 0; i < 6; i++) {
      const vx = x - 8 + i * 3;
      for (let k = 0; k < c.ri(4, 12); k++) c.set(vx, 52 + k, k % 3 === 0 ? "#9CCB86" : "#5E8C61");
    }
    c.speckle(x - 9, 43, 18, 6, ["#F7A8B8", "#F6E2A6", "#FFFFFF", "#E77A8A"], 14);
  }
  // Right wing: a raised lawn bed with a potted lemon tree and a bench.
  mound(c, 500, 112, 130, 150, ["#B8DDA9", "#9CCD8E", "#8FC383"]);
  c.rect(370, 146, 260, 4, "#B08968");
  c.rect(370, 150, 260, 1, "#7A5C47");
  flowers(c, 114, 144, ["#F7A8B8", "#FFFFFF", "#F6E2A6"], 18, (x, y) => x > 380 && x < 620 && ["#9CCD8E", "#8FC383"].includes(c.get(x, y)));
  roundTree(c, 560, 120, 46, LEAF_GREEN, ["#F2C94C", "#F6E2A6"]);
  c.rect(430, 118, 30, 2, "#B08968");
  c.rect(430, 110, 30, 2, "#B08968");
  for (const x of [432, 456]) c.rect(x, 110, 2, 14, "#7A5C47");
  // Big potted plants in front.
  for (const [x, s] of [[-180, 1.1], [150, 1.2], [196, 1], [410, 1.1]] as const) {
    c.rect(x - 8 * s, 140, 16 * s, 12, "#E07A5F");
    c.rect(x - 9 * s, 138, 18 * s, 3, "#F09A80");
    c.rect(x + 5 * s, 141, 3 * s, 11, "#B85C45");
    for (let i = 0; i < 9; i++) c.shaded(x + c.ri(-12, 12) * s, 134 - c.ri(0, 18) * s, 5 * s, 3 * s, c.pick([LEAF_GREEN, ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
  }
}

// ---------------------------------------------------------------------------------------------
// 8. Thảo nguyên cối xay gió
// ---------------------------------------------------------------------------------------------
function windmill(c: PixelCanvas, wx: number, wb: number, s = 1, angle = 0.5) {
  c.tri(wx - 11 * s, wb, wx + 11 * s, wb, wx - 6 * s, wb - 40 * s, "#F2E6D0");
  c.tri(wx - 6 * s, wb - 40 * s, wx + 11 * s, wb, wx + 6 * s, wb - 40 * s, "#F2E6D0");
  c.tri(wx + 2 * s, wb - 40 * s, wx + 11 * s, wb, wx + 6 * s, wb - 40 * s, "#DCCBB5");
  c.rect(wx - 3 * s, wb - 10 * s, 6 * s, 10 * s, "#9C7A5B");
  c.rect(wx - 2 * s, wb - 26 * s, 4 * s, 4 * s, "#8FC1E3");
  c.tri(wx - 9 * s, wb - 40 * s, wx + 9 * s, wb - 40 * s, wx, wb - 50 * s, "#9C7A5B");
  const hubX = wx;
  const hubY = wb - 43 * s;
  for (const a of [angle, angle + Math.PI / 2, angle + Math.PI, angle + (3 * Math.PI) / 2]) {
    const ex = hubX + Math.cos(a) * 30 * s;
    const ey = hubY + Math.sin(a) * 30 * s;
    c.line(hubX, hubY, ex, ey, "#7A5C47", 2);
    const px = Math.cos(a + Math.PI / 2) * 6 * s;
    const py = Math.sin(a + Math.PI / 2) * 6 * s;
    for (let t = 0.3; t <= 1; t += 0.02) {
      const sx = hubX + Math.cos(a) * 30 * s * t;
      const sy = hubY + Math.sin(a) * 30 * s * t;
      c.line(sx, sy, sx + px, sy + py, Math.round(t * 50) % 4 === 0 ? "#B08968" : "#FFFDF8");
    }
  }
  c.shaded(hubX, hubY, 2, 2, ["#B08968", "#7A5C47", "#5C4033"]);
}

function windmillHills(c: PixelCanvas) {
  c.vgrad(0, 70, ["#8CC6EA", "#A6D3EE", "#C4E2F4", "#DDEEF7", "#EEF6F8"]);
  for (const [x, y, w] of [[-250, 16, 50], [-110, 26, 60], [54, 20, 64], [170, 10, 40], [262, 28, 70], [430, 14, 56], [590, 24, 48]] as const) cloud(c, x, y, w);
  c.hill(58, 6, 150, 0.2, ["#B6DDAA", "#A3D296", "#92C686"], 90);
  c.hill(70, 8, 110, 1.6, ["#9CCB94", "#86BE80", "#74B072"], 110);
  // Cottage, barn and windmills on the ridge.
  const ridge = (x: number) => c.ridgeAt(70, 8, 110, 1.6, x);
  cottage(c, 92, ridge(92) + 4, 24, 14, ["#FFF4E0", "#E8D9BE"], ["#E07A5F", "#C8553D", "#B4483A"]);
  // Red barn (left wing).
  const bx = -220;
  const bb = ridge(bx) + 6;
  c.rect(bx - 16, bb - 18, 32, 18, "#C8553D");
  c.rect(bx + 12, bb - 18, 4, 18, "#9E3F2E");
  for (let x = bx - 16; x < bx + 16; x += 4) c.rect(x, bb - 18, 1, 18, "#B4483A");
  c.tri(bx - 19, bb - 18, bx + 19, bb - 18, bx, bb - 30, "#8A6A55");
  c.line(bx - 19, bb - 18, bx, bb - 30, "#B08968");
  c.rect(bx - 6, bb - 12, 12, 12, "#FFFDF8");
  c.line(bx - 6, bb - 12, bx + 6, bb, "#FFFDF8");
  c.rect(bx - 5, bb - 11, 10, 10, "#9E3F2E");
  c.line(bx - 5, bb - 11, bx + 4, bb - 1, "#FFFDF8");
  c.line(bx + 4, bb - 11, bx - 5, bb - 1, "#FFFDF8");
  windmill(c, 222, ridge(222) + 6);
  windmill(c, 520, ridge(520) + 8, 0.8, 1.1);
  c.hill(98, 5, 90, 2.6, ["#7DBA7A", "#6CAE6C", "#5FA866"], 160);
  // White fence across the field.
  for (let x = c.x0; x < c.x1; x += 8) {
    const y = c.ridgeAt(98, 5, 90, 2.6, x) + 6;
    c.rect(x, y - 9, 2, 10, "#FFFDF8");
    c.set(x + 1, y - 9, "#E4DDD6");
    c.rect(x, y - 6, 8, 1, "#FFFDF8");
    c.rect(x, y - 3, 8, 1, "#E4DDD6");
  }
  // Tulip rows in perspective (centre), open meadow on the wings.
  const colors = ["#E35D6A", "#F2C94C", "#F7A8B8", "#B48AD8", "#FFFFFF"];
  for (let row = 0; row < 7; row++) {
    const y = 112 + row * 7 + row * row;
    const gap = 5 + row * 2;
    const col = colors[row % colors.length];
    for (let x = (row * 3) % gap; x < 320; x += gap) {
      const s = row > 3 ? 2 : 1;
      c.rect(x, y, 1, 2 + s * 2, "#4E8C52");
      if (s > 1) c.set(x + 1, y + 2, "#6FAE6A");
      c.rect(x - (s - 1), y - s, s + 1, s + 1, col);
      c.set(x, y - s, mix(col, "#FFFFFF", 0.4));
    }
    for (let x = 0; x < 320; x++) if ((x + row) % 3 === 0) c.set(x, y + 3 + row, "#5FA866");
  }
  // Right wing: hay bales and grazing sheep.
  for (const [x, y] of [[400, 132], [424, 138], [600, 150]] as const) {
    c.shaded(x, y, 9, 6, ["#F6E2A6", "#E3C87A", "#C4AE64"], "#A89A52");
    c.oval(x - 5, y, 2, 4, "#F0D78E");
  }
  for (const [x, y] of [[470, 126], [500, 140], [548, 130], [580, 160]] as const) {
    c.shaded(x, y, 6, 4, ["#FFFFFF", "#F3F0F8", "#DCD6E8"], "#8E8590");
    c.rect(x + 5, y - 3, 3, 3, "#37343A");
    c.rect(x - 3, y + 4, 1, 3, "#37343A");
    c.rect(x + 3, y + 4, 1, 3, "#37343A");
  }
  // Left wing: a duck pond.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#B9DCF0", "#8FC1E3", "#6FA6D2"], { lily: true });
  reeds(c, -140, -120, 162, "#4E8C52", "#8FC383", "#7A4E35");
  grassTufts(c, 104, 158, ["#6CAE6C", "#4E8C52", "#8FC383"], 200, (x, y) => !["#B9DCF0", "#8FC1E3", "#6FA6D2"].includes(c.get(x, y)));
  flowers(c, 110, 158, ["#FFFFFF", "#F6E2A6", "#F7A8B8"], 40, (x, y) => (x < 0 || x >= 320) && ["#6CAE6C", "#5FA866", "#7DBA7A"].includes(c.get(x, y)));
}

// ---------------------------------------------------------------------------------------------
// 9. Phố đèn lồng cổ trấn
// ---------------------------------------------------------------------------------------------
function lanternTown(c: PixelCanvas) {
  const W = c.x1 - c.x0;
  c.vgrad(0, 70, ["#3E3A6E", "#5E4E8E", "#8A68A8", "#C27FAE", "#EFA5A0", "#F7C29A"]);
  for (let i = 0; i < 90; i++) c.set(c.ri(c.x0, c.x1 - 1), c.ri(0, 30), c.pick(["#FFF4C8", "#C9D4FF"]));
  c.shaded(470, 22, 9, 9, ["#FFFBE6", "#FFF1BE", "#EBD58C"]);
  // Distant tiled rooftops.
  for (let x = c.x0; x < c.x1; x += c.ri(26, 40)) {
    const w = c.ri(24, 38);
    const top = c.ri(48, 58);
    c.rect(x, top + 4, w, 70 - top, "#6E5886");
    c.tri(x - 4, top + 5, x + w + 4, top + 5, x + w / 2, top - 3, "#4E3E68");
    c.rect(x - 4, top + 4, w + 8, 1, "#3E3256");
    if (c.rand() < 0.6) c.rect(x + c.ri(4, w - 8), top + 9, 3, 3, "#FFD27A");
  }
  // Cobblestone ground.
  c.vgrad(70, 160, ["#D2BCA8", "#C4AC98", "#B49C88", "#A68E7C"]);
  for (let y = 72; y < c.h; y += 3)
    for (let x = c.x0 + ((y / 3) % 2) * 3; x < c.x1; x += 6 + Math.floor((y - 70) / 30)) {
      c.set(x, y, "#8E786A");
      c.rect(x + 1, y - 1, 3, 1, "#E2D0C0");
    }
  // Warm lantern light pooled on the stones, and moss in the cracks.
  c.speckle(c.x0, 74, c.x1 - c.x0, c.h - 74, ["#9CB07A", "#8FA46E"], 500);
  for (let i = 0; i < 9; i++) lightPool(c, c.ri(20, 620), c.ri(120, 170), 30, 8, "#FFC890", 0.35);
  // Stepping slabs to the teahouse and potted pines by the veranda.
  for (let i = 0; i < 6; i++) c.shaded(160 + Math.sin(i) * 6, 124 + i * 9, 9 + i, 2.5 + i * 0.3, ["#E6DCD0", "#C9BBB0", "#9C8E84"]);
  for (const x of [70, 252]) {
    c.rect(x - 6, 112, 12, 8, "#6E5A50");
    c.rect(x - 7, 111, 14, 2, "#8E786A");
    c.shaded(x, 104, 9, 5, ["#8FB289", "#5E8C61", "#3F6B4B"]);
    c.shaded(x + 4, 98, 6, 3, ["#8FB289", "#5E8C61", "#3F6B4B"]);
  }
  // Left wing: the canal, its stone embankment and an arched stone bridge.
  c.rect(-320, 112, 320, 4, "#9C8E84");
  c.rect(-320, 116, 320, 1, "#6E6058");
  c.vgrad(117, 180, ["#5E7FA8", "#4E6E98", "#3E5E88"], -320, -4);
  for (let y = 120; y < c.h; y += 3) for (let i = 0; i < 6; i++) c.rect(c.ri(-318, -20), y, c.ri(3, 9), 1, c.pick(["#7F9FC4", "#F7C29A", "#FFB37A"]));
  for (let y = 112; y < c.h; y++) c.rect(-4, y, 4, 1, y % 4 ? "#9C8E84" : "#6E6058");
  const bx0 = -250;
  const bx1 = -150;
  const arch = (x: number) => 112 - Math.sin(((x - bx0) / (bx1 - bx0)) * Math.PI) * 20;
  for (let x = bx0; x <= bx1; x++) {
    const y = Math.round(arch(x));
    const under = Math.round(124 - Math.sin(((x - bx0) / (bx1 - bx0)) * Math.PI) * 18);
    for (let yy = y; yy < under; yy++) c.set(x, yy, (x + yy) % 9 === 0 ? "#9C8E84" : "#C9BBB0");
    c.set(x, y, "#E6DCD0");
    c.set(x, y - 1, "#8E8078");
    if ((x - bx0) % 8 === 0) c.rect(x, y - 6, 2, 6, "#8E8078");
    c.set(x, y - 6, "#8E8078");
  }
  roundTree(c, -300, 110, 60, ["#B8D8A0", "#8FC383", "#6E9E6B"]);
  for (let i = 0; i < 26; i++) {
    const x = -300 + c.ri(-22, 22);
    c.line(x, 86 + c.ri(-6, 6), x + c.ri(-2, 2), 104 + c.ri(0, 12), "#8FC383");
  }
  // A little wooden boat on the canal.
  c.tri(-110, 140, -60, 140, -70, 147, "#7A5C47");
  c.tri(-110, 140, -100, 147, -70, 147, "#7A5C47");
  c.rect(-106, 139, 42, 1, "#B08968");
  c.rect(-90, 130, 1, 9, "#5C4033");
  c.rect(-93, 126, 7, 5, "#E0483E");
  // Centre: the teahouse with a raised veranda and noren curtains.
  const tx = 160;
  c.rect(tx - 70, 58, 140, 46, "#C9A47E");
  c.rect(tx - 70, 58, 140, 2, "#E8C9A8");
  for (let x = tx - 70; x <= tx + 70; x += 20) c.rect(x, 58, 3, 46, "#7A4E35");
  for (const x of [tx - 56, tx - 16, tx + 24]) {
    c.rect(x, 64, 16, 18, "#FFE3A0");
    for (let k = 0; k < 16; k += 4) c.rect(x + k, 64, 1, 18, "#B08968");
    c.rect(x, 72, 16, 1, "#B08968");
  }
  for (let x = tx - 66; x < tx + 66; x += 12) {
    c.rect(x, 84, 10, 12, x % 24 ? "#4E5878" : "#3A4260");
    c.set(x + 4, 89, "#FFFDF8");
  }
  c.rect(tx - 80, 104, 160, 5, "#9C7A5B");
  c.rect(tx - 80, 109, 160, 1, "#5C4033");
  for (const x of [tx - 78, tx - 30, tx + 26, tx + 76]) c.rect(x, 110, 3, 8, "#5C4033");
  c.tri(tx - 92, 58, tx + 92, 58, tx, 30, "#3E3A4E");
  for (let y = 34; y < 58; y += 3) c.line(tx - (y - 30) * 3.3, y, tx + (y - 30) * 3.3, y, "#55506A");
  c.rect(tx - 96, 56, 192, 3, "#2E2A3E");
  c.set(tx - 96, 55, "#2E2A3E");
  c.set(tx + 95, 55, "#2E2A3E");
  c.rect(tx - 14, 40, 28, 9, "#7A4E35");
  c.rect(tx - 12, 42, 24, 5, "#F2C94C");
  for (const x of [tx - 90, tx + 90]) {
    lightPool(c, x, 64, 10, 8, "#FFB37A", 0.6);
    c.rect(x - 3, 60, 7, 9, "#E0483E");
    c.rect(x - 2, 60, 2, 9, "#F27A62");
  }
  // Tea cups and a teapot on the veranda.
  c.shaded(tx - 40, 101, 4, 3, ["#E6E2DA", "#BDB6AE", "#8E877F"]);
  for (const x of [tx - 30, tx - 24]) c.rect(x, 101, 3, 3, "#FFFDF8");
  // Right wing: a lantern-lit alley between old shopfronts.
  for (const [x0, w, col] of [[340, 70, "#E8C9A8"], [416, 60, "#D9B8A0"], [480, 80, "#E8D4B8"], [566, 74, "#D2B08A"]] as const) {
    c.rect(x0, 54, w, 50, col);
    c.rect(x0, 54, 2, 50, "#7A4E35");
    c.rect(x0 + 6, 66, w - 12, 18, "#FFE3A0");
    for (let k = x0 + 6; k < x0 + w - 6; k += 6) c.rect(k, 66, 1, 18, "#9C7A5B");
    c.rect(x0 + 4, 88, w - 8, 16, "#4E3E68");
    c.rect(x0 + w / 2 - 6, 90, 12, 14, "#B4483A");
    c.tri(x0 - 4, 54, x0 + w + 4, 54, x0 + w / 2, 40, "#3E3A4E");
    c.rect(x0 - 4, 53, w + 8, 2, "#2E2A3E");
  }
  lanternString(c, 330, 640, 46, 10);
  lanternString(c, 340, 630, 60, 6, 18);
  for (const x of [-140, -30, 60, 260, 360, 620]) {
    lightPool(c, x, 120, 24, 8, "#FFB37A", 0.45);
    c.rect(x, 96, 2, 22, "#37343A");
    c.rect(x - 3, 90, 8, 7, "#E0483E");
    c.rect(x - 2, 90, 2, 7, "#F27A62");
    c.rect(x - 3, 89, 8, 1, "#37343A");
  }
  void W;
}

// ---------------------------------------------------------------------------------------------
// 10. Thung lũng mây & khinh khí cầu
// ---------------------------------------------------------------------------------------------
function cloudValley(c: PixelCanvas) {
  c.vgrad(0, 96, ["#B8B0E8", "#CBBDF0", "#E6C8EE", "#F8D4E0", "#FDE4D4", "#FFF1DC"]);
  for (const [x, y, w] of [[-280, 40, 70], [-160, 60, 90], [-30, 30, 60], [110, 52, 80], [250, 36, 70], [380, 58, 90], [520, 30, 70], [620, 50, 60]] as const) cloud(c, x, y, w, ["#FFFFFF", "#FBEFF6", "#E8DAF0"]);
  // A soft rainbow arc across the valley.
  const rb = ["#F7A8B8", "#F5C9A0", "#F6E2A6", "#C9E8B0", "#BFDDF2", "#C3A3E0"];
  for (let x = c.x0; x < c.x1; x++) {
    const t = (x - c.x0) / (c.x1 - c.x0);
    const y = 70 - Math.sin(t * Math.PI) * 52;
    rb.forEach((col, i) => {
      const yy = Math.round(y + i);
      if (((x + yy) & 1) === 0 || i % 2 === 0) c.tint(x, yy, col, 0.55);
    });
  }
  // Floating islands, some pouring misty waterfalls.
  const isles: Array<[number, number, number, number, boolean]> = [
    [-230, 52, 34, 22, true],
    [-90, 34, 22, 14, false],
    [60, 46, 26, 16, true],
    [250, 30, 20, 12, false],
    [430, 44, 30, 18, true],
    [590, 34, 22, 14, false],
  ];
  for (const [x, y, rx, d, fall] of isles) {
    skyIsland(c, x, y, rx, d);
    roundTree(c, x - rx * 0.3, y, 16, LEAF_GREEN);
    if (fall)
      for (let yy = y + 2; yy < 110; yy++)
        for (let k = -3; k <= 3; k++) {
          const xx = x + rx * 0.45 + k;
          c.set(xx, yy, (yy + k * 3) % 5 === 0 ? "#FFFFFF" : k === -3 || k === 3 ? "#CFE6F5" : "#E4F3FA");
          if (yy > 96 && c.rand() < 0.3) c.tint(xx + c.ri(-8, 8), yy + c.ri(-2, 2), c.pick(rb), 0.5);
        }
  }
  // Pastel balloons.
  balloon(c, -150, 30, 11, ["#F7A8B8", "#FFFDF8"]);
  balloon(c, 140, 22, 9, ["#C3A3E0", "#F6E2A6"]);
  balloon(c, 330, 40, 13, ["#BFDDF2", "#F7C6D3", "#FFFDF8"]);
  balloon(c, 610, 18, 8, ["#C9E8B0", "#FFFDF8"]);
  // The valley floor: cloud banks over soft meadow.
  c.hill(92, 4, 120, 0.8, ["#FFFFFF", "#F6F0FA", "#E8DAF0"], 104);
  c.hill(100, 5, 90, 2.2, ["#CFEBC0", "#BCE0AA", "#A7D38F"], 160);
  c.vgrad(112, 160, ["#BCE0AA", "#ADD79C", "#9CCD8E"]);
  mound(c, 500, 100, 140, 140, ["#CFEBC0", "#BCE0AA", "#ADD79C"]);
  // Left wing: the waterfall's pool with rainbow spray.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#CFE6F5", "#A8D0EA", "#7FB0DA"], { lily: true });
  for (let i = 0; i < 60; i++) c.tint(LAKE_X + c.ri(-40, 40), LAKE_Y - c.ri(10, 30), c.pick(rb), 0.45);
  for (let yy = 104; yy < LAKE_Y - 6; yy++) for (let k = -4; k <= 4; k++) c.set(LAKE_X + 20 + k, yy, (yy + k * 3) % 5 === 0 ? "#FFFFFF" : "#E4F3FA");
  skyIsland(c, LAKE_X + 20, 98, 26, 10);
  // Right wing: a balloon resting on the hill, tethered to a peg.
  balloon(c, 520, 70, 14, ["#F7A8B8", "#F6E2A6", "#C3A3E0"]);
  c.line(510, 100, 492, 108, "#7A5C47");
  c.rect(491, 106, 2, 4, "#5C4033");
  grassTufts(c, 104, 158, ["#A7D38F", "#CFEBC0", "#8FC383"], 300, (x, y) => ["#BCE0AA", "#ADD79C", "#9CCD8E", "#CFEBC0"].includes(c.get(x, y)));
  flowers(c, 110, 158, ["#FFFFFF", "#F7A8B8", "#C3A3E0", "#F6E2A6", "#BFDDF2"], 120, (x, y) => ["#BCE0AA", "#ADD79C", "#9CCD8E"].includes(c.get(x, y)));
}

// ---------------------------------------------------------------------------------------------
// 11. Vườn thu hoạch mùa thu
// ---------------------------------------------------------------------------------------------
function autumnOrchard(c: PixelCanvas) {
  c.vgrad(0, 66, ["#9CC6E0", "#C4D8E4", "#F4DCC0", "#F8C9A0"]);
  for (const [x, y, w] of [[-220, 20, 56], [-40, 14, 44], [120, 22, 60], [330, 12, 50], [540, 24, 56]] as const) cloud(c, x, y, w, ["#FFFDF8", "#FBEBDC", "#EBD2C0"]);
  // Migrating geese.
  for (let i = 0; i < 7; i++) {
    const x = 200 + i * 6;
    const y = 18 + Math.abs(i - 3) * 3;
    c.set(x, y, "#6E5A50");
    c.set(x - 1, y - 1, "#6E5A50");
    c.set(x + 1, y - 1, "#6E5A50");
  }
  c.hill(58, 6, 150, 0.9, ["#E3B886", "#D6A672", "#C8955F"], 80);
  for (let x = c.x0 + 6; x < c.x1; x += 14) c.shaded(x, c.ridgeAt(58, 6, 150, 0.9, x) + 2, c.ri(5, 8), c.ri(4, 6), c.pick([["#F4A07A", "#E0624A", "#B8443A"], ["#F6C86A", "#E3A040", "#B87A30"]] as const));
  c.hill(68, 4, 100, 2.3, ["#D9C27A", "#C4AE64", "#A89A52"], 96);
  c.vgrad(76, 160, ["#C9C27A", "#B9B46A", "#A8A45E", "#98965A"]);
  mound(c, 500, 92, 150, 128, ["#D9C27A", "#C9C27A", "#B9B46A"]);
  // Fallen leaves everywhere.
  c.speckle(c.x0, 78, c.x1 - c.x0, c.h - 78, ["#E0624A", "#F4A07A", "#F6C86A", "#B8443A"], 1400, (x, y) => ["#C9C27A", "#B9B46A", "#A8A45E", "#98965A", "#D9C27A"].includes(c.get(x, y)));
  // Maples and persimmons.
  for (const [x, base, h, kind] of [[-290, 116, 66, 0], [-180, 108, 52, 1], [30, 118, 70, 0], [280, 120, 72, 1], [620, 116, 60, 0]] as const)
    roundTree(c, x, base, h, kind ? ["#B8D8A0", "#8FC383", "#6E9E6B"] : ["#F4A07A", "#E0624A", "#B8443A"], kind ? ["#F08A4B", "#F5B77F", "#E06A30"] : undefined);
  // Left wing: harvest cart full of apples and squash, beside a millpond.
  pond(c, LAKE_X, LAKE_Y, 58, 15, ["#A8C8D8", "#7FA8C0", "#5E88A8"], {});
  c.speckle(LAKE_X - 50, LAKE_Y - 12, 100, 24, ["#E0624A", "#F6C86A"], 30, (x, y) => ["#A8C8D8", "#7FA8C0"].includes(c.get(x, y)));
  const cx = -230;
  c.rect(cx - 24, 118, 48, 14, "#B08968");
  c.rect(cx - 24, 118, 48, 2, "#D2B08A");
  for (let x = cx - 24; x < cx + 24; x += 8) c.rect(x, 118, 1, 14, "#7A5C47");
  for (let i = 0; i < 22; i++) c.shaded(cx - 20 + c.ri(0, 40), 116 - c.ri(0, 6), 3, 2.6, c.pick([["#F27A62", "#E0483E", "#A8302E"], ["#F6C86A", "#E3A040", "#B87A30"], ["#A7D38F", "#7FB36F", "#5E8C61"]] as const));
  for (const wx of [cx - 14, cx + 14]) {
    c.oval(wx, 134, 6, 6, "#5C4033");
    c.oval(wx, 134, 4, 4, "#B08968");
    c.set(wx, 134, "#5C4033");
  }
  c.line(cx + 24, 126, cx + 44, 130, "#7A5C47", 2);
  // Centre: a red-brick cottage with a smoking chimney.
  const hx = 160;
  const hb = 104;
  c.rect(hx - 34, hb - 30, 68, 30, "#C8553D");
  for (let y = hb - 30; y < hb; y += 3) for (let x = hx - 34 + ((y / 3) % 2) * 3; x < hx + 34; x += 6) c.rect(x, y, 1, 3, "#9E3F2E");
  for (let y = hb - 30; y < hb; y += 3) c.rect(hx - 34, y, 68, 1, "#B4483A");
  c.rect(hx + 30, hb - 30, 4, 30, "#9E3F2E");
  c.tri(hx - 40, hb - 30, hx + 40, hb - 30, hx, hb - 54, "#6E4A40");
  for (let y = hb - 50; y < hb - 30; y += 3) c.line(hx - (y - (hb - 54)) * 1.66, y, hx + (y - (hb - 54)) * 1.66, y, "#8A5A4E");
  c.rect(hx + 16, hb - 56, 8, 16, "#9E3F2E");
  for (let i = 0; i < 6; i++) c.shaded(hx + 20 + i * 4, hb - 62 - i * 5, 3 + i * 0.6, 2 + i * 0.4, ["#FFFFFF", "#F3F0F8", "#DCD6E8"]);
  c.rect(hx - 5, hb - 16, 10, 16, "#7A4E35");
  c.set(hx + 2, hb - 8, "#F6E2A6");
  for (const wx of [hx - 26, hx + 12]) {
    c.rect(wx, hb - 22, 12, 9, "#FFFDF8");
    c.rect(wx + 1, hb - 21, 10, 7, "#FFD27A");
    c.rect(wx + 5, hb - 21, 1, 7, "#FFFDF8");
    c.rect(wx - 1, hb - 12, 14, 2, "#B08968");
    c.speckle(wx - 1, hb - 13, 14, 2, ["#F4A07A", "#F6C86A"], 8);
  }
  // Right wing: the pumpkin patch with vines, a scarecrow and a haystack.
  for (let row = 0; row < 4; row++) {
    const y = 112 + row * 14;
    for (let x = 360 + (row % 2) * 10; x < 640; x += 22 + row * 2) {
      c.line(x - 10, y + 3, x + 10, y + 2, "#6E9662");
      const r = 4 + row;
      c.shaded(x, y, r, r * 0.7, ["#F7A85A", "#E07A2F", "#B8571E"], "#7A3E1A");
      for (let k = -r + 2; k < r - 1; k += 3) c.line(x + k, y - r * 0.6, x + k, y + r * 0.6, "#C8651F");
      c.rect(x, y - r * 0.7 - 2, 1, 3, "#5E8C61");
      c.set(x + 1, y - r * 0.7 - 2, "#7FB36F");
    }
  }
  const sx = 500;
  c.rect(sx, 76, 2, 30, "#7A5C47");
  c.rect(sx - 12, 84, 26, 2, "#7A5C47");
  c.rect(sx - 6, 82, 14, 14, "#6E9EC0");
  c.rect(sx - 6, 88, 14, 1, "#4E7EA0");
  c.shaded(sx + 1, 77, 5, 5, ["#FFF4E0", "#F6E2A6", "#E3C87A"]);
  c.tri(sx - 8, 74, sx + 10, 74, sx + 1, 64, "#C9A47E");
  c.rect(sx - 10, 73, 22, 2, "#B08968");
  c.shaded(590, 98, 18, 12, ["#F6E2A6", "#E3C87A", "#C4AE64"], "#A89A52");
  for (let i = 0; i < 20; i++) c.line(590 + c.ri(-14, 14), 90 + c.ri(0, 10), 590 + c.ri(-16, 16), 92 + c.ri(0, 14), "#F0D78E");
}

// ---------------------------------------------------------------------------------------------
// 12. Suối nước nóng tuyết rơi
// ---------------------------------------------------------------------------------------------
function snowyOnsen(c: PixelCanvas) {
  c.vgrad(0, 70, ["#A9B8CC", "#BCC8D8", "#D0D9E4", "#E2E8EE", "#EEF1F4"]);
  // Snowy mountains.
  c.hill(48, 14, 220, 0.4, ["#FFFFFF", "#E8EEF4", "#C9D4E2"], 74);
  c.hill(60, 6, 130, 1.8, ["#B8C6D8", "#A2B2C8", "#8E9FB8"], 80);
  snowCaps(c, c.x0, 30, c.x1, 70, (col) => ["#B8C6D8", "#A2B2C8", "#8E9FB8"].includes(col));
  // Snowy ground with blue shadows.
  c.vgrad(72, 160, ["#F4F7FA", "#EEF2F7", "#E6ECF3", "#DDE5EE"]);
  c.speckle(c.x0, 74, c.x1 - c.x0, c.h - 74, ["#FFFFFF", "#D2DCE8", "#C9D4E2"], 1600);
  // Right wing: a snowy pine ridge.
  mound(c, 500, 82, 160, 130, ["#FFFFFF", "#EEF2F7", "#DDE5EE"]);
  for (let x = 360; x < 640; x += c.ri(14, 22)) {
    const k = Math.abs(x - 500) / 160;
    snowyPine(c, x, Math.round(130 - (130 - 82) * Math.sqrt(Math.max(0, 1 - k * k))) + 8, c.ri(24, 40));
  }
  // Left wing: snow-laden bamboo and the steaming outdoor bath.
  const stalk = (x: number, top: number, bottom: number) => {
    for (let y = top; y < bottom; y++) {
      c.set(x, y, "#9CC596");
      c.set(x + 1, y, "#7FAF76");
      c.set(x + 2, y, "#5E8C61");
      if ((y + x) % 13 === 0) c.rect(x - 1, y, 5, 1, "#5E8C61");
    }
    for (let i = 0; i < 4; i++) {
      const ly = top + c.ri(4, 30);
      const dir = i % 2 ? 1 : -1;
      for (let k = 0; k < 6; k++) c.set(x + 1 + dir * k, ly + Math.floor(k / 2), "#7FAF76");
      c.set(x + 1 + dir * 2, ly - 1, "#FFFFFF");
      c.set(x + 1 + dir * 3, ly - 1, "#FFFFFF");
    }
    c.rect(x, top - 1, 3, 1, "#FFFFFF");
  };
  for (let i = 0; i < 26; i++) stalk(c.ri(-320, -150), c.ri(8, 40), c.ri(120, 140));
  pond(c, LAKE_X, LAKE_Y, 60, 15, ["#A8E0D8", "#84CCC8", "#62B0B4"], {});
  for (let a = 0; a < Math.PI * 2; a += 0.2) c.shaded(LAKE_X + Math.cos(a) * 62, LAKE_Y + Math.sin(a) * 16 - 2, 2.5, 1.2, ["#FFFFFF", "#EEF2F7", "#C9D4E2"]);
  // Steam curling up.
  for (let i = 0; i < 160; i++) {
    const x = LAKE_X + c.ri(-50, 50);
    const y = LAKE_Y - c.ri(4, 46);
    const sx = x + Math.sin(y / 6) * 3;
    if ((Math.round(sx) + y) % 2 === 0) c.tint(sx, y, "#FFFFFF", 0.55);
  }
  // Stone lanterns capped with snow.
  for (const [x, base] of [[-150, 150], [40, 128], [300, 132]] as const) {
    lightPool(c, x, base - 2, 26, 9, "#FFD27A", 0.45);
    stoneLantern(c, x, base, true);
    c.rect(x - 9, base - 34, 19, 2, "#FFFFFF");
    c.rect(x - 6, base - 19, 13, 1, "#FFFFFF");
  }
  // Centre: the cedar bathhouse with a snowy roof, noren and a steaming chimney pipe.
  const hx = 170;
  const hb = 108;
  c.rect(hx - 64, hb - 36, 128, 36, "#B07A55");
  for (let x = hx - 64; x < hx + 64; x += 4) c.rect(x, hb - 36, 1, 36, "#8A5A3E");
  c.rect(hx + 60, hb - 36, 4, 36, "#7A4E35");
  for (const wx of [hx - 54, hx + 30]) {
    c.rect(wx, hb - 28, 22, 12, "#FFE3A0");
    for (let k = 0; k < 22; k += 5) c.rect(wx + k, hb - 28, 1, 12, "#7A4E35");
  }
  c.rect(hx - 14, hb - 24, 28, 24, "#4E3E68");
  for (let k = 0; k < 4; k++) c.rect(hx - 13 + k * 7, hb - 24, 6, 12, k % 2 ? "#3A6E9E" : "#4E86B8");
  c.rect(hx - 4, hb - 20, 8, 5, "#FFFDF8");
  c.tri(hx - 80, hb - 36, hx + 80, hb - 36, hx, hb - 66, "#4A4650");
  snowCaps(c, hx - 80, hb - 70, hx + 80, hb - 34, (col) => col === "#4A4650");
  c.ditherFill(hx - 76, hb - 64, hx + 76, hb - 36, "#4A4650", "#FFFFFF", (_x, y) => 1 - (y - (hb - 66)) / 26, (x, y) => c.get(x, y) === "#4A4650");
  c.rect(hx - 84, hb - 37, 168, 3, "#FFFFFF");
  c.rect(hx - 84, hb - 34, 168, 1, "#C9D4E2");
  for (let i = 0; i < 8; i++) c.shaded(hx + 40 + i * 3, hb - 72 - i * 5, 3 + i * 0.5, 2, ["#FFFFFF", "#F3F0F8", "#DCD6E8"]);
  c.rect(hx + 38, hb - 70, 4, 10, "#5A5560");
  // Wooden boardwalk to the bath.
  for (let x = -10; x < 100; x += 5) c.rect(x, 128 + Math.round((x + 10) * 0.08), 4, 3, "#B08968");
  // Falling snow over everything.
  for (let i = 0; i < 520; i++) {
    const x = c.ri(c.x0, c.x1 - 1);
    const y = c.ri(0, c.h - 1);
    c.set(x, y, "#FFFFFF");
    if (c.rand() < 0.3) c.set(x + 1, y, "#EEF2F7");
  }
}

const SCENES: Record<Scene320Id, [seed: number, paint: (c: PixelCanvas) => void, sky: string]> = {
  "sakura-meadow": [11, sakuraMeadow, "#BFDDF2"],
  "sunset-lakeside": [23, sunsetLakeside, "#5E4E8E"],
  "starry-night": [37, starryNight, "#141230"],
  "zen-courtyard": [41, zenCourtyard, "#DCEBE2"],
  "coral-cove": [53, coralCove, "#9FD6EE"],
  "mushroom-forest": [67, mushroomForest, "#5E8C61"],
  greenhouse: [79, greenhouse, "#F3FAFA"],
  "windmill-hills": [97, windmillHills, "#8CC6EA"],
  "lantern-town": [109, lanternTown, "#3E3A6E"],
  "cloud-valley": [113, cloudValley, "#B8B0E8"],
  "autumn-orchard": [127, autumnOrchard, "#9CC6E0"],
  "snowy-onsen": [131, snowyOnsen, "#A9B8CC"],
};

export const SCENE320_IDS = Object.keys(SCENES) as Scene320Id[];
export const isScene320 = (id: string): id is Scene320Id => id in SCENES;

/** Paint a whole panorama: 960×180, the centre panel at x 320..640 of the buffer. */
export function paintPanorama(id: Scene320Id): PixelCanvas {
  const [seed, paint, sky] = SCENES[id];
  const c = new PixelCanvas(seed, PANO_W, PANO_H, sky, ART_W);
  paint(c);
  return c;
}

const pixels = new Map<string, string[]>();
/** The panorama's 960×180 colours, row-major (cached). */
export function scenePixels(id: Scene320Id): string[] {
  let p = pixels.get(id);
  if (!p) {
    p = paintPanorama(id).px;
    pixels.set(id, p);
  }
  return p;
}

const urls = new Map<string, string>();
/** Browser only: the panorama as a PNG data URL (cached). */
export function sceneDataUrl(id: Scene320Id): string | null {
  if (typeof document === "undefined") return null;
  const hit = urls.get(id);
  if (hit) return hit;
  const px = scenePixels(id);
  const canvas = document.createElement("canvas");
  canvas.width = PANO_W;
  canvas.height = PANO_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(PANO_W, PANO_H);
  for (let i = 0; i < px.length; i++) {
    const [r, g, b] = rgb(px[i]);
    img.data[i * 4] = r;
    img.data[i * 4 + 1] = g;
    img.data[i * 4 + 2] = b;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/png");
  urls.set(id, url);
  return url;
}
