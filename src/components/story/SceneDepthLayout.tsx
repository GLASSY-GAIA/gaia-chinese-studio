import type { ReactNode } from "react";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";
import type { PropPhysics, Support } from "@/lib/story/scenePhysics";

/*
 * The 3-plane 2.5D depth system the story scenes are drawn with (stage units, viewBox 0 0 1200 675):
 *
 *   Plane 1  background architecture (z 1): ceiling / eaves, walls, signs, windows, down to the horizon.
 *            The top band (y 0–HUD_CLEAR) is kept free of anything clickable: the HUD sits there.
 *   Plane 2  midground (z 2): service counters and stoves with a visible, angled top and a front apron
 *            that stands on the floor line.
 *   Plane 3  foreground (z 3): the floor in perspective (grout lines converge on a vanishing point on the
 *            horizon), dining tables with an angled top, stools on four legs, and the NPC.
 *
 * Every solid thing that rests on something gets a contact shadow (GroundedProp / ContactShadow), and
 * the light comes warm from above (WarmLight), so nothing reads as floating.
 */

export const DEPTH = {
  W: 1200,
  H: 675,
  /** Nothing clickable or labelled above this line (stage units): the HUD band. */
  HUD_CLEAR: 72,
  /** Hotspots stay between these lines: under the HUD band and above the dialogue box. */
  HOT_MIN: 74,
  HOT_MAX: 530,
} as const;

export const SHADOW = "rgba(45,39,48,0.24)";
const INK = "#37343A";

/** A soft oval shadow where something touches the plane under it. */
export function ContactShadow({ cx, y, rx, ry, o = 1 }: { cx: number; y: number; rx: number; ry?: number; o?: number }) {
  return <ellipse cx={cx} cy={y} rx={rx} ry={ry ?? Math.max(3, rx * 0.19)} fill={SHADOW} opacity={o} data-contact-shadow />;
}

/** Supports a prop rests on (as opposed to hangs from, or is drawn on). */
const RESTS = (s: Support) => s !== "wall" && s !== "ceiling" && s !== "screen" && s !== "behind" && s !== "post" && s !== "held";

/**
 * The contact shadow for a prop box from its scene-physics entry: under the bottom edge of anything solid
 * that stands on the floor or on a surface. Flat things (signs, papers), areas and buildings, and anything
 * hung on a wall or ceiling, get none.
 */
export function propShadow(box: { x: number; y: number; w: number; h: number }, phys: PropPhysics | undefined, scale = 1): ReactNode {
  if (!phys) return null;
  const [support, , kind] = phys;
  if (!RESTS(support) || kind === "flat" || kind === "area" || kind === "building") return null;
  const rx = Math.min(box.w * 0.46, 120) * scale;
  return <ContactShadow cx={box.x + box.w / 2} y={box.y + box.h - 2} rx={rx} ry={Math.max(3, Math.min(rx * 0.16, 12))} />;
}

/**
 * One prop that stands on something: a contact shadow under its base and the art on top. The hover
 * emphasis is the silhouette class the stages already toggle (drop-shadow contour, a slight lift and
 * scale), never a box.
 */
export function GroundedProp({ x, y, w, h, shadow = true, children }: { x: number; y: number; w: number; h: number; shadow?: boolean | { rx: number; ry?: number }; children: ReactNode }) {
  const s = shadow === true ? { rx: w * 0.44 } : shadow || null;
  return (
    <g data-grounded>
      {s && <ContactShadow cx={x + w / 2} y={y + h - 2} rx={s.rx} ry={s.ry} />}
      {children}
    </g>
  );
}

/**
 * A floor in perspective, from the baseboard line `y` down to the bottom of the stage: tile rows that
 * get deeper towards the viewer, grout lines that converge on a vanishing point on the horizon, and a
 * band of ambient occlusion along the baseboard.
 */
export function PerspectiveFloor({ y, a, b, grout = "rgba(55,52,58,0.18)", vx = 600, x0 = 0, x1 = DEPTH.W, cols = 14, rows = 5, ao = 0.28, id, surface = "floor" }: { surface?: string; y: number; a: string; b: string; grout?: string; vx?: number; x0?: number; x1?: number; cols?: number; rows?: number; ao?: number; id: string }) {
  const H = DEPTH.H - y;
  // Row lines spaced like a receding plane: thin far away, deep near the viewer.
  const ys = Array.from({ length: rows }, (_, i) => y + H * ((i + 1) / rows) ** 1.6);
  const vy = y - 520;
  const spread = (x1 - x0) * 2.4;
  return (
    <g data-depth-floor data-surface={surface} data-plane>
      <defs>
        <linearGradient id={`${id}-ao`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2D2730" stopOpacity={ao} />
          <stop offset="1" stopColor="#2D2730" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={x0} y={y} width={x1 - x0} height={H} fill={a} />
      {ys.map((ry, i) => (i % 2 ? <rect key={ry} x={x0} y={ys[i - 1]} width={x1 - x0} height={ry - ys[i - 1]} fill={b} opacity={0.55} /> : null))}
      <g stroke={grout} strokeWidth={2} fill="none">
        {ys.map((ry) => <path key={ry} d={`M${x0} ${ry} H${x1}`} />)}
        {Array.from({ length: cols + 1 }, (_, i) => {
          const fx = vx - spread / 2 + (spread * i) / cols;
          // the line from the vanishing point through the far edge of the floor to the bottom of the stage
          const t0 = (y - vy) / (DEPTH.H - vy);
          const xTop = vx + (fx - vx) * t0;
          return <path key={i} d={`M${xTop} ${y} L${fx} ${DEPTH.H}`} />;
        })}
      </g>
      <rect x={x0} y={y} width={x1 - x0} height={Math.min(46, H)} fill={`url(#${id}-ao)`} />
      <path d={`M${x0} ${y} H${x1}`} stroke="#2D2730" strokeOpacity={0.35} strokeWidth={3} />
    </g>
  );
}

/**
 * A counter / stall / desk in 2.5D: an angled top surface (`top` back edge to `top + depth` front edge,
 * the back edge inset for perspective), a front apron with panels standing on the floor at `floor`,
 * and a contact shadow along its foot.
 */
export function Counter25D({ x, w, top, depth = 32, floor, topFill = "#B87A44", frontFill = "#8B4D2B", edge = "#E0A56B", panels = 4, inset = 14, tile, surface = "counter" }: { surface?: string; x: number; w: number; top: number; depth?: number; floor: number; topFill?: string; frontFill?: string; edge?: string; panels?: number; inset?: number; tile?: string }) {
  const front = top + depth;
  return (
    <g data-depth-counter data-surface={surface}>
      <ContactShadow cx={x + w / 2} y={floor + 4} rx={w * 0.54} ry={10} />
      <rect x={x} y={front} width={w} height={floor - front} fill={frontFill} stroke={INK} strokeWidth={3} />
      {tile && <rect x={x + 3} y={floor - 26} width={w - 6} height={23} fill={tile} />}
      {Array.from({ length: panels }, (_, i) => {
        const pw = (w - 24) / panels;
        return <rect key={i} x={x + 12 + i * pw + 6} y={front + 14} width={pw - 12} height={Math.max(10, floor - front - (tile ? 52 : 28))} rx={3} fill="#000" opacity={0.12} />;
      })}
      <path d={`M${x + inset} ${top} H${x + w - inset} L${x + w} ${front} H${x}z`} fill={topFill} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${x + 2} ${front - 2} H${x + w - 2}`} stroke={edge} strokeWidth={3} />
      <path d={`M${x + inset + 8} ${top + depth * 0.35} H${x + w - inset - 8}`} stroke="#FFFFFF" strokeOpacity={0.14} strokeWidth={depth * 0.3} />
    </g>
  );
}

/**
 * A dining table in 2.5D: the top seen from above (back edge `top`, front edge `top + depth`, back edge
 * inset), a thick front edge, two front legs to the floor and two shorter back legs, and the floor shadow.
 */
export function Table25D({ x, w, top, depth = 70, thick = 16, floor, fill = "#D1945A", legFill = "#8F5229", inset = 26, grain = true, surface = "table" }: { surface?: string; x: number; w: number; top: number; depth?: number; thick?: number; floor: number; fill?: string; legFill?: string; inset?: number; grain?: boolean }) {
  const front = top + depth;
  const legW = 14;
  return (
    <g data-depth-table data-surface={surface}>
      <ContactShadow cx={x + w / 2} y={floor} rx={w * 0.52} ry={14} />
      {/* back legs: inset and shorter (they stand further away) */}
      {[x + inset + 10, x + w - inset - 10 - legW].map((lx) => <rect key={lx} x={lx} y={top + 10} width={legW - 2} height={floor - 12 - top - 10} fill={legFill} stroke={INK} strokeWidth={2} opacity={0.85} />)}
      <path d={`M${x + inset} ${top} H${x + w - inset} L${x + w} ${front} H${x}z`} fill={fill} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {grain && (
        <g stroke="#9C6232" strokeOpacity={0.35} strokeWidth={2} fill="none">
          {[0.3, 0.55, 0.8].map((t) => <path key={t} d={`M${x + inset * (1 - t) + 10} ${top + depth * t} q${w * 0.25} -6 ${w * 0.5} 0 t${w * 0.4} 0`} />)}
        </g>
      )}
      <rect x={x} y={front} width={w} height={thick} fill={legFill} stroke={INK} strokeWidth={3} />
      {[x + 8, x + w - 8 - legW].map((lx) => <rect key={lx} x={lx} y={front + thick} width={legW} height={floor - front - thick} fill={legFill} stroke={INK} strokeWidth={2.5} />)}
    </g>
  );
}

/** A square wooden stool on four legs seen slightly from above, standing on the floor at y + h. */
export function Stool25D({ x, y, w, h, seat = "#C9733E", legs = "#8F5229" }: { x: number; y: number; w: number; h: number; seat?: string; legs?: string }) {
  const seatD = h * 0.2;
  const foot = y + h;
  return (
    <g data-depth-stool data-surface="stool">
      <ContactShadow cx={x + w / 2} y={foot - 1} rx={w * 0.46} ry={7} />
      {/* back legs */}
      <path d={`M${x + w * 0.24} ${y + seatD} V${foot - 8} M${x + w * 0.76} ${y + seatD} V${foot - 8}`} stroke={legs} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      {/* stretcher */}
      <path d={`M${x + w * 0.12} ${y + h * 0.7} H${x + w * 0.88}`} stroke={legs} strokeWidth={5} />
      {/* front legs */}
      <path d={`M${x + w * 0.1} ${y + seatD + 6} L${x + w * 0.06} ${foot} M${x + w * 0.9} ${y + seatD + 6} L${x + w * 0.94} ${foot}`} stroke={legs} strokeWidth={9} strokeLinecap="round" />
      <path d={`M${x + w * 0.12} ${y} H${x + w * 0.88} L${x + w} ${y + seatD} H${x}z`} fill={seat} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <rect x={x} y={y + seatD} width={w} height={8} fill={legs} stroke={INK} strokeWidth={2.5} />
    </g>
  );
}

/** Warm light from above: a soft radial pool (lanterns, a pendant lamp, the window). */
export function WarmLight({ id, x, y, r, color = "#FFD9A0", o = 0.35 }: { id: string; x: number; y: number; r: number; color?: string; o?: number }) {
  return (
    <g pointerEvents="none" data-warm-light>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={o} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill={`url(#${id})`} />
    </g>
  );
}

/** Timber rafters and a beam across the top: the ceiling plane, drawn only as decoration. */
export function CeilingBeams({ y = 0, h = 64, fill = "#5C2A20", light = "#7A3A2A" }: { y?: number; h?: number; fill?: string; light?: string }) {
  return (
    <g data-depth-ceiling data-surface="rafter">
      <rect x={0} y={y} width={DEPTH.W} height={h} fill={fill} />
      {Array.from({ length: 13 }, (_, i) => {
        const bx = i * 100 - 10;
        return <path key={i} d={`M${bx} ${y} L${bx + 12} ${y + h} H${bx + 36} L${bx + 32} ${y}z`} fill={light} opacity={0.75} />;
      })}
      <rect x={0} y={y + h - 8} width={DEPTH.W} height={8} fill="#000" opacity={0.18} />
    </g>
  );
}

/** The HOT_MIN / HOT_MAX lines as stage percentages. */
export const HOT_BAND = { top: +((DEPTH.HOT_MIN / DEPTH.H) * 100).toFixed(2), bottom: +((DEPTH.HOT_MAX / DEPTH.H) * 100).toFixed(2) } as const;

/**
 * A hotspot's clickable box kept between the HUD band and the dialogue box (stage percent). The art is
 * drawn where it is (a lantern still hangs from the rafters); only the part you can click, and the
 * point its label is anchored to, are clipped. A box that lies wholly inside a band keeps a 4 % strip
 * at the band's edge so it can still be clicked.
 */
export function hudSafeBounds<B extends { x: number; y: number; w: number; h: number }>(b: B): B {
  let y0 = Math.max(b.y, HOT_BAND.top);
  let y1 = Math.min(b.y + b.h, HOT_BAND.bottom);
  if (y1 - y0 < 4) {
    if (b.y < HOT_BAND.top) {
      y0 = HOT_BAND.top;
      y1 = Math.max(y1, y0 + 4);
    } else {
      y1 = HOT_BAND.bottom;
      y0 = Math.min(y0, y1 - 4);
    }
  }
  if (y0 === b.y && y1 === b.y + b.h) return b;
  return { ...b, y: +y0.toFixed(2), h: +(y1 - y0).toFixed(2) };
}

/** The same in stage units ([x, y, w, h] on the 1200 × 675 stage). */
export function hudSafeRect(r: readonly [number, number, number, number]): [number, number, number, number] {
  const b = hudSafeBounds({ x: r[0], y: (r[1] / DEPTH.H) * 100, w: r[2], h: (r[3] / DEPTH.H) * 100 });
  return [r[0], (b.y / 100) * DEPTH.H, r[2], (b.h / 100) * DEPTH.H];
}

/** Scenes whose prop art already draws its own, shaped contact shadows. */
const SELF_SHADOWED = new Set<string>(["sc_noodle_shop"]);

/**
 * Contact shadows for every prop of a scene that stands on the floor or on a surface, from the scene's
 * physics data (src/data/story/scenePhysics.ts). Drawn after the room and before the props.
 */
export function GroundShadows({ scene, props }: { scene: string; props: ReadonlyArray<{ slot: string; r: readonly [number, number, number, number] }> }) {
  if (SELF_SHADOWED.has(scene)) return null;
  const phys = SCENE_PHYSICS[scene as keyof typeof SCENE_PHYSICS];
  if (!phys) return null;
  return (
    <g pointerEvents="none" data-testid="ground-shadows">
      {props.map(({ slot, r }) => {
        const sh = propShadow({ x: r[0], y: r[1], w: r[2], h: r[3] }, phys.props[slot]);
        return sh ? <g key={slot} data-shadow-for={slot}>{sh}</g> : null;
      })}
    </g>
  );
}
