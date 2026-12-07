/*
 * Original procedural pixel scenes for the Gaia garden backgrounds, drawn on a 240×120 grid
 * (one rect per run of pixels, rendered as crisp SVG). They stand in for the preset images until
 * real files are dropped into public/images/garden/<preset-id>.{jpg,png,webp}.
 *
 * Ground starts around row 50, so the garden's plants and companions (which stand in the lower
 * ~62% of the scene) always sit on grass, deck or stone.
 */

export type Px = [x: number, y: number, w: number, h: number, fill: string];
export const SCENE_W = 240;
export const SCENE_H = 120;

const OUT = "#37343A";

class Canvas {
  r: Px[] = [];
  private seed: number;
  constructor(seed: number) {
    this.seed = seed;
  }
  rand() {
    this.seed = (this.seed * 1664525 + 1013904223) % 4294967296;
    return this.seed / 4294967296;
  }
  /** Rounded to whole pixels and clipped to the grid. */
  rect(x: number, y: number, w: number, h: number, fill: string) {
    const x0 = Math.max(0, Math.round(x));
    const y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(SCENE_W, Math.round(x) + Math.round(w));
    const y1 = Math.min(SCENE_H, Math.round(y) + Math.round(h));
    if (x1 > x0 && y1 > y0) this.r.push([x0, y0, x1 - x0, y1 - y0, fill]);
  }
  /** Horizontal bands from `top` to `bottom` (a stepped gradient). */
  bands(top: number, bottom: number, colors: string[]) {
    const h = (bottom - top) / colors.length;
    colors.forEach((c, i) => this.rect(0, top + i * h, SCENE_W, Math.ceil(h) + 1, c));
  }
  /** Stepped ellipse, optional outline. */
  oval(cx: number, cy: number, rx: number, ry: number, fill: string, outline?: string) {
    for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) {
      const t = (y - cy) / ry;
      const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
      if (outline) this.rect(cx - half - 1, y, half * 2 + 2, 1, outline);
      this.rect(cx - half, y, half * 2, 1, fill);
    }
  }
  /** A cloud of overlapping ovals (tree crowns, bushes) with speckled highlights. */
  crown(cx: number, cy: number, r: number, base: string, light: string, dark: string, speck = 0.12) {
    const blobs: Array<[number, number, number]> = [
      [0, 0, r],
      [-r * 0.7, r * 0.25, r * 0.7],
      [r * 0.7, r * 0.2, r * 0.72],
      [-r * 0.3, -r * 0.45, r * 0.65],
      [r * 0.35, -r * 0.4, r * 0.6],
    ];
    for (const [dx, dy, br] of blobs) this.oval(cx + dx, cy + dy + 1, br, br * 0.75, dark);
    for (const [dx, dy, br] of blobs) this.oval(cx + dx, cy + dy, br, br * 0.72, base);
    for (let i = 0; i < r * r * speck; i++) {
      const a = this.rand() * Math.PI * 2;
      const d = this.rand() * r * 0.9;
      this.rect(cx + Math.cos(a) * d * 1.2, cy - Math.abs(Math.sin(a)) * d * 0.7, 1 + Math.round(this.rand()), 1, light);
    }
  }
  /** Scatter single pixels inside a box. */
  speckle(x: number, y: number, w: number, h: number, colors: string[], n: number) {
    for (let i = 0; i < n; i++) this.rect(x + this.rand() * w, y + this.rand() * h, 1, 1, colors[Math.floor(this.rand() * colors.length)]);
  }
}

function clouds(c: Canvas, y: number, color = "#FFFFFF") {
  for (const [x, yy, w] of [
    [24, y, 26],
    [118, y - 6, 34],
    [190, y + 4, 22],
  ] as const) {
    c.rect(x, yy + 2, w, 4, color);
    c.rect(x + 4, yy, w - 10, 2, color);
    c.rect(x + w * 0.4, yy - 2, w * 0.35, 2, color);
  }
}

// --------------------------------------------------------------------------------- 1. Vườn Anh Đào
function sakuraCourtyard(): Px[] {
  const c = new Canvas(11);
  c.bands(0, 52, ["#FBE3EA", "#FCE9EE", "#FDEFF1", "#FEF4F2", "#FFF8F2"]);
  clouds(c, 12);
  // Cottage (back left): cream walls, rose roof, door and windows.
  c.rect(30, 30, 46, 22, OUT);
  c.rect(31, 31, 44, 21, "#FFF3E2");
  for (let i = 0; i < 12; i++) c.rect(26 + i, 30 - i, 54 - i * 2, 1, i === 11 ? OUT : i % 3 === 0 ? "#B8566F" : "#D77992");
  c.rect(26, 30, 54, 1, OUT);
  c.rect(48, 40, 9, 12, "#9C6B52");
  c.rect(48, 40, 9, 1, OUT);
  c.rect(55, 46, 1, 1, "#F6E2A6");
  for (const x of [35, 63]) {
    c.rect(x, 37, 8, 7, OUT);
    c.rect(x + 1, 38, 6, 5, "#CFE3F2");
    c.rect(x + 1, 40, 6, 1, OUT);
    c.rect(x + 3, 38, 1, 5, OUT);
    c.rect(x, 44, 8, 1, "#D77992");
  }
  // Ground.
  c.rect(0, 52, SCENE_W, 68, "#C6DDB8");
  for (let y = 58; y < 120; y += 7) c.rect(0, y, SCENE_W, 2, "#BAD4AB");
  c.speckle(0, 54, SCENE_W, 66, ["#AFCB9F", "#D7E8C9"], 260);
  // White picket fence.
  c.rect(0, 50, SCENE_W, 1, "#E6DCD2");
  c.rect(0, 53, SCENE_W, 1, "#E6DCD2");
  for (let x = 1; x < SCENE_W; x += 5) {
    c.rect(x, 46, 3, 10, OUT);
    c.rect(x + 1, 46, 1, 9, "#FFFFFF");
    c.rect(x + 1, 45, 1, 1, OUT);
  }
  // Stone path winding to the cottage door.
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 52 + Math.sin(t * 3) * 26 + t * 50;
    const y = 58 + t * 56;
    c.oval(x, y, 5 + t * 6, 2 + t * 2.5, "#D9D3CF", "#A89F9E");
    c.rect(x - 2, y - 1, 3, 1, "#EEEAE6");
  }
  // Wooden bench (right middle).
  c.rect(168, 70, 34, 3, OUT);
  c.rect(169, 70, 32, 2, "#B98663");
  c.rect(168, 64, 34, 2, "#9C6B52");
  c.rect(170, 73, 2, 6, OUT);
  c.rect(198, 73, 2, 6, OUT);
  // Cherry trees.
  for (const [x, y, r] of [
    [16, 30, 22],
    [212, 26, 26],
    [134, 34, 16],
  ] as const) {
    c.rect(x - 2, y + 4, 5, 64 - y, "#7D5A4A");
    c.rect(x - 2, y + 4, 1, 64 - y, OUT);
    c.rect(x + 2, y + 4, 1, 64 - y, "#5E4337");
    c.crown(x, y, r, "#F4B8C8", "#FCE3EA", "#D98FA6", 0.1);
  }
  // Drifting petals.
  c.speckle(0, 4, SCENE_W, 110, ["#F4B8C8", "#FFFFFF"], 70);
  return c.r;
}

// ------------------------------------------------------------------------------- 2. Bờ Sông Dã Ngoại
function lakesidePicnic(): Px[] {
  const c = new Canvas(23);
  c.bands(0, 46, ["#CFE6F5", "#D8EBF6", "#E2F0F6", "#ECF5F4", "#F5F8EF"]);
  // Sun.
  c.oval(200, 14, 8, 8, "#F6E2A6", "#E8C46A");
  c.oval(198, 12, 3, 3, "#FFFBF0");
  clouds(c, 14);
  // Far tree line.
  for (let x = -6; x < SCENE_W + 8; x += 11) c.crown(x, 42 + ((x * 7) % 5), 8, "#9DBF92", "#B9D3AC", "#86AA7E", 0.05);
  // Meadow.
  c.rect(0, 46, SCENE_W, 74, "#CBE2B5");
  for (let y = 52; y < 120; y += 6) c.rect(0, y, SCENE_W, 1, "#BFD9A8");
  c.speckle(0, 48, SCENE_W, 72, ["#F6E2A6", "#FFFFFF", "#B5D49D"], 220);
  // River from the back right to the front right.
  for (let y = 50; y < 120; y++) {
    const t = (y - 50) / 70;
    const cx = 150 + t * 50 + Math.sin(t * 4) * 6;
    const half = 9 + t * 24;
    c.rect(cx - half - 2, y, half * 2 + 4, 1, "#E9DCC0");
    c.rect(cx - half, y, half * 2, 1, y % 4 === 0 ? "#9CCBE8" : "#8DC0E2");
  }
  c.speckle(150, 56, 80, 60, ["#D6ECF8"], 40);
  // Wooden bridge arching over the river.
  for (let i = 0; i < 44; i++) {
    const t = i / 43;
    const y = 66 - Math.sin(t * Math.PI) * 7;
    c.rect(150 + i, y, 1, 3, i % 4 === 0 ? "#7D5A4A" : "#B98663");
    c.rect(150 + i, y - 5, 1, 1, "#7D5A4A");
    if (i % 7 === 0) c.rect(150 + i, y - 5, 1, 5, "#7D5A4A");
  }
  // Hydrangea bushes (left).
  for (const [x, y, col, light] of [
    [14, 66, "#A9B8E8", "#D6DEF7"],
    [34, 62, "#C3A9E0", "#E4D6F3"],
    [8, 84, "#93B3E3", "#CFE0F6"],
  ] as const) {
    c.crown(x, y, 11, "#7FA77A", "#9CC394", "#6A8F66", 0.02);
    for (let i = 0; i < 9; i++) c.oval(x - 8 + c.rand() * 16, y - 4 + c.rand() * 7, 2.5, 2, col, light);
  }
  // Picnic table with a checked cloth (front left-centre).
  c.rect(62, 92, 46, 3, OUT);
  for (let x = 63; x < 107; x += 4) c.rect(x, 89, 4, 3, (x / 4) % 2 < 1 ? "#E58FA3" : "#FFFFFF");
  c.rect(62, 88, 46, 1, OUT);
  c.rect(66, 95, 3, 10, "#7D5A4A");
  c.rect(101, 95, 3, 10, "#7D5A4A");
  c.rect(58, 100, 54, 2, "#9C6B52");
  c.rect(80, 84, 6, 4, "#F6E2A6");
  c.rect(80, 84, 6, 1, OUT);
  c.rect(90, 85, 4, 3, "#D77992");
  return c.r;
}

// ------------------------------------------------------------------------------- 3. Tiệm Trà Phố Cổ
function teaShop(): Px[] {
  const c = new Canvas(37);
  c.bands(0, 50, ["#F7D9CF", "#F9E2D3", "#FBEAD8", "#FCF0DE", "#FDF5E6"]);
  clouds(c, 10, "#FFF6EE");
  // Row of wooden shop fronts.
  for (const [x, w, roof, wall] of [
    [0, 62, "#5E5A6B", "#B98663"],
    [62, 70, "#4F5A6E", "#A9764F"],
    [132, 56, "#5E5A6B", "#C1906A"],
  ] as const) {
    c.rect(x, 18, w, 34, OUT);
    c.rect(x + 1, 22, w - 2, 30, wall);
    for (let i = 0; i < 6; i++) c.rect(x - 3 + i, 18 + i, w + 6 - i * 2, 1, i === 0 ? OUT : roof);
    for (let px = x + 3; px < x + w - 2; px += 6) c.rect(px, 24, 1, 28, "#7D5A4A");
    // Noren curtain + sign.
    c.rect(x + w / 2 - 12, 30, 24, 8, "#5B86B5");
    for (let i = 0; i < 4; i++) c.rect(x + w / 2 - 12 + i * 6, 38, 5, 3, "#5B86B5");
    c.rect(x + w / 2 - 4, 32, 8, 4, "#FFFBF6");
    c.rect(x + w / 2 - 6, 24, 12, 4, OUT);
    c.rect(x + w / 2 - 5, 25, 10, 2, "#F6E2A6");
    // Hanging lantern.
    c.rect(x + 6, 26, 5, 7, OUT);
    c.rect(x + 7, 27, 3, 5, "#E86B5A");
    c.rect(x + 7, 29, 3, 1, "#F6B48F");
  }
  // Cobbled street.
  c.rect(0, 52, SCENE_W, 68, "#D8CFC6");
  for (let y = 54; y < 120; y += 4)
    for (let x = (y / 4) % 2 ? 0 : 4; x < SCENE_W; x += 8) c.rect(x, y, 7, 3, (x + y) % 3 ? "#E4DCD3" : "#CEC4BA");
  // Wooden terrace deck (front left).
  c.rect(0, 84, 120, 36, OUT);
  for (let y = 85; y < 120; y += 4) c.rect(0, y, 119, 3, y % 8 === 1 ? "#C79A70" : "#B98663");
  c.rect(0, 84, 120, 1, "#E2C29B");
  for (let x = 6; x < 120; x += 28) c.rect(x, 78, 3, 6, "#7D5A4A");
  c.rect(0, 78, 120, 2, "#9C6B52");
  // Stone lantern (tōrō) on the right.
  c.rect(172, 90, 16, 4, OUT);
  c.rect(173, 90, 14, 3, "#B7B2AE");
  c.rect(177, 74, 6, 16, "#A8A29E");
  c.rect(170, 70, 20, 4, OUT);
  c.rect(171, 70, 18, 3, "#B7B2AE");
  c.rect(174, 62, 12, 8, "#A8A29E");
  c.rect(177, 64, 6, 4, "#F6E2A6");
  for (let i = 0; i < 4; i++) c.rect(170 + i * 2, 58 + i, 20 - i * 4, 1, i === 0 ? OUT : "#9B9590");
  c.rect(179, 54, 2, 4, "#9B9590");
  // Blooming sakura (right edge).
  c.rect(220, 30, 5, 30, "#7D5A4A");
  c.crown(222, 24, 24, "#F4B8C8", "#FCE3EA", "#D98FA6", 0.1);
  c.speckle(140, 20, 100, 90, ["#F4B8C8", "#FFFFFF"], 50);
  return c.r;
}

// ----------------------------------------------------------------------------- 4. Hoa Viên Cổ Điển
function classicalPavilion(): Px[] {
  const c = new Canvas(51);
  c.bands(0, 50, ["#DCEAF3", "#E3EEF2", "#EAF2EF", "#F1F5EA", "#F7F7EA"]);
  clouds(c, 12);
  // Far wall with a moon gate.
  c.rect(0, 36, SCENE_W, 16, "#F3EEE6");
  c.rect(0, 34, SCENE_W, 2, "#5E6B6A");
  c.oval(40, 46, 9, 10, "#C9DCC5");
  // Pavilion: curved tiled roof with upturned eaves, red pillars.
  const px = 132;
  c.rect(px, 30, 60, 22, "#F5E6D3");
  for (const x of [px + 2, px + 18, px + 38, px + 55]) {
    c.rect(x, 26, 4, 26, OUT);
    c.rect(x + 1, 26, 2, 26, "#C2433F");
  }
  c.rect(px - 2, 49, 64, 3, "#9B9590");
  for (let i = 0; i < 8; i++) {
    const inset = i * 3.2;
    c.rect(px - 10 + inset, 25 - i, 80 - inset * 2, 1, i === 7 ? OUT : i % 2 ? "#4E6B62" : "#5E7F74");
  }
  c.rect(px - 12, 25, 6, 1, OUT);
  c.rect(px - 13, 24, 2, 1, OUT);
  c.rect(px + 66, 25, 6, 1, OUT);
  c.rect(px + 71, 24, 2, 1, OUT);
  c.rect(px - 10, 26, 80, 1, "#C2433F");
  c.rect(px + 27, 14, 6, 4, "#C2433F");
  // Red lanterns.
  for (const x of [px + 8, px + 48]) {
    c.rect(x + 2, 27, 1, 3, OUT);
    c.oval(x + 2.5, 33, 3, 3, "#D9443F", OUT);
    c.rect(x + 1, 32, 3, 1, "#F59B74");
    c.rect(x + 2, 37, 1, 2, "#F6E2A6");
  }
  // Ground: stone courtyard.
  c.rect(0, 52, SCENE_W, 68, "#C9D8C0");
  c.speckle(0, 54, SCENE_W, 66, ["#B6C9AB", "#DCE7D2"], 200);
  // Zig-zag stone walkway.
  let x = 40;
  for (let y = 54; y < 120; y += 6) {
    x += y % 12 ? 14 : -10;
    c.rect(x - 1, y - 1, 26, 6, "#8E8885");
    c.rect(x, y, 24, 4, "#DAD5D0");
    c.rect(x + 2, y + 1, 6, 1, "#EEEAE6");
  }
  // Rockery (left).
  for (const [rx, ry, r] of [
    [18, 66, 12],
    [30, 60, 9],
    [10, 56, 7],
  ] as const) {
    c.oval(rx, ry, r, r * 0.9, "#A8A29E", OUT);
    c.oval(rx - r * 0.3, ry - r * 0.3, r * 0.4, r * 0.3, "#C8C3BF");
    c.rect(rx - 1, ry, 3, 2, "#6F6A67");
  }
  c.crown(36, 50, 9, "#8FB289", "#B7D1AE", "#6F936B", 0.06);
  // Koi / lotus pond (front right).
  c.oval(176, 98, 52, 16, "#6F9FC4", OUT);
  c.oval(176, 97, 50, 14, "#86B6DA");
  c.speckle(130, 86, 92, 24, ["#BFDDF0"], 30);
  for (const [lx, ly] of [
    [146, 94],
    [160, 104],
    [196, 92],
    [206, 102],
    [182, 108],
  ] as const) {
    c.oval(lx, ly, 5, 2.5, "#7FA77A", "#5F8A5C");
    c.rect(lx - 1, ly - 3, 3, 2, "#F2A7BB");
    c.rect(lx, ly - 4, 1, 1, "#FFFFFF");
  }
  for (const [kx, ky, col] of [
    [170, 96, "#F08A4B"],
    [188, 100, "#FFFFFF"],
    [158, 99, "#F08A4B"],
  ] as const) {
    c.rect(kx, ky, 5, 2, col);
    c.rect(kx + 5, ky, 2, 1, col);
    c.rect(kx + 1, ky, 1, 1, "#E0433A");
  }
  return c.r;
}


// ------------------------------------------------------------------------------- Hoàng hôn bên hồ
function sunsetLakeside(): Px[] {
  const c = new Canvas(61);
  c.bands(0, 50, ["#B9A7D9", "#CDAFD8", "#E6B6C8", "#F4C1B0", "#F9D3A3", "#FBE2B4"]);
  // Low sun with rays and its glowing reflection.
  c.oval(150, 44, 12, 12, "#FFE7A8", "#F7C07A");
  c.oval(147, 41, 4, 3, "#FFF6DB");
  for (const [x, y, w] of [
    [20, 14, 30],
    [70, 22, 22],
    [190, 12, 34],
  ] as const) {
    c.rect(x, y, w, 2, "#F6CFC3");
    c.rect(x + 4, y - 1, w - 8, 1, "#FBE2D6");
  }
  // Far shore silhouette.
  for (let x = 0; x < SCENE_W; x += 3) {
    const h = Math.round(3 + 2 * Math.sin(x / 13) + 1.5 * Math.sin(x / 5));
    c.rect(x, 48 - h, 3, h + 2, "#8E7BA6");
  }
  // Lake: warm sunset water with a shimmering sun path.
  c.bands(50, 84, ["#E7B3B9", "#DDA6B6", "#C99BB6", "#B493B5"]);
  for (let y = 51; y < 84; y += 2) {
    const half = 4 + (y - 50) * 0.5;
    c.rect(150 - half + c.rand() * 4, y, half * 2 * (0.5 + c.rand() * 0.5), 1, y % 4 ? "#FFE7A8" : "#FBD38E");
  }
  c.speckle(0, 52, SCENE_W, 30, ["#F3C9C9"], 40);
  // Near shore: warm grass and sand.
  c.rect(0, 84, SCENE_W, 36, "#C9C78F");
  c.rect(0, 84, SCENE_W, 2, "#E9D8A6");
  for (let y = 90; y < 120; y += 6) c.rect(0, y, SCENE_W, 1, "#B8B57C");
  c.speckle(0, 86, SCENE_W, 34, ["#D9D79D", "#A9A86F"], 160);
  // Wooden pier out into the lake.
  for (let y = 66; y < 86; y++) {
    const half = 7 + (y - 66) * 0.35;
    c.rect(62 - half, y, half * 2, 1, y % 3 ? "#B98663" : "#9C6B52");
  }
  for (const x of [54, 70]) c.rect(x, 64, 2, 22, "#6E4E3F");
  c.rect(52, 64, 20, 1, "#6E4E3F");
  // Golden reeds along the shore.
  for (let i = 0; i < 46; i++) {
    const x = (i * 37) % SCENE_W;
    if (x > 44 && x < 82) continue;
    const h = 6 + ((i * 13) % 9);
    c.rect(x, 86 - h, 1, h, "#C9A55C");
    c.rect(x - 1, 86 - h - 2, 2, 3, "#E0B86A");
  }
  return c.r;
}

// ------------------------------------------------------------------------------- Vườn đêm đầy sao
function starryNight(): Px[] {
  const c = new Canvas(71);
  c.bands(0, 54, ["#1E1F45", "#25285A", "#2D3168", "#363B76", "#424884"]);
  // Stars (some brighter, with cross glints).
  c.speckle(0, 0, SCENE_W, 50, ["#FFFFFF", "#F6E2A6", "#C9C9F2"], 120);
  for (const [x, y] of [
    [30, 10],
    [96, 18],
    [140, 8],
    [210, 22],
    [60, 30],
  ] as const) {
    c.rect(x, y - 1, 1, 3, "#FFF6DB");
    c.rect(x - 1, y, 3, 1, "#FFF6DB");
  }
  // Crescent moon.
  c.oval(196, 14, 8, 8, "#FFF1C2");
  c.oval(200, 12, 7, 7, "#25285A");
  // Hills.
  for (let x = 0; x < SCENE_W; x += 4) {
    const h = Math.round(46 - 4 * Math.sin(x / 22) - 2 * Math.sin(x / 9));
    c.rect(x, h, 4, 60 - h, "#2F4A4E");
  }
  // Night garden lawn.
  c.rect(0, 54, SCENE_W, 66, "#35574F");
  for (let y = 58; y < 120; y += 6) c.rect(0, y, SCENE_W, 1, "#2F4E47");
  c.speckle(0, 56, SCENE_W, 64, ["#3F6459", "#2B4740"], 220);
  // Dark shrubs.
  for (const [x, y, r] of [
    [14, 58, 12],
    [226, 56, 14],
    [120, 52, 9],
  ] as const)
    c.crown(x, y, r, "#2E4B45", "#3E6157", "#233A35", 0.05);
  // Glowing stone lanterns.
  for (const [x, y] of [
    [48, 80],
    [184, 86],
  ] as const) {
    c.oval(x + 5, y + 18, 14, 4, "#4E6D57");
    c.rect(x, y + 14, 10, 3, "#5B5A66");
    c.rect(x + 3, y + 4, 4, 10, "#6E6D79");
    c.rect(x - 2, y, 14, 3, "#5B5A66");
    c.rect(x + 1, y - 6, 8, 6, "#6E6D79");
    c.rect(x + 3, y - 5, 4, 4, "#FFE7A8");
    for (let i = 0; i < 3; i++) c.rect(x - 1 + i, y - 8 - i, 12 - i * 2, 1, "#5B5A66");
    c.oval(x + 5, y - 3, 9, 6, "rgba(255,231,168,0.18)");
  }
  // Fireflies.
  c.speckle(0, 50, SCENE_W, 60, ["#F6F0A0", "#FFE58A"], 26);
  return c.r;
}

// ------------------------------------------------------------------------------- Sân vườn trà đạo
function zenCourtyard(): Px[] {
  const c = new Canvas(83);
  c.bands(0, 46, ["#E6EFE0", "#EDF3E5", "#F3F6EA", "#F8F8EE"]);
  // Bamboo grove (back).
  for (let i = 0; i < 26; i++) {
    const x = i * 9 + ((i * 5) % 4);
    const col = i % 3 ? "#8DB87F" : "#79A56C";
    c.rect(x, 0, 3, 50, col);
    for (let y = 6 + (i % 4) * 3; y < 50; y += 11) c.rect(x - 1, y, 5, 1, "#5F8A55");
    c.rect(x + 3, 6 + (i % 5) * 7, 5, 2, "#A6CC94");
  }
  // Low wall.
  c.rect(0, 44, SCENE_W, 6, "#E9E2D6");
  c.rect(0, 43, SCENE_W, 1, "#7D7468");
  c.rect(0, 50, SCENE_W, 1, "#B9B0A3");
  // Raked sand with ripple lines.
  c.rect(0, 51, SCENE_W, 69, "#EFE7D6");
  for (let y = 54; y < 120; y += 3) {
    for (let x = 0; x < SCENE_W; x += 2) {
      const dy = Math.round(Math.sin((x + y * 3) / 18) * 1);
      c.rect(x, y + dy, 2, 1, "#DCD2BE");
    }
  }
  // Moss islands with rocks.
  for (const [x, y, r] of [
    [36, 70, 14],
    [208, 64, 12],
  ] as const) {
    c.oval(x, y, r, r * 0.45, "#9DBE85", "#7FA56C");
    c.oval(x - 3, y - 3, r * 0.4, r * 0.3, "#A8A29E", "#6F6A67");
  }
  // Lotus pond with a red arched bridge.
  c.oval(150, 98, 46, 14, "#79A9C8", "#4E7E9A");
  c.oval(150, 97, 44, 12, "#8BBBD8");
  for (const [x, y] of [
    [124, 100],
    [170, 104],
    [182, 94],
  ] as const) {
    c.oval(x, y, 5, 2.5, "#7FA77A", "#5F8A5C");
    c.rect(x - 1, y - 3, 3, 2, "#F2A7BB");
  }
  for (let i = 0; i < 52; i++) {
    const t = i / 51;
    const y = 96 - Math.sin(t * Math.PI) * 10;
    c.rect(124 + i, y, 1, 3, "#C2433F");
    c.rect(124 + i, y - 6, 1, 1, "#A8322F");
    if (i % 8 === 0) c.rect(124 + i, y - 6, 1, 6, "#A8322F");
  }
  // Mossy stone lantern (left).
  const lx = 78;
  c.rect(lx, 82, 14, 3, "#8A8F80");
  c.rect(lx + 5, 68, 4, 14, "#9EA394");
  c.rect(lx - 2, 64, 18, 4, "#8A8F80");
  c.rect(lx + 2, 56, 10, 8, "#9EA394");
  c.rect(lx + 4, 58, 6, 4, "#F6E2A6");
  for (let i = 0; i < 4; i++) c.rect(lx - 2 + i * 2, 54 - i, 18 - i * 4, 1, i === 0 ? "#7FA56C" : "#8A8F80");
  c.speckle(lx - 2, 54, 18, 30, ["#7FA56C", "#9DBE85"], 14);
  return c.r;
}

// ------------------------------------------------------------------------------- Bờ biển san hô
function coralCove(): Px[] {
  const c = new Canvas(97);
  c.bands(0, 40, ["#BDE7F2", "#C8ECF3", "#D4F0F3", "#E0F4F1"]);
  c.oval(40, 12, 7, 7, "#FFF1C2", "#F6D58A");
  clouds(c, 16);
  // Sea: turquoise bands with pixel wave crests.
  c.bands(40, 74, ["#6CC9C9", "#78D0CC", "#86D7CE", "#96DED2"]);
  for (let y = 42; y < 74; y += 4)
    for (let x = (y * 7) % 12; x < SCENE_W; x += 14) {
      c.rect(x, y, 5, 1, "#E6FAF5");
      c.rect(x + 1, y - 1, 3, 1, "#C8F2EA");
    }
  // Foam line and warm sandy shore.
  for (let x = 0; x < SCENE_W; x += 2) c.rect(x, 74 + Math.round(Math.sin(x / 7)), 2, 2, "#F4FBF7");
  c.rect(0, 76, SCENE_W, 44, "#F4DDB4");
  for (let y = 80; y < 120; y += 5) c.rect(0, y, SCENE_W, 1, "#EBD0A2");
  c.speckle(0, 78, SCENE_W, 42, ["#FBEBCB", "#E3C690", "#F2A7BB"], 160);
  // Tide pool with coral (front left) for aquatic companions.
  c.oval(50, 102, 30, 10, "#5FBFC3", "#C9A877");
  c.oval(50, 101, 28, 8, "#7AD0CF");
  for (const [x, y, col] of [
    [34, 102, "#F49AA7"],
    [62, 104, "#F7B486"],
    [48, 99, "#C79BE0"],
  ] as const) {
    c.rect(x, y - 4, 1, 4, col);
    c.rect(x - 2, y - 3, 1, 3, col);
    c.rect(x + 2, y - 5, 1, 5, col);
    c.rect(x - 2, y - 4, 5, 1, col);
  }
  // Palms (right).
  for (const [x, h] of [
    [190, 48],
    [218, 40],
  ] as const) {
    for (let i = 0; i < h; i++) c.rect(x + Math.round(Math.sin(i / 14) * 3), 92 - i, 4, 1, i % 4 ? "#B98663" : "#9C6B52");
    const tx = x + Math.round(Math.sin(h / 14) * 3) + 2;
    const ty = 92 - h;
    for (const [dx, dy] of [
      [-14, 4],
      [14, 4],
      [-10, -4],
      [10, -4],
      [0, -7],
    ] as const)
      for (let k = 0; k < 10; k++) c.rect(tx + (dx * k) / 10, ty + (dy * k) / 10 + (k * k) / 14, 3, 2, k % 3 ? "#6FB37A" : "#5A9C66");
    c.rect(tx - 1, ty, 3, 3, "#7D5A4A");
  }
  // Shells and a starfish.
  c.rect(120, 100, 3, 2, "#FFFFFF");
  c.rect(140, 110, 3, 2, "#FBD3DD");
  c.rect(160, 96, 1, 5, "#F7A26B");
  c.rect(158, 98, 5, 1, "#F7A26B");
  return c.r;
}

export const PROCEDURAL_SCENES: Record<string, () => Px[]> = {
  "sunset-lakeside": sunsetLakeside,
  "starry-night": starryNight,
  "zen-courtyard": zenCourtyard,
  "coral-cove": coralCove,
  "sakura-courtyard": sakuraCourtyard,
  "lakeside-picnic": lakesidePicnic,
  "pixel-tea-shop": teaShop,
  "classical-pavilion": classicalPavilion,
};

const memo = new Map<string, Px[]>();
export function sceneRects(id: string): Px[] | null {
  const make = PROCEDURAL_SCENES[id];
  if (!make) return null;
  if (!memo.has(id)) memo.set(id, make());
  return memo.get(id)!;
}
