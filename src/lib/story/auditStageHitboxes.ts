/*
 * Stage hit-box audit: run against a rendered stage (any element containing `[data-prop-id]` groups)
 * to check that no two prop hit targets overlap, that each target hugs its drawing (bbox + ≤ 4 px),
 * and that an open tooltip stays inside the stage with its 12 px margin.
 *
 * Used by the Mixue tests and the Playwright QA script (window.__auditStageHitboxes), with the
 * dictionary open and closed, on desktop, tablet and phone sizes.
 */

export interface HitboxAudit {
  props: Array<{ id: string; word: string | null; rect: { x: number; y: number; w: number; h: number }; padding: number | null }>;
  overlaps: Array<[string, string, number]>;
  /** Targets padded more than the allowed 4 px around their drawing (in scene units). */
  loose: Array<[string, number]>;
  tooltip: { id: string | null; clipped: boolean; rect: { x: number; y: number; w: number; h: number } } | null;
  ok: boolean;
}

type Box = { x: number; y: number; w: number; h: number };

const area = (a: Box, b: Box) => {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
};

const box = (r: DOMRect | { x: number; y: number; width: number; height: number }): Box => ({ x: r.x, y: r.y, w: r.width, h: r.height });

export function auditStageHitboxes(root: ParentNode, { maxPadding = 4, margin = 12, tolerance = 0.5 } = {}): HitboxAudit {
  const groups = Array.from(root.querySelectorAll<SVGGElement>("[data-prop-id]"));
  const props: HitboxAudit["props"] = [];
  const loose: HitboxAudit["loose"] = [];
  for (const g of groups) {
    const hit = g.querySelector<SVGGraphicsElement>("[data-hit]");
    if (!hit) continue;
    const id = g.getAttribute("data-prop-id")!;
    const art = g.querySelector<SVGGraphicsElement>("[data-art]");
    let padding: number | null = null;
    if (art && typeof art.getBBox === "function" && typeof hit.getBBox === "function") {
      const a = art.getBBox();
      const h = hit.getBBox();
      padding = Math.max(a.x - h.x, a.y - h.y, h.x + h.width - (a.x + a.width), h.y + h.height - (a.y + a.height));
      if (padding > maxPadding + tolerance) loose.push([id, Math.round(padding * 10) / 10]);
    }
    props.push({ id, word: g.getAttribute("data-hanzi"), rect: box(hit.getBoundingClientRect()), padding });
  }
  const overlaps: HitboxAudit["overlaps"] = [];
  for (let i = 0; i < props.length; i++)
    for (let j = i + 1; j < props.length; j++) {
      const a = area(props[i].rect, props[j].rect);
      if (a > tolerance) overlaps.push([props[i].id, props[j].id, Math.round(a)]);
    }
  let tooltip: HitboxAudit["tooltip"] = null;
  const tip = root.querySelector<HTMLElement>("[data-testid='hotspot-tooltip']");
  const stage = (root as Element).closest?.("[data-testid='scene-area']") ?? root.querySelector?.("[data-testid='scene-area']") ?? (root as Element);
  if (tip && stage && "getBoundingClientRect" in stage) {
    const t = box(tip.getBoundingClientRect());
    const s = box((stage as Element).getBoundingClientRect());
    const clipped = t.x < s.x + margin - 1 || t.y < s.y - 1 || t.x + t.w > s.x + s.w - margin + 1 || t.y + t.h > s.y + s.h + 1;
    tooltip = { id: tip.getAttribute("data-for"), clipped, rect: t };
  }
  return { props, overlaps, loose, tooltip, ok: overlaps.length === 0 && loose.length === 0 && !tooltip?.clipped };
}
