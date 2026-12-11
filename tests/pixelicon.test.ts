import { describe, expect, it } from "vitest";
import { PIXEL_ICON_NAMES, pixelIconGrid } from "@/components/ui/PixelIcon";
import { writeFileSync } from "node:fs";

describe("PixelIcon", () => {
  it("every icon is a 16×16 grid using only the shared palette", () => {
    for (const n of PIXEL_ICON_NAMES) {
      const g = pixelIconGrid(n);
      expect(g, n).toHaveLength(16);
      for (const row of g) {
        expect(row.length, `${n}: ${row}`).toBe(16);
        expect(row, n).toMatch(/^[.orglyw]+$/);
      }
    }
    if (process.env.ICON_PREVIEW) {
      const C: Record<string, string> = { o: "#37343A", r: "#D77992", g: "#C9DCC5", l: "#DDD5F1", y: "#F6E2A6", w: "#FFFBF6" };
      const cells = PIXEL_ICON_NAMES.map((n) => {
        const rects = pixelIconGrid(n).flatMap((row, y) => [...row].map((c, x) => (C[c] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${C[c]}"/>` : "")).join(""));
        return `<div style="display:inline-block;margin:8px;text-align:center;font:10px sans-serif"><svg width="64" height="64" viewBox="0 0 16 16" shape-rendering="crispEdges" style="background:#FBEAEE">${rects}</svg><br>${n}</div>`;
      });
      writeFileSync(process.env.ICON_PREVIEW, `<body style="width:720px">${cells.join("")}</body>`);
    }
  });
});
