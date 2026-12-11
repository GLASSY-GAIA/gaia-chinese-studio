"use client";
import { useEffect, type ReactNode, type RefObject } from "react";

/*
 * Depth for story scenes (shared by every story):
 *   far    the room itself: muted and slightly darker, drifts a little against the pointer
 *   mid    props and the NPC: full colour, never moves (hotspots stay aligned)
 *   near   a few dark foreground shapes in the bottom corners: move with the pointer, more
 * On touch screens (no pointer) the layers breathe with a slow idle drift instead. Everything is
 * transform-only (GPU) and stops under prefers-reduced-motion.
 */

/** Track the pointer over `ref` as --plx / --ply in [-1, 1] (rAF-throttled). */
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--plx", x.toFixed(3));
      el.style.setProperty("--ply", y.toFixed(3));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      x = 0;
      y = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    // Listen on the whole window so the dialogue / HUD over the scene still steer the parallax.
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** An SVG layer that moves with the parallax (far: against the pointer, near: with it). */
export function DepthLayer({ depth, children }: { depth: "far" | "near"; children: ReactNode }) {
  return (
    <g className={depth === "far" ? "story-depth-far" : "story-depth-near"}>
      <g className={depth === "far" ? "story-drift-far" : "story-drift-near"}>{children}</g>
    </g>
  );
}

/**
 * Mutes whatever is under it (the room) so the characters and items read first: a partial
 * desaturation plus a warm-dark wash. Cheap: two blended rects, no filters.
 */
export function MuteWash({ w, h, amount = 1 }: { w: number; h: number; amount?: number }) {
  return (
    <g pointerEvents="none" aria-hidden>
      <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="#8A847E" opacity={0.42 * amount} style={{ mixBlendMode: "saturation" }} />
      <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="#2B1A12" opacity={0.16 * amount} />
    </g>
  );
}

/** A soft pool of light behind a character, lifting it off the background. */
export function Spotlight({ cx, cy, r, id }: { cx: number; cy: number; r: number; id: string }) {
  return (
    <g pointerEvents="none" aria-hidden>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor="#FFF1D6" stopOpacity={0.55} />
          <stop offset="55%" stopColor="#FFE2B0" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#FFE2B0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.15} fill={`url(#${id})`} />
    </g>
  );
}
