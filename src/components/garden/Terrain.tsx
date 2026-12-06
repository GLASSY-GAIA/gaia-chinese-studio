"use client";
import { memo } from "react";

/* The classic "Đồng Cỏ Mặc Định" ground: hills, fence, path, flower beds and pond (one pixel SVG, 200×100). */

// ---------------------------------------------------------------- terrain (one pixel SVG, 200×100)
type R = [x: number, y: number, w: number, h: number, fill: string];

function terrain(): R[] {
  const out: R[] = [];
  // Hills (far, near): stepped silhouettes.
  for (let x = 0; x < 200; x += 4) {
    const far = Math.round(30 - 7 * Math.sin(x / 26) - 4 * Math.sin(x / 11 + 1));
    out.push([x, far, 4, 60 - far, "#DDE9D8"]);
  }
  for (let x = 0; x < 200; x += 4) {
    const near = Math.round(41 - 5 * Math.sin(x / 19 + 2) - 2 * Math.sin(x / 7));
    out.push([x, near, 4, 60 - near, "#C9DCC5"]);
  }
  // Grass with darker stripes.
  out.push([0, 50, 200, 50, "#BBD3B6"]);
  for (let y = 54; y < 100; y += 6) out.push([0, y, 200, 2, "#B2CDAC"]);
  // Fence along the horizon.
  out.push([0, 46, 200, 1, "#7D6356"]);
  out.push([0, 49, 200, 1, "#7D6356"]);
  for (let x = 2; x < 200; x += 8) {
    out.push([x, 44, 2, 7, "#7D6356"]);
    out.push([x, 45, 1, 5, "#FFF9F1"]);
  }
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

const TERRAIN = terrain();

export const Terrain = memo(function Terrain() {
  return (
    <svg aria-hidden className="pixelated absolute inset-0 h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="none" shapeRendering="crispEdges">
      {TERRAIN.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
});

