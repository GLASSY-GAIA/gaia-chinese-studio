/*
 * The 8 "Đổi cảnh nền" garden scenes: original, high-density pixel art on a 320×160 grid.
 *
 * Each scene is painted pixel by pixel into a buffer (ordered-dither sky / water gradients,
 * multi-tone shading, layered depth), then turned into a tiny PNG in the browser and shown with
 * `image-rendering: pixelated`, so a scene costs one <img> instead of thousands of SVG rects.
 *
 * The ground line sits around row 62 (39%), so plants and companions — which stand in the lower
 * ~62% of the diorama — are always on grass, sand, stone or floor.
 */

export const ART_W = 320;
export const ART_H = 160;

export type Scene320Id = "sakura-meadow" | "sunset-lakeside" | "starry-night" | "zen-courtyard" | "coral-cove" | "mushroom-forest" | "greenhouse" | "windmill-hills";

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

export class PixelCanvas {
  readonly px: string[];
  private seed: number;
  constructor(
    seed: number,
    readonly w = ART_W,
    readonly h = ART_H,
    fill = "#FFFFFF",
  ) {
    this.seed = seed;
    this.px = new Array(w * h).fill(fill);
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
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = c;
  }
  get(x: number, y: number) {
    x = Math.round(x);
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
  vgrad(y0: number, y1: number, stops: string[], x0 = 0, x1 = this.w) {
    const span = Math.max(1, y1 - y0);
    for (let y = y0; y < y1; y++) {
      const t = ((y - y0) / span) * (stops.length - 1);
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
  hill(base: number, amp: number, period: number, phase: number, [crest, body, deep]: readonly [string, string, string], bottom = this.h) {
    for (let x = 0; x < this.w; x++) {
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

function grassTufts(c: PixelCanvas, y0: number, y1: number, tones: readonly string[], n: number, inside: (x: number, y: number) => boolean = () => true) {
  for (let i = 0; i < n; i++) {
    const x = c.ri(0, c.w - 1);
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
  for (let i = 0; i < n; i++) {
    const x = c.ri(0, c.w - 1);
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
  for (let i = 0; i < n; i++) {
    const x = c.ri(0, c.w - 1);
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
// 1. Đồng cỏ hoa anh đào
// ---------------------------------------------------------------------------------------------
function sakuraMeadow(): PixelCanvas {
  const c = new PixelCanvas(11);
  c.vgrad(0, 64, ["#BFDDF2", "#D3E7F6", "#E8EFF8", "#F8E9EF", "#FDF1EC"]);
  cloud(c, 60, 18, 46);
  cloud(c, 190, 12, 60);
  cloud(c, 280, 26, 34);
  c.hill(56, 5, 140, 0.6, ["#D4E8CF", "#C2DDBB", "#B1D2A9"], 80);
  c.hill(64, 4, 90, 2.1, ["#B9DBAE", "#A5CF98", "#93C487"], 96);
  c.vgrad(70, 160, ["#A8D59A", "#9CCD8E", "#8FC383", "#84B979"]);
  for (let x = 0; x < c.w; x++) if (c.get(x, 70) === "#A8D59A") c.set(x, 70, "#BFE3B0");
  // Cobblestone path winding to the horizon.
  for (let y = 72; y < 160; y++) {
    const k = (y - 72) / 88;
    const cx = 150 + Math.sin(y / 17) * 16 * k + k * 10;
    const half = 3 + k * 22;
    for (let x = Math.round(cx - half); x <= cx + half; x++) {
      const cell = ((Math.floor((x + (Math.floor(y / 5) % 2) * 3) / (4 + k * 5)) + Math.floor(y / (3 + k * 3))) & 1) === 0;
      const edge = Math.abs(x - cx) > half - 1;
      c.set(x, y, edge ? "#B3A58F" : (y % Math.round(3 + k * 3) === 0 || (x % Math.round(4 + k * 5)) === 0) ? "#C9BBA5" : cell ? "#ECE2D2" : "#E2D6C3");
    }
  }
  sakuraTree(c, 26, 118, 96, 0.6);
  sakuraTree(c, 296, 122, 100, -0.6);
  picketFence(c, 40, 118, 92, 13);
  picketFence(c, 188, 262, 92, 13);
  pond(c, 246, 132, 38, 13, ["#B9DCF0", "#8FC1E3", "#6FA6D2"], { lily: true });
  grassTufts(c, 74, 158, ["#7FB36F", "#B8DDA9", "#6E9E6B"], 520, (x, y) => !["#ECE2D2", "#E2D6C3", "#C9BBA5"].includes(c.get(x, y)) && !c.get(x, y).startsWith("#8F") && !c.get(x, y).startsWith("#B9"));
  flowers(c, 76, 156, ["#FFFFFF", "#F7A8B8", "#F6E2A6", "#C3A3E0", "#FBE3EA"], 160, (x, y) => ["#A8D59A", "#9CCD8E", "#8FC383", "#84B979"].includes(c.get(x, y)));
  petals(c, 60, 10, 150);
  return c;
}

// ---------------------------------------------------------------------------------------------
// 2. Hoàng hôn bên hồ
// ---------------------------------------------------------------------------------------------
function sunsetLakeside(): PixelCanvas {
  const c = new PixelCanvas(23);
  c.vgrad(0, 66, ["#5E4E8E", "#8A68A8", "#C27FAE", "#EC9C9E", "#F7B98C", "#FBD69C"]);
  // Sun with a dithered glow ring.
  c.ditherFill(170, 30, 270, 70, "#FBD69C", "#FFE7B0", (x, y) => 1 - Math.hypot(x - 220, (y - 58) * 1.3) / 48, (x, y) => Math.hypot(x - 220, (y - 58) * 1.3) < 48 && y < 66);
  c.shaded(220, 58, 14, 14, ["#FFF6D2", "#FFE7A0", "#FFCF7A"]);
  cloud(c, 70, 22, 50, ["#F4C2C8", "#D99AB4", "#A97BA8"]);
  cloud(c, 150, 36, 34, ["#F9CFB8", "#E7A3A8", "#B784A6"]);
  // Pine silhouette hills.
  c.hill(64, 6, 120, 1.2, ["#8A6E9A", "#7A6290", "#6E5886"], 72);
  for (let x = 4; x < 320; x += 9) pine(c, x + c.ri(-2, 2), c.ridgeAt(64, 6, 120, 1.2, x) + 3, c.ri(10, 18), ["#6E5886", "#5E4A78", "#4E3E68"]);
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
  for (let i = 0; i < 70; i++) c.rect(c.ri(0, 316), c.ri(76, 120), c.ri(2, 6), 1, c.pick(["#F0B7B8", "#B897C2", "#8E80B8"]));
  // Warm shoreline grass.
  c.hill(124, 3, 80, 0.9, ["#D9C27A", "#C4AE64", "#A89A52"], 160);
  c.vgrad(132, 160, ["#C4AE64", "#B4A25A", "#9E9450"]);
  grassTufts(c, 124, 158, ["#E3C87A", "#A89A52", "#8E8A4E", "#F0D78E"], 420);
  // Cattails and golden reeds (left).
  for (let i = 0; i < 16; i++) {
    const x = 14 + i * 5 + c.ri(-2, 2);
    const base = 132 + c.ri(-2, 4);
    const h = c.ri(18, 32);
    c.line(x, base, x + c.ri(-2, 2), base - h, i % 3 === 0 ? "#E3B85A" : "#7A8A44");
    if (i % 2 === 0) {
      c.rect(x - 1 + (h > 26 ? 1 : 0), base - h - 6, 3, 7, "#7A4E35");
      c.set(x + (h > 26 ? 1 : 0), base - h - 7, "#5C4033");
      c.set(x - 1 + (h > 26 ? 1 : 0), base - h - 5, "#9C6A4A");
    }
  }
  // Wooden dock with a tiny lantern.
  const dy = 112;
  c.rect(232, dy, 88, 5, "#B08968");
  for (let x = 232; x < 320; x += 7) c.rect(x, dy, 1, 5, "#7A5C47");
  c.rect(232, dy + 5, 88, 1, "#5C4033");
  for (const x of [236, 262, 290, 314]) c.rect(x, dy + 6, 3, 12, "#7A5C47");
  for (let x = 232; x < 320; x++) if (x % 3) c.set(x, dy + 19, "#F3B98E");
  c.rect(240, dy - 14, 2, 14, "#5C4033");
  c.rect(237, dy - 20, 8, 6, "#37343A");
  c.rect(238, dy - 19, 6, 4, "#FFD27A");
  c.set(240, dy - 18, "#FFF3C4");
  lightPool(c, 241, dy - 17, 12, 9, "#FFE3A0", 0.6);
  return c;
}

// ---------------------------------------------------------------------------------------------
// 3. Vườn đêm đom đóm
// ---------------------------------------------------------------------------------------------
function starryNight(): PixelCanvas {
  const c = new PixelCanvas(37);
  c.vgrad(0, 84, ["#141230", "#1E1B42", "#2A2A5C", "#363C72", "#43508A"]);
  for (let i = 0; i < 170; i++) c.set(c.ri(0, 319), c.ri(0, 70), c.pick(["#FFFFFF", "#FFF4C8", "#C9D4FF", "#8E96C8"]));
  for (let i = 0; i < 9; i++) {
    const x = c.ri(10, 310);
    const y = c.ri(6, 56);
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] as const) c.set(x + dx, y + dy, dx || dy ? "#C9D4FF" : "#FFFFFF");
    c.set(x + 2, y, "#6E78B0");
    c.set(x - 2, y, "#6E78B0");
  }
  // Crescent moon with a soft halo.
  c.ditherFill(30, 4, 100, 58, "#1E1B42", "#3A3F78", (x, y) => 1 - Math.hypot(x - 64, y - 28) / 30, (x, y) => Math.hypot(x - 64, y - 28) < 30);
  c.shaded(64, 28, 13, 13, ["#FFFBE6", "#FFF1BE", "#EBD58C"]);
  c.oval(70, 24, 12, 12, "#2A2A5C");
  c.ditherFill(56, 14, 84, 44, "#2A2A5C", "#363C72", () => 0.3, (x, y) => c.get(x, y) === "#2A2A5C");
  // Layered forest.
  c.hill(72, 5, 100, 0.5, ["#22304E", "#1E2A46", "#1A253E"], 100);
  for (let x = 0; x < 320; x += 7) pine(c, x + c.ri(-2, 2), c.ridgeAt(72, 5, 100, 0.5, x) + 4, c.ri(16, 28), ["#263A58", "#1E2E4A", "#16223A"]);
  c.hill(88, 4, 70, 1.9, ["#25453F", "#1F3B37", "#1A322F"], 104);
  for (let x = 3; x < 320; x += 11) c.shaded(x, c.ridgeAt(88, 4, 70, 1.9, x) + 2, c.ri(6, 10), c.ri(4, 7), ["#2E5249", "#25453F", "#1A322F"]);
  c.vgrad(98, 160, ["#2F5246", "#2A4A40", "#244139", "#1F3A33"]);
  grassTufts(c, 100, 158, ["#3E6B57", "#35604E", "#4C7A62"], 520);
  flowers(c, 104, 156, ["#C9D4FF", "#E8D8FF", "#FFF4C8"], 60);
  // Stone lanterns with warm light pools.
  for (const [x, base] of [[70, 132], [252, 140]] as const) {
    lightPool(c, x, base - 2, 34, 12, "#E9C46A", 0.7);
    lightPool(c, x, base - 22, 16, 14, "#FFD27A", 0.5);
    stoneLantern(c, x, base, true);
  }
  // Path of stepping stones between them.
  for (let i = 0; i < 7; i++) c.shaded(110 + i * 20, 146 - Math.sin(i / 2) * 6, 6, 2.5, ["#7D8AA8", "#5E6A86", "#45506A"]);
  // Fireflies.
  for (let i = 0; i < 46; i++) {
    const x = c.ri(4, 316);
    const y = c.ri(60, 150);
    c.tint(x - 1, y, "#E9C46A", 0.35);
    c.tint(x + 1, y, "#E9C46A", 0.35);
    c.tint(x, y - 1, "#E9C46A", 0.35);
    c.tint(x, y + 1, "#E9C46A", 0.35);
    c.set(x, y, c.pick(["#FFE57A", "#FFF3B0", "#F5D35A"]));
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 4. Sân vườn trà đạo Kyoto
// ---------------------------------------------------------------------------------------------
function zenCourtyard(): PixelCanvas {
  const c = new PixelCanvas(41);
  c.vgrad(0, 50, ["#DCEBE2", "#E8F0E6", "#F3F2E4"]);
  // Bamboo grove: stalks with nodes and leaf sprigs.
  const stalk = (x: number, w: number, tones: readonly [string, string, string], bottom: number) => {
    for (let y = 0; y < bottom; y++) {
      for (let i = 0; i < w; i++) c.set(x + i, y, i === 0 ? tones[0] : i === w - 1 ? tones[2] : tones[1]);
      if ((y + x) % 15 === 0) {
        for (let i = -1; i <= w; i++) c.set(x + i, y, tones[2]);
        c.set(x + w, y + 1, tones[2]);
      }
    }
  };
  for (let i = 0; i < 26; i++) stalk(c.ri(0, 316), 3, ["#B7D3A8", "#9CC596", "#7FAF76"], 66);
  for (let i = 0; i < 18; i++) stalk(c.ri(0, 314), 4, ["#A7CF95", "#7FAF76", "#5E8C61"], 66);
  for (let i = 0; i < 140; i++) {
    const x = c.ri(0, 318);
    const y = c.ri(2, 56);
    const dir = c.rand() < 0.5 ? -1 : 1;
    const col = c.pick(["#7FAF76", "#9CC596", "#5E8C61", "#B7D3A8"]);
    for (let k = 0; k < 5; k++) c.set(x + dir * k, y + Math.floor(k / 2), col);
    c.set(x + dir * 2, y + 2, col);
  }
  // Plaster wall with a dark tiled cap.
  c.rect(0, 52, 320, 3, "#5A5560");
  for (let x = 0; x < 320; x += 4) c.set(x, 51, "#6E6874");
  c.rect(0, 55, 320, 9, "#EFE7D6");
  c.rect(0, 63, 320, 1, "#D3C8B2");
  // Raked white sand with ripples.
  c.rect(0, 64, 320, 96, "#F3EDE0");
  for (let y = 66; y < 160; y += 3) for (let x = 0; x < 320; x++) if ((x + Math.round(Math.sin(x / 9 + y) * 1.5)) % 2 === 0) c.set(x, y + Math.round(Math.sin(x / 14) * 1), "#E1D7C4");
  // Rocks with moss islands and concentric rakes.
  for (const [x, y, r] of [[52, 98, 12], [130, 120, 8]] as const) {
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
  return c;
}

// ---------------------------------------------------------------------------------------------
// 5. Bờ biển san hô
// ---------------------------------------------------------------------------------------------
function coralCove(): PixelCanvas {
  const c = new PixelCanvas(53);
  c.vgrad(0, 52, ["#9FD6EE", "#BDE4F2", "#DDF2F6", "#EEF8F6"]);
  cloud(c, 70, 18, 40);
  cloud(c, 230, 12, 56);
  // Ocean: turquoise to cerulean, foam crests.
  c.vgrad(52, 104, ["#3F8FC0", "#4A9CC4", "#5FB3CF", "#7FC8D8", "#9ED9D8"]);
  for (let y = 56; y < 100; y += 5) {
    const off = c.ri(0, 12);
    for (let x = off; x < 320; x += c.ri(14, 24)) {
      const w = c.ri(4, 9);
      for (let i = 0; i < w; i++) c.set(x + i, y - Math.round(Math.sin((i / w) * Math.PI) * 1.5), i % 3 ? "#FFFFFF" : "#DFF3F5");
    }
  }
  // Coral reef in the shallows.
  for (let i = 0; i < 12; i++) {
    const x = c.ri(10, 310);
    const base = c.ri(98, 104);
    const col = c.pick(["#F29B9B", "#E77A8A", "#F5B77F", "#F7A8B8"]);
    for (let b = 0; b < 4; b++) {
      const dx = c.ri(-5, 5);
      c.line(x, base, x + dx, base - c.ri(4, 9), col);
      c.set(x + dx, base - 9, "#FFD2D2");
    }
  }
  // Shore foam.
  for (let x = 0; x < 320; x++) {
    const y = 104 + Math.round(Math.sin(x / 13) * 2);
    c.set(x, y, "#FFFFFF");
    if (x % 3) c.set(x, y + 1, "#E7F6F4");
  }
  c.vgrad(106, 160, ["#F7E6C0", "#F3DDB0", "#EDD3A2", "#E5C893"]);
  for (let x = 0; x < 320; x++) c.set(x, 106 + Math.round(Math.sin(x / 13) * 2), "#D9C9A4");
  c.speckle(0, 108, 320, 52, ["#E5C893", "#FFF0CF", "#D9B57E", "#F7E6C0"], 900);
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
  palm(26, 150, 0.8);
  palm(296, 154, -0.9);
  // Seashells and a starfish.
  for (const [x, y, col] of [[110, 132, "#F7C6D3"], [170, 146, "#FFF4E0"], [214, 128, "#F5B77F"], [250, 148, "#F7C6D3"]] as const) {
    c.shaded(x, y, 3, 2.4, ["#FFFFFF", col, "#D9A7A0"]);
    c.set(x - 1, y, "#D9A7A0");
    c.set(x + 1, y, "#D9A7A0");
    c.set(x, y + 2, "#B98A80");
  }
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
    c.line(150, 120, 150 + Math.cos(a) * 4, 120 + Math.sin(a) * 4, "#E08E45");
  }
  c.set(150, 120, "#F5B77F");
  return c;
}

// ---------------------------------------------------------------------------------------------
// 6. Khu rừng nấm cổ tích
// ---------------------------------------------------------------------------------------------
function mushroomForest(): PixelCanvas {
  const c = new PixelCanvas(67);
  c.vgrad(0, 100, ["#5E8C61", "#77A37A", "#93BC8F", "#A9CCA0", "#B9D6AE"]);
  // Canopy.
  for (let i = 0; i < 70; i++) c.shaded(c.ri(-10, 330), c.ri(-6, 26), c.ri(10, 22), c.ri(6, 12), ["#6E9E6B", "#4E7E55", "#3F6B4B"]);
  c.speckle(0, 0, 320, 34, ["#8FB289", "#A7D38F", "#3F6B4B"], 500, (x, y) => ["#6E9E6B", "#4E7E55", "#3F6B4B"].includes(c.get(x, y)));
  // Distant trunks.
  for (let i = 0; i < 9; i++) {
    const x = c.ri(0, 312);
    c.rect(x, 20, c.ri(4, 7), 80, c.pick(["#8DA889", "#7E9C7C"]));
  }
  // Ground and winding brook.
  c.vgrad(96, 160, ["#8DBA7C", "#7FA66E", "#6E9662", "#61895A"]);
  for (let y = 96; y < 160; y++) {
    const k = (y - 96) / 64;
    const cx = 175 + Math.sin(y / 12) * 14 + k * 60;
    const half = 2 + k * 13;
    for (let x = Math.round(cx - half); x <= cx + half; x++) c.set(x, y, Math.abs(x - cx) > half - 1.2 ? "#5C98AE" : (x + y) % 7 === 0 ? "#FFFFFF" : y % 4 === 0 && x % 3 === 0 ? "#B9E1EE" : "#8FC8DF");
    if (y % 5 === 0) {
      c.shaded(cx - half - 2, y, 2, 1.4, ["#C9C5BE", "#A19C95", "#77726C"]);
      c.shaded(cx + half + 2, y + 2, 2, 1.4, ["#C9C5BE", "#A19C95", "#77726C"]);
    }
  }
  // Sunbeams through the canopy.
  for (const bx of [70, 150, 240]) for (let y = 20; y < 150; y++) for (let w = 0; w < 14; w++) if ((w + y) % 2 === 0) c.tint(bx + w + (y - 20) * 0.45, y, "#FFF6D2", 0.22);
  // Mossy ancient trunks.
  for (const [x, w] of [[18, 16], [112, 12], [292, 20]] as const) {
    for (let y = 12; y < 112; y++) for (let i = 0; i < w; i++) c.set(x + i, y, i < 3 ? "#9C7A5B" : i > w - 4 ? "#5C4033" : "#7A5C47");
    for (let i = 0; i < 40; i++) c.rect(x + c.ri(2, w - 3), c.ri(14, 108), 1, c.ri(2, 5), "#5C4033");
    c.speckle(x - 2, 60, w + 4, 52, ["#8FB289", "#A7D38F", "#6E9E6B"], 90, (px, py) => ["#9C7A5B", "#7A5C47", "#5C4033"].includes(c.get(px, py)));
    c.shaded(x + w / 2, 113, w * 0.8, 3, ["#7FAF76", "#5E8C61", "#3F6B4B"]);
  }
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
  shroom(60, 132, 2.2);
  shroom(82, 138, 1.3);
  shroom(250, 128, 2.6);
  shroom(226, 142, 1.4);
  shroom(140, 112, 1);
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
  for (const [x, y] of [[36, 150], [104, 154], [200, 150], [282, 152], [160, 122]] as const) fern(x, y);
  grassTufts(c, 100, 158, ["#5E8C61", "#8FB289", "#4E7E55"], 380, (x, y) => !c.get(x, y).startsWith("#8F") || c.get(x, y) === "#8FB289");
  flowers(c, 104, 156, ["#FFF4E0", "#F7C6D3", "#F6E2A6"], 50);
  return c;
}

// ---------------------------------------------------------------------------------------------
// 7. Nhà kính thực vật
// ---------------------------------------------------------------------------------------------
function greenhouse(): PixelCanvas {
  const c = new PixelCanvas(79);
  const iron = "#4F5A5C";
  // Glass, lighter toward the top.
  c.vgrad(0, 86, ["#F3FAFA", "#E4F3F5", "#D2EBEF", "#C4E3E8"]);
  // Arched roof ribs and pane grid.
  for (let x = 0; x < 320; x++) {
    const y = Math.round(26 - Math.sin((x / 320) * Math.PI) * 22);
    c.set(x, y, iron);
    c.set(x, y + 1, "#6E7A7C");
    for (let yy = 0; yy < y; yy++) c.set(x, yy, (x + yy) % 2 ? "#EAF6F7" : "#DCEFF2");
  }
  for (let x = 0; x <= 320; x += 32) c.rect(x, 0, 2, 86, iron);
  for (let y = 30; y < 86; y += 18) c.rect(0, y, 320, 1, "#6E7A7C");
  for (let x = 16; x < 320; x += 32) c.rect(x, 26, 1, 60, "#8E9A9C");
  // Sun glints and rays.
  for (let i = 0; i < 40; i++) c.set(c.ri(0, 319), c.ri(28, 84), "#FFFFFF");
  for (const bx of [40, 160, 250]) for (let y = 8; y < 150; y++) for (let w = 0; w < 10; w++) if ((w + y) % 2 === 0) c.tint(bx + w + (y - 8) * 0.35, y, "#FFF6D2", 0.18);
  // Back bed of lush foliage.
  for (let i = 0; i < 40; i++) c.shaded(c.ri(0, 320), c.ri(66, 84), c.ri(6, 12), c.ri(4, 8), c.pick([["#A7D38F", "#7FB36F", "#5E8C61"], ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
  c.speckle(0, 58, 320, 30, ["#F7A8B8", "#FFFFFF", "#F6E2A6", "#C3A3E0"], 70, (x, y) => ["#7FB36F", "#6FAE6A", "#A7D38F", "#9CCB86"].includes(c.get(x, y)));
  // Tiled floor with sunlit patches.
  for (let y = 88; y < 160; y++) {
    const k = (y - 88) / 72;
    const size = Math.round(6 + k * 10);
    for (let x = 0; x < 320; x++) {
      const tx = Math.floor((x - 160) / size + 100);
      const ty = Math.floor((y - 88) / (size * 0.6));
      const grout = (x - 160 + 1000 * size) % size === 0 || (y - 88) % Math.max(2, Math.round(size * 0.6)) === 0;
      c.set(x, y, grout ? "#CDBFAA" : (tx + ty) % 2 ? "#EFE6D8" : "#E3D5C1");
    }
  }
  c.rect(0, 86, 320, 2, "#B9AB95");
  for (const [x, y] of [[90, 120], [230, 132]] as const) lightPool(c, x, y, 40, 12, "#FFF6D2", 0.6);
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
      c.shaded(x + 4, y - 12, c.ri(4, 6), c.ri(3, 5), c.pick([["#A7D38F", "#7FB36F", "#5E8C61"], ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
      if (c.rand() < 0.6) {
        const col = c.pick(["#F7A8B8", "#F6E2A6", "#C3A3E0", "#FFFFFF"]);
        c.set(x + 3, y - 15, col);
        c.set(x + 5, y - 14, col);
      }
    }
  };
  shelf(6, 92, 96);
  shelf(6, 92, 122);
  shelf(230, 316, 100);
  shelf(230, 316, 126);
  // Hanging flower baskets.
  for (const x of [70, 160, 250]) {
    c.line(x - 6, 26 - Math.round(Math.sin((x / 320) * Math.PI) * 22) + 2, x, 44, "#8A6A55");
    c.line(x + 6, 26 - Math.round(Math.sin((x / 320) * Math.PI) * 22) + 2, x, 44, "#8A6A55");
    c.shaded(x, 50, 9, 4, ["#C9A47E", "#B08968", "#7A5C47"], "#5C4033");
    c.shaded(x, 46, 9, 3, ["#A7D38F", "#7FB36F", "#5E8C61"]);
    for (let i = 0; i < 6; i++) {
      const vx = x - 8 + i * 3;
      for (let k = 0; k < c.ri(4, 12); k++) c.set(vx, 52 + k, k % 3 === 0 ? "#9CCB86" : "#5E8C61");
    }
    c.speckle(x - 9, 43, 18, 6, ["#F7A8B8", "#F6E2A6", "#FFFFFF", "#E77A8A"], 14);
  }
  // Big potted plants in front.
  for (const [x, s] of [[150, 1.2], [196, 1]] as const) {
    c.rect(x - 8 * s, 140, 16 * s, 12, "#E07A5F");
    c.rect(x - 9 * s, 138, 18 * s, 3, "#F09A80");
    c.rect(x + 5 * s, 141, 3 * s, 11, "#B85C45");
    for (let i = 0; i < 9; i++) c.shaded(x + c.ri(-12, 12) * s, 134 - c.ri(0, 18) * s, 5 * s, 3 * s, c.pick([["#A7D38F", "#7FB36F", "#5E8C61"], ["#9CCB86", "#6FAE6A", "#4E8C52"]] as const));
  }
  return c;
}

// ---------------------------------------------------------------------------------------------
// 8. Thảo nguyên cối xay gió
// ---------------------------------------------------------------------------------------------
function windmillHills(): PixelCanvas {
  const c = new PixelCanvas(97);
  c.vgrad(0, 70, ["#8CC6EA", "#A6D3EE", "#C4E2F4", "#DDEEF7", "#EEF6F8"]);
  cloud(c, 54, 20, 64);
  cloud(c, 170, 10, 40);
  cloud(c, 262, 28, 70);
  c.hill(58, 6, 150, 0.2, ["#B6DDAA", "#A3D296", "#92C686"], 90);
  c.hill(70, 8, 110, 1.6, ["#9CCB94", "#86BE80", "#74B072"], 110);
  // Cottage and windmill on the ridge.
  const ridge = (x: number) => c.ridgeAt(70, 8, 110, 1.6, x);
  const hx = 92;
  const hb = ridge(hx) + 4;
  c.rect(hx - 12, hb - 14, 24, 14, "#FFF4E0");
  c.rect(hx + 8, hb - 14, 4, 14, "#E8D9BE");
  c.tri(hx - 15, hb - 14, hx + 15, hb - 14, hx, hb - 26, "#C8553D");
  c.line(hx - 15, hb - 14, hx, hb - 26, "#E07A5F");
  for (let y = hb - 24; y < hb - 14; y += 2) c.line(hx - (y - (hb - 26)) * 1.2, y, hx + (y - (hb - 26)) * 1.2, y, "#B4483A");
  c.rect(hx + 5, hb - 28, 3, 6, "#8E877F");
  c.rect(hx - 3, hb - 8, 5, 8, "#9C7A5B");
  c.rect(hx - 10, hb - 11, 5, 4, "#8FC1E3");
  c.set(hx - 8, hb - 11, "#FFFFFF");
  c.rect(hx + 4, hb - 11, 5, 4, "#8FC1E3");
  const wx = 222;
  const wb = ridge(wx) + 6;
  c.tri(wx - 11, wb, wx + 11, wb, wx - 6, wb - 40, "#F2E6D0");
  c.tri(wx - 6, wb - 40, wx + 11, wb, wx + 6, wb - 40, "#F2E6D0");
  c.tri(wx + 2, wb - 40, wx + 11, wb, wx + 6, wb - 40, "#DCCBB5");
  c.rect(wx - 3, wb - 10, 6, 10, "#9C7A5B");
  c.rect(wx - 2, wb - 26, 4, 4, "#8FC1E3");
  c.tri(wx - 9, wb - 40, wx + 9, wb - 40, wx, wb - 50, "#9C7A5B");
  const hubX = wx;
  const hubY = wb - 43;
  for (const a of [0.5, 0.5 + Math.PI / 2, 0.5 + Math.PI, 0.5 + (3 * Math.PI) / 2]) {
    const ex = hubX + Math.cos(a) * 30;
    const ey = hubY + Math.sin(a) * 30;
    c.line(hubX, hubY, ex, ey, "#7A5C47", 2);
    const px = Math.cos(a + Math.PI / 2) * 6;
    const py = Math.sin(a + Math.PI / 2) * 6;
    for (let t = 0.3; t <= 1; t += 0.02) {
      const sx = hubX + Math.cos(a) * 30 * t;
      const sy = hubY + Math.sin(a) * 30 * t;
      c.line(sx, sy, sx + px, sy + py, Math.round(t * 50) % 4 === 0 ? "#B08968" : "#FFFDF8");
    }
  }
  c.shaded(hubX, hubY, 2, 2, ["#B08968", "#7A5C47", "#5C4033"]);
  c.hill(98, 5, 90, 2.6, ["#7DBA7A", "#6CAE6C", "#5FA866"], 160);
  // White fence across the field.
  for (let x = 0; x < 320; x += 8) {
    const y = c.ridgeAt(98, 5, 90, 2.6, x) + 6;
    c.rect(x, y - 9, 2, 10, "#FFFDF8");
    c.set(x + 1, y - 9, "#E4DDD6");
    c.rect(x, y - 6, 8, 1, "#FFFDF8");
    c.rect(x, y - 3, 8, 1, "#E4DDD6");
  }
  // Tulip rows in perspective.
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
  grassTufts(c, 104, 158, ["#6CAE6C", "#4E8C52", "#8FC383"], 200);
  return c;
}

const SCENES: Record<Scene320Id, () => PixelCanvas> = {
  "sakura-meadow": sakuraMeadow,
  "sunset-lakeside": sunsetLakeside,
  "starry-night": starryNight,
  "zen-courtyard": zenCourtyard,
  "coral-cove": coralCove,
  "mushroom-forest": mushroomForest,
  greenhouse,
  "windmill-hills": windmillHills,
};

export const SCENE320_IDS = Object.keys(SCENES) as Scene320Id[];
export const isScene320 = (id: string): id is Scene320Id => id in SCENES;

const pixels = new Map<string, string[]>();
/** The scene's 320×160 colours, row-major (cached). */
export function scenePixels(id: Scene320Id): string[] {
  let p = pixels.get(id);
  if (!p) {
    p = SCENES[id]().px;
    pixels.set(id, p);
  }
  return p;
}

const urls = new Map<string, string>();
/** Browser only: the scene as a PNG data URL (cached). */
export function sceneDataUrl(id: Scene320Id): string | null {
  if (typeof document === "undefined") return null;
  const hit = urls.get(id);
  if (hit) return hit;
  const px = scenePixels(id);
  const canvas = document.createElement("canvas");
  canvas.width = ART_W;
  canvas.height = ART_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(ART_W, ART_H);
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
