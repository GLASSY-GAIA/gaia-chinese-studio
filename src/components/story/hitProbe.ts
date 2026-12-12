/**
 * The drawn object under a viewport point: the nearest element tagged with data-surface (poster,
 * door, lantern…) or data-hotspot (a prop the current line asks about), or null.
 * Art layers are mostly pointer-events none, so a probe class makes them hit-testable for this one call.
 */
export function drawnTagAt(root: HTMLElement | null, cx: number, cy: number): Element | null {
  if (!root || typeof document === "undefined") return null;
  root.classList.add("story-hit-probe");
  try {
    for (const el of document.elementsFromPoint(cx, cy)) {
      if (!root.contains(el) || !(el instanceof SVGElement)) continue;
      const tagged = el.closest("[data-surface],[data-hotspot]");
      if (tagged && root.contains(tagged)) return tagged;
    }
    return null;
  } finally {
    root.classList.remove("story-hit-probe");
  }
}

/** The data-surface key of the drawn object under a viewport point (poster, door, lantern…), or null. */
export function drawnSurfaceAt(root: HTMLElement | null, cx: number, cy: number): string | null {
  return drawnTagAt(root, cx, cy)?.getAttribute("data-surface") ?? null;
}

/** Whether an element really shows paint (the probe makes invisible hit shapes hittable too). */
function paints(el: SVGElement): boolean {
  const cs = getComputedStyle(el);
  if (cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return false;
  const clear = (v: string) => v === "none" || v === "transparent" || /rgba\(.*,\s*0\)$/.test(v);
  return !(clear(cs.fill) && clear(cs.stroke)) || el.tagName === "g";
}

const OBJECT = '[data-testid="npc-character"],[data-prop-id],[data-slot],[data-hotspot],[data-surface]';

/**
 * The drawn object on top under a viewport point, as the learner sees it: the NPC figure, a prop
 * (data-prop-id / data-slot / data-hotspot, which carry its word) or a surface, or null. Untagged
 * overlays (light shafts, atmosphere), warm light pools and the speaking rim glow are looked through.
 */
export function drawnObjectAt(root: HTMLElement | null, cx: number, cy: number): Element | null {
  if (!root || typeof document === "undefined") return null;
  root.classList.add("story-hit-probe");
  try {
    for (const el of document.elementsFromPoint(cx, cy)) {
      if (!root.contains(el) || !(el instanceof SVGElement) || el.closest("[data-rim-glow],[data-contact-shadow],[data-warm-light],defs") || !paints(el)) continue;
      const npc = el.closest('[data-testid="npc-character"]');
      if (npc && root.contains(npc)) return npc;
      const tagged = el.closest(OBJECT);
      if (tagged && root.contains(tagged)) return tagged;
    }
    return null;
  } finally {
    root.classList.remove("story-hit-probe");
  }
}
