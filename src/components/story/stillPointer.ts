/*
 * Clicking a scene prop opens the dictionary panel, which narrows the stage under a pointer that has
 * not moved. The browser then reports the pointer as "entering" whatever neighbour now sits under it,
 * and the scene label would flip from the word just clicked to that neighbour's word.
 *
 * While the pointer is still where it clicked, those layout-made pointer / mouse over, out and move events are held
 * back, so the clicked prop keeps its label. On the first real move the held "out" is replayed
 * against what is under the pointer now, and hover follows the hand again.
 */
let at: { x: number; y: number } | null = null;
let held: { from: Element } | null = null;

const still = (e: MouseEvent) => at !== null && Math.abs(e.clientX - at.x) < 1 && Math.abs(e.clientY - at.y) < 1;

function onDown(e: MouseEvent) {
  at = { x: e.clientX, y: e.clientY };
  held = null;
}

function onOverOut(e: MouseEvent) {
  // pointer* events come first; mouse* follow them, so the first held "out" is the one to replay
  if (!e.isTrusted || !still(e)) return;
  if ((e.type === "mouseout" || e.type === "pointerout") && e.target instanceof Element && !held) held = { from: e.target };
  e.stopImmediatePropagation();
}

function onMove(e: MouseEvent) {
  if (!e.isTrusted) return;
  if (still(e)) {
    e.stopImmediatePropagation();
    return;
  }
  at = null;
  const h = held;
  held = null;
  if (!h || !h.from.isConnected) return;
  const now = document.elementFromPoint(e.clientX, e.clientY);
  if (!now || now === h.from) return;
  const ev = { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY };
  h.from.dispatchEvent(new PointerEvent("pointerout", { ...ev, relatedTarget: now, pointerType: "mouse", isPrimary: true }));
  h.from.dispatchEvent(new MouseEvent("mouseout", { ...ev, relatedTarget: now }));
  now.dispatchEvent(new PointerEvent("pointerover", { ...ev, relatedTarget: h.from, pointerType: "mouse", isPrimary: true }));
  now.dispatchEvent(new MouseEvent("mouseover", { ...ev, relatedTarget: h.from }));
}

/** pointermove at the click point is layout-made too; the replay itself rides on mousemove. */
function onStillPointerMove(e: PointerEvent) {
  if (e.isTrusted && still(e)) e.stopImmediatePropagation();
}

/** Installs the guard on the window; returns the uninstaller (for a useEffect). */
export function holdHoverAfterClick(): () => void {
  window.addEventListener("mousedown", onDown, true);
  window.addEventListener("mouseover", onOverOut, true);
  window.addEventListener("mouseout", onOverOut, true);
  window.addEventListener("mousemove", onMove, true);
  window.addEventListener("pointerover", onOverOut, true);
  window.addEventListener("pointerout", onOverOut, true);
  window.addEventListener("pointermove", onStillPointerMove, true);
  return () => {
    window.removeEventListener("mousedown", onDown, true);
    window.removeEventListener("mouseover", onOverOut, true);
    window.removeEventListener("mouseout", onOverOut, true);
    window.removeEventListener("mousemove", onMove, true);
    window.removeEventListener("pointerover", onOverOut, true);
    window.removeEventListener("pointerout", onOverOut, true);
    window.removeEventListener("pointermove", onStillPointerMove, true);
    at = null;
    held = null;
  };
}
