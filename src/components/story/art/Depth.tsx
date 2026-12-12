"use client";
import type { ReactNode } from "react";

/*
 * Depth for story scenes (shared by every story), by value contrast only. Nothing moves:
 *   far    the room itself: muted and slightly darker
 *   mid    props and the NPC: full colour
 *   near   a few dark foreground shapes in the bottom corners
 */

/** A depth layer of the scene (far: the muted room, near: dark foreground shapes). */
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
    <g data-decor pointerEvents="none" aria-hidden>
      <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="#8A847E" opacity={0.42 * amount} style={{ mixBlendMode: "saturation" }} />
      <rect x={-40} y={-40} width={w + 80} height={h + 80} fill="#2B1A12" opacity={0.16 * amount} />
    </g>
  );
}

/** A soft pool of light behind a character, lifting it off the background. */
export function Spotlight({ cx, cy, r, id }: { cx: number; cy: number; r: number; id: string }) {
  return (
    <g data-decor pointerEvents="none" aria-hidden>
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
