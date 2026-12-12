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
