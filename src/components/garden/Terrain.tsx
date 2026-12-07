"use client";
import { memo } from "react";

/* The "Đồng cỏ mùa xuân" ground: hills with far sakura, path, stepping stones and flower beds (pixel SVG, 200×100). */

// ---------------------------------------------------------------- terrain (one pixel SVG, 200×100)
type R = [x: number, y: number, w: number, h: number, fill: string];

function terrain(): R[] {
  const out: R[] = [];
  // Hills (far, near): stepped silhouettes.
  for (let x = 0; x < 200; x += 4) {
    const far = Math.round(30 - 7 * Math.sin(x / 26) - 4 * Math.sin(x / 11 + 1));
    out.push([x, far, 4, 60 - far, "#DDE9D8"]);
  }
  // Far sakura trees dotted along the back hills.
  for (const x of [14, 46, 78, 132, 168, 190]) {
    const top = Math.round(30 - 7 * Math.sin(x / 26) - 4 * Math.sin(x / 11 + 1));
    out.push([x, top - 5, 6, 3, "#F2C4D0"]);
    out.push([x + 1, top - 6, 4, 1, "#F7D9E1"]);
    out.push([x + 1, top - 2, 3, 1, "#E7A9BA"]);
    out.push([x + 2, top - 2, 1, 3, "#9C7A5B"]);
  }
  for (let x = 0; x < 200; x += 4) {
    const near = Math.round(41 - 5 * Math.sin(x / 19 + 2) - 2 * Math.sin(x / 7));
    out.push([x, near, 4, 60 - near, "#C9DCC5"]);
  }
  // Grass with darker stripes.
  out.push([0, 50, 200, 50, "#BBD3B6"]);
  for (let y = 54; y < 100; y += 6) out.push([0, y, 200, 2, "#B2CDAC"]);
  // Winding path from the front edge to a gap in the fence.
  for (let y = 51; y < 100; y++) {
    const k = (y - 51) / 49;
    const half = 2 + k * 13;
    const cx = 100 + Math.sin(k * 3.2) * 9;
    out.push([Math.round(cx - half), y, Math.round(half * 2), 1, y % 5 === 0 ? "#EBDDC6" : "#F3E7D3"]);
  }
  // Flower beds (back left).
  for (const [x, y, w] of [
    [4, 52, 44],
    [8, 58, 36],
  ] as const) {
    out.push([x, y, w, 4, "#7D6356"]);
    out.push([x, y, w, 1, "#9C7A5B"]);
    for (let i = x + 2; i < x + w - 1; i += 4) out.push([i, y - 1, 1, 1, ["#D77992", "#F6E2A6", "#FFFFFF", "#DDD5F1"][(i + y) % 4]]);
  }
  // Stepping stones beside the path.
  for (const [x, y, w] of [
    [112, 62, 5],
    [116, 70, 6],
    [113, 79, 6],
    [118, 89, 7],
  ] as const) {
    out.push([x, y, w, 2, "#C8C2BA"]);
    out.push([x + 1, y, w - 2, 1, "#E4DFD8"]);
  }
  return out;
}

const TERRAIN = terrain();

function fence(): R[] {
  const out: R[] = [];
  // Fence along the horizon.
  out.push([0, 46, 200, 1, "#7D6356"]);
  out.push([0, 49, 200, 1, "#7D6356"]);
  for (let x = 2; x < 200; x += 8) {
    out.push([x, 44, 2, 7, "#7D6356"]);
    out.push([x, 45, 1, 5, "#FFF9F1"]);
  }
  return out;
}

function pond(): R[] {
  const out: R[] = [];
  // Pond (front right): a stepped ellipse with a darker rim and highlights.
  const [pcx, pcy, rx, ry] = [158, 84, 34, 11];
  for (let y = pcy - ry; y <= pcy + ry; y++) {
    const t = (y - pcy) / ry;
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
    out.push([pcx - half - 1, y, half * 2 + 2, 1, "#5B86B5"]);
    out.push([pcx - half + 1, y, Math.max(0, half * 2 - 2), 1, y < pcy - ry + 3 ? "#A8D0EA" : "#8FC1E3"]);
  }
  for (const [x, y, w] of [
    [140, 80, 8],
    [165, 86, 10],
    [150, 90, 5],
  ] as const)
    out.push([x, y, w, 1, "#CFE8F5"]);
  // Lily pads.
  for (const [x, y] of [
    [131, 86],
    [176, 79],
  ] as const) {
    out.push([x, y, 5, 2, "#8FB289"]);
    out.push([x + 1, y - 1, 3, 1, "#8FB289"]);
  }
  return out;
}

/** Stone lantern (tōrō-style) at the back left of the path, with a warm glow. */
function lantern(): R[] {
  const out: R[] = [];
  const x = 82;
  const base = 66;
  out.push([x - 4, base - 2, 9, 2, "#8E8A86"]);
  out.push([x - 1, base - 8, 3, 6, "#A9A49F"]);
  out.push([x - 3, base - 13, 7, 5, "#A9A49F"]);
  out.push([x - 1, base - 12, 3, 3, "#F6E2A6"]);
  out.push([x - 5, base - 15, 11, 2, "#8E8A86"]);
  out.push([x - 3, base - 16, 7, 1, "#8E8A86"]);
  out.push([x, base - 17, 1, 1, "#8E8A86"]);
  return out;
}

const PROP_RECTS = { fence: fence(), pond: pond(), lantern: lantern() };

function PixelLayer({ rects }: { rects: R[] }) {
  return (
    <svg aria-hidden className="pixelated pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="none" shapeRendering="crispEdges">
      {rects.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
}

/** The meadow ground. Fence and pond are separate props (⚙ Tùy chỉnh vườn › Trang trí). */
export const Terrain = memo(function Terrain() {
  return <PixelLayer rects={TERRAIN} />;
});

/** Decorations layered over any background: wooden fence, little pond, stone lantern. */
export const GardenProps = memo(function GardenProps({ fence, pond, lantern }: { fence: boolean; pond: boolean; lantern: boolean }) {
  const rects = [...(fence ? PROP_RECTS.fence : []), ...(pond ? PROP_RECTS.pond : []), ...(lantern ? PROP_RECTS.lantern : [])];
  return rects.length ? <PixelLayer rects={rects} /> : null;
});

