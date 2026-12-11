"use client";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

/**
 * A floating panel the learner can drag anywhere by its header (mouse, pen or touch). The
 * top-left corner is clamped inside the viewport with an 8px margin, re-clamped when the window
 * or the panel itself (collapse / expand) changes size, and remembered in localStorage.
 */

export interface Pos {
  x: number;
  y: number;
}
export interface Size {
  w: number;
  h: number;
}

export const EDGE_MARGIN = 8;

export function clampPos(
  p: Pos,
  size: Size,
  view: Size,
  margin = EDGE_MARGIN,
): Pos {
  const maxX = Math.max(margin, view.w - size.w - margin);
  const maxY = Math.max(margin, view.h - size.h - margin);
  return {
    x: Math.round(Math.min(Math.max(p.x, margin), maxX)),
    y: Math.round(Math.min(Math.max(p.y, margin), maxY)),
  };
}

export function readPos(key: string): Pos | null {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "null") as Pos | null;
    return v && Number.isFinite(v.x) && Number.isFinite(v.y)
      ? { x: v.x, y: v.y }
      : null;
  } catch {
    return null;
  }
}

function measure(el: HTMLElement | null): Size {
  const r = el?.getBoundingClientRect();
  return { w: r?.width ?? 0, h: r?.height ?? 0 };
}

const viewport = (): Size => ({ w: window.innerWidth, h: window.innerHeight });

export function useFloatingPosition(
  key: string,
  panel: RefObject<HTMLElement | null>,
  defaultPos: (size: Size, view: Size) => Pos,
) {
  const [pos, setPos] = useState<Pos | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const latest = useRef<Pos | null>(null);
  const defaults = useRef(defaultPos);
  useLayoutEffect(() => {
    latest.current = pos;
    defaults.current = defaultPos;
  });

  const size = () => measure(panel.current);

  // First paint: the remembered spot, else the default corner (both clamped to this window).
  useLayoutEffect(() => {
    const s = size();
    setPos(
      clampPos(readPos(key) ?? defaults.current(s, viewport()), s, viewport()),
    );
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  // Window resize, or the panel growing / shrinking: stay fully on screen.
  useEffect(() => {
    const reclamp = () => {
      const cur = latest.current;
      if (!cur) return;
      const next = clampPos(cur, size(), viewport());
      if (next.x !== cur.x || next.y !== cur.y) setPos(next);
    };
    window.addEventListener("resize", reclamp);
    const ro =
      typeof ResizeObserver !== "undefined" && panel.current
        ? new ResizeObserver(reclamp)
        : null;
    if (ro && panel.current) ro.observe(panel.current);
    return () => {
      window.removeEventListener("resize", reclamp);
      ro?.disconnect();
    };
  }, [panel]); // eslint-disable-line react-hooks/exhaustive-deps

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    // Buttons and menus in the header keep working; only the bare header drags.
    if (
      e.button !== 0 ||
      (e.target as Element).closest("button, select, a, input")
    )
      return;
    const cur = latest.current;
    if (!cur) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = {
      id: e.pointerId,
      dx: e.clientX - cur.x,
      dy: e.clientY - cur.y,
    };
    setDragging(true);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    setPos(
      clampPos(
        { x: e.clientX - d.dx, y: e.clientY - d.dy },
        measure(panel.current),
        viewport(),
      ),
    );
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const cur = latest.current;
    if (cur)
      try {
        localStorage.setItem(key, JSON.stringify(cur));
      } catch {
        /* private mode: position lasts for this page only */
      }
  };

  return {
    pos,
    dragging,
    handleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
      style: { touchAction: "none" as const },
    },
  };
}
