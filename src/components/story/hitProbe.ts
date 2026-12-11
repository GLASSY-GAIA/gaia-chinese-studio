/**
 * The data-surface key of the drawn object under a viewport point (poster, door, lantern…), or null.
 * Art layers are mostly pointer-events none, so a probe class makes them hit-testable for this one call.
 */
export function drawnSurfaceAt(root: HTMLElement | null, cx: number, cy: number): string | null {
  if (!root || typeof document === "undefined") return null;
  root.classList.add("story-hit-probe");
  try {
    for (const el of document.elementsFromPoint(cx, cy)) {
      if (!root.contains(el) || !(el instanceof SVGElement)) continue;
      const tagged = el.closest("[data-surface]");
      if (tagged && root.contains(tagged)) return tagged.getAttribute("data-surface");
    }
    return null;
  } finally {
    root.classList.remove("story-hit-probe");
  }
}
