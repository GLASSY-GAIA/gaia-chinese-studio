/*
 * Rough geometry of rendered SVG art (no layout engine): the lowest y a drawn element reaches, in stage
 * units, following translate / scale transforms and walking path commands. Good enough to tell whether a
 * tree's trunk reaches the ground.
 */
type M = [number, number, number, number, number, number]; // a b c d e f
const mul = (p: M, q: M): M => [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]];
const ID: M = [1, 0, 0, 1, 0, 0];

function parseTransform(t: string | null): M {
  let m = ID;
  if (!t) return m;
  for (const [, fn, args] of t.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const a = args.split(/[\s,]+/).filter(Boolean).map(Number);
    if (fn === "translate") m = mul(m, [1, 0, 0, 1, a[0] ?? 0, a[1] ?? 0]);
    else if (fn === "scale") m = mul(m, [a[0], 0, 0, a[1] ?? a[0], 0, 0]);
    else if (fn === "rotate" && a.length) {
      const r = (a[0] * Math.PI) / 180, [cx, cy] = [a[1] ?? 0, a[2] ?? 0];
      m = mul(m, [1, 0, 0, 1, cx, cy]);
      m = mul(m, [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0]);
      m = mul(m, [1, 0, 0, 1, -cx, -cy]);
    } else if (fn === "matrix") m = mul(m, a as unknown as M);
  }
  return m;
}

function ctm(el: Element): M {
  const chain: Element[] = [];
  for (let e: Element | null = el; e && e.tagName.toLowerCase() !== "body"; e = e.parentElement) chain.unshift(e);
  let m = ID;
  for (const e of chain) {
    if (e.tagName.toLowerCase() === "svg" && e !== chain[0]) {
      // a nested svg: x/y offset and viewBox scale
      const vb = e.getAttribute("viewBox")?.split(/[\s,]+/).map(Number);
      const w = Number(e.getAttribute("width")), h = Number(e.getAttribute("height"));
      m = mul(m, [1, 0, 0, 1, Number(e.getAttribute("x") ?? 0), Number(e.getAttribute("y") ?? 0)]);
      if (vb && w && h) m = mul(m, [w / vb[2], 0, 0, h / vb[3], -vb[0] * (w / vb[2]), -vb[1] * (h / vb[3])]);
    }
    m = mul(m, parseTransform(e.getAttribute("transform")));
  }
  return m;
}

/** Points (local units) that bound a shape's outline. */
function points(el: Element): Array<[number, number]> {
  const n = (k: string) => Number(el.getAttribute(k) ?? 0);
  switch (el.tagName.toLowerCase()) {
    case "rect": return [[n("x"), n("y")], [n("x") + n("width"), n("y") + n("height")]];
    case "circle": return [[n("cx") - n("r"), n("cy") - n("r")], [n("cx") + n("r"), n("cy") + n("r")]];
    case "ellipse": return [[n("cx") - n("rx"), n("cy") - n("ry")], [n("cx") + n("rx"), n("cy") + n("ry")]];
    case "line": return [[n("x1"), n("y1")], [n("x2"), n("y2")]];
    case "polygon": case "polyline": {
      const v = (el.getAttribute("points") ?? "").split(/[\s,]+/).filter(Boolean).map(Number);
      return Array.from({ length: v.length / 2 }, (_, i) => [v[2 * i], v[2 * i + 1]] as [number, number]);
    }
    case "path": return pathPoints(el.getAttribute("d") ?? "");
    default: return [];
  }
}

function pathPoints(d: string): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const toks = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? [];
  let i = 0, cmd = "", x = 0, y = 0, sx = 0, sy = 0;
  const num = () => Number(toks[i++]);
  const ARGS: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) cmd = toks[i++];
    const lc = cmd.toLowerCase(), rel = cmd !== cmd.toUpperCase();
    if (lc === "z") { x = sx; y = sy; continue; }
    const k = ARGS[lc];
    if (k === undefined || i + k > toks.length) break;
    const a = Array.from({ length: k }, num);
    if (lc === "h") x = rel ? x + a[0] : a[0];
    else if (lc === "v") y = rel ? y + a[0] : a[0];
    else {
      for (let j = 0; j + 1 < k - (lc === "a" ? 5 : 0) || (lc === "a" && j === 0); j += 2) {
        const px = lc === "a" ? a[5] : a[j], py = lc === "a" ? a[6] : a[j + 1];
        const X = rel ? x + px : px, Y = rel ? y + py : py;
        out.push([X, Y]);
        if (lc === "a") break;
      }
      const ex = lc === "a" ? a[5] : a[k - 2], ey = lc === "a" ? a[6] : a[k - 1];
      x = rel ? x + ex : ex; y = rel ? y + ey : ey;
    }
    out.push([x, y]);
    if (lc === "m") { sx = x; sy = y; cmd = rel ? "l" : "L"; }
  }
  return out;
}

const SHAPES = "rect,path,circle,ellipse,polygon,polyline,line";

/** The box of everything drawn inside `el` (inclusive), in stage units. */
export function stageBox(el: Element): { x0: number; y0: number; x1: number; y1: number } | null {
  const shapes = el.matches(SHAPES) ? [el] : [...el.querySelectorAll(SHAPES)];
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of shapes) {
    if (s.closest("[data-decor],[data-contact-shadow],defs,clipPath,mask")) continue;
    const m = ctm(s);
    for (const [px, py] of points(s)) {
      const X = m[0] * px + m[2] * py + m[4], Y = m[1] * px + m[3] * py + m[5];
      x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
    }
  }
  return Number.isFinite(y1) ? { x0, y0, x1, y1 } : null;
}
