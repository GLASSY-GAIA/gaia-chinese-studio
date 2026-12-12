/*
 * Scene physics: does every prop in a story background rest on something, and is it a believable
 * size next to the things around it?
 *
 * Each background declares (in src/data/story/scenePhysics.ts) where its floor line is, which
 * surfaces things can stand on (counters, tables, shelves, a dashboard…), where there is a wall
 * to hang things on, and, for every clickable prop, what holds it up and how big it is in real
 * life. The checker compares that against the prop's box on the stage (HOTSPOT_SLOTS) and reports
 * every prop that floats, sits on the wrong thing, or is drawn out of scale (a coffee cup bigger
 * than a delivery rider).
 *
 * Coordinates are stage percentages (x of the width, y of the height), the shape of HOTSPOT_SLOTS.
 * Sizes are compared in square stage units (the 16:9 stage as 1600 × 900), so a width and a height
 * can be compared with each other.
 */

export type Box = { x: number; y: number; w: number; h: number };

/**
 * What holds a prop up.
 * - "floor": stands on the floor / ground plane (its bottom edge is at or below the floor line).
 * - "wall": fixed to a wall or a building front (must lie inside the scene's wall area).
 * - "ceiling": hangs from the ceiling or an overhead rail (indoor scenes only, top edge near a rail).
 * - "post": a sign on its own post, which the art draws down to the floor line.
 * - "screen": drawn on a screen or a device's display (must lie inside one of the scene's screens).
 * - "behind": stands behind a wall (a tree over a courtyard wall): its foot meets the top of a wall box.
 * - "held": carried by the shopper (in their own basket or hand), so nothing in the room holds it up;
 *   it is still scale-checked.
 * - any other string: the id of one of the scene's surfaces it rests on (counter, shelf, table…).
 */
export type Support = "floor" | "wall" | "ceiling" | "post" | "screen" | "behind" | "held" | (string & {});

/**
 * What kind of thing a prop is. Items, furniture, fixtures, vehicles, figures and plants are solid
 * things with a real size and are scale-checked; flat things (signs, posters, screens, maps, forms
 * pinned up), areas (a crossing, a puddle) and far buildings are only placement-checked.
 */
export type Kind = "item" | "furniture" | "fixture" | "vehicle" | "figure" | "plant" | "flat" | "area" | "building";

/** [what holds it up, its largest real-world dimension in cm, what kind of thing it is]. */
export type PropPhysics = readonly [support: Support, cm: number, kind: Kind];

/**
 * A surface things rest on: its top line (y %) from x0 % to x1 %. A deep top seen in perspective
 * (a dining table, a desk drawn from above) also gives its front edge: anything whose bottom lies
 * between the back line and the front edge stands on it.
 */
export type Surface = readonly [y: number, x0: number, x1: number, front?: number];

export interface SceneDecor {
  /** Something the room art draws that is not clickable (a passing rider, a bench). */
  id: string;
  box: Box;
  phys: PropPhysics;
}

export interface ScenePhysics {
  /** The floor / ground line (y %): the back edge of the floor plane. */
  floor: number;
  /**
   * Where things can be fixed to a wall. `true` (indoor rooms) means everything above the floor
   * line is wall; outdoor scenes list their building fronts / walls as boxes, so a sign in the
   * open sky has nothing to hang on.
   */
  walls: true | Box[];
  /** Overhead rails / ceiling lines hanging things can attach to (y %); indoor ceilings are 0. */
  rails?: number[];
  surfaces?: Record<string, Surface>;
  /** Screens and displays whose content is drawn as props (a chat window, a monitor). */
  screens?: Box[];
  props: Record<string, PropPhysics>;
  decor?: SceneDecor[];
  /**
   * The stage draws each prop as a square icon of side min(w, h), centred and standing on the
   * bottom of its slot (ScenarioStage's PropArt), so that square is what gets checked.
   */
  squareArt?: boolean;
}

/** The square a bottom-aligned icon actually fills inside its slot (see ScenePhysics.squareArt). */
export function squareInSlot(b: Box): Box {
  const side = Math.min(b.w * 16, b.h * 9);
  const w = side / 16;
  const h = side / 9;
  return { x: b.x + (b.w - w) / 2, y: b.y + b.h - h, w, h };
}

export interface PhysicsIssue {
  scene: string;
  prop: string;
  rule: "missing" | "unknown" | "floating" | "wrong-surface" | "no-wall" | "no-screen" | "portable-mounted" | "post" | "scale" | "much-smaller";
  detail: string;
}

/** How far (y %) a bottom edge may sit from the line it rests on. */
export const REST_TOLERANCE = 1.6;
/**
 * A deep top seen in perspective (a dining table, the floor) is a plane, not a line: a thing stands
 * on it only if its foot lies inside that plane. A foot on (or above) the back edge reads as
 * standing on the wall behind, so it must sit at least this far (y %) in front of the back line.
 */
export const DEEP_INSET = 2;
/** Illustrated scenes exaggerate small things so they stay clickable: this much, and no more. */
const EXAGGERATION: Record<Kind, readonly [number, number] | null> = {
  item: [0.3, 3.2],
  furniture: [0.25, 2.5],
  fixture: [0.25, 2.5],
  vehicle: [0.25, 2.5],
  figure: [0.25, 2.5],
  plant: [0.3, 2.5],
  flat: null,
  area: null,
  building: null,
};

const SOLID = (k: Kind) => EXAGGERATION[k] !== null;
/** Things you carry: they can lie on a surface or the floor, never stick to a wall or a post. */
const PORTABLE = (k: Kind, cm: number) => k === "item" && cm <= 60;

const bottom = (b: Box) => b.y + b.h;
const within = (a: Box, b: Box, slack = 0.5) => a.x >= b.x - slack && a.y >= b.y - slack && a.x + a.w <= b.x + b.w + slack && a.y + a.h <= b.y + b.h + slack;
/** The drawn size of a box in square stage units (16:9 → 1600 × 900). */
export const drawnSize = (b: Box) => Math.max(b.w * 16, b.h * 9);

export function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  if (!s.length) return 0;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Check one background. `slots` are the prop boxes on the stage (HOTSPOT_SLOTS[bg]). */
export function checkScene(scene: string, slots: Record<string, Box>, phys: ScenePhysics): PhysicsIssue[] {
  const out: PhysicsIssue[] = [];
  const issue = (prop: string, rule: PhysicsIssue["rule"], detail: string) => out.push({ scene, prop, rule, detail });

  for (const slot of Object.keys(slots)) if (!phys.props[slot]) issue(slot, "missing", "no physics entry (what holds it up, real size, kind)");
  for (const slot of Object.keys(phys.props)) if (!slots[slot]) issue(slot, "unknown", "physics entry for a prop the scene does not have");

  const things: Array<{ id: string; box: Box; phys: PropPhysics }> = [
    ...Object.entries(slots)
      .filter(([s]) => phys.props[s])
      .map(([id, box]) => ({ id, box: phys.squareArt ? squareInSlot(box) : box, phys: phys.props[id] })),
    ...(phys.decor ?? []).map((d) => ({ id: `decor:${d.id}`, box: d.box, phys: d.phys })),
  ];

  /* ---------------- placement: everything rests on something */
  for (const { id, box, phys: [support, cm, kind] } of things) {
    const b = bottom(box);
    if (PORTABLE(kind, cm) && (support === "wall" || support === "post" || support === "ceiling"))
      issue(id, "portable-mounted", `a ${cm} cm ${kind} cannot be fixed to a ${support}; put it on a surface or the floor`);
    switch (support) {
      case "floor":
        if (b < phys.floor - REST_TOLERANCE) issue(id, "floating", `bottom at y ${b.toFixed(1)}% is above the floor line ${phys.floor}% (floats ${(phys.floor - b).toFixed(1)}%)`);
        // Furniture may stand against the wall's foot; a loose item put down on the floor stands on the floor plane.
        else if (PORTABLE(kind, cm) && b < phys.floor + DEEP_INSET)
          issue(id, "floating", `foot at y ${b.toFixed(1)}% is on the floor's back line ${phys.floor}%: a ${cm} cm item must stand ${DEEP_INSET}% in front of it, or it reads as on the wall`);
        if (b > 100.5) issue(id, "floating", `bottom at y ${b.toFixed(1)}% is below the stage`);
        break;
      case "wall": {
        if (b > phys.floor + REST_TOLERANCE && kind !== "flat" && kind !== "fixture") issue(id, "no-wall", `reaches y ${b.toFixed(1)}%, below the wall's foot at ${phys.floor}%`);
        if (phys.walls !== true && !phys.walls.some((w) => within(box, w, 1))) issue(id, "no-wall", "is not on any wall or building front (nothing behind it but sky)");
        break;
      }
      case "ceiling": {
        const rails = phys.rails ?? (phys.walls === true ? [0] : []);
        if (!rails.some((r) => box.y >= r - 0.5 && box.y <= r + 6)) issue(id, "floating", `top at y ${box.y.toFixed(1)}% hangs from nothing (rails at ${rails.join(", ") || "none"})`);
        break;
      }
      case "post":
        if (b > phys.floor + REST_TOLERANCE) issue(id, "post", `sign reaches below the floor line (${b.toFixed(1)}% > ${phys.floor}%): it should stand on the floor itself`);
        if (kind !== "flat") issue(id, "post", `only flat signs stand on posts, not a ${kind}`);
        break;
      case "held":
        break;
      case "behind": {
        const tops = phys.walls === true ? [] : phys.walls.map((w) => w.y);
        if (!tops.some((t) => Math.abs(b - t) <= REST_TOLERANCE)) issue(id, "floating", `foot at y ${b.toFixed(1)}% is not hidden behind any wall top (${tops.map((t) => t.toFixed(1)).join(", ") || "no walls"})`);
        break;
      }
      case "screen":
        if (!(phys.screens ?? []).some((s) => within(box, s, 1))) issue(id, "no-screen", "is drawn as on-screen content but lies outside every screen");
        break;
      default: {
        const s = phys.surfaces?.[support];
        if (!s) {
          issue(id, "wrong-surface", `rests on unknown surface "${support}"`);
          break;
        }
        const [y, x0, x1, front = y] = s;
        const cx = box.x + box.w / 2;
        const deep = front - y >= 2 * DEEP_INSET;
        if (deep && b >= y - REST_TOLERANCE && b < y + DEEP_INSET)
          issue(id, "floating", `foot at y ${b.toFixed(1)}% sits on the back edge of the ${support} (${y.toFixed(1)}%): it must stand ${DEEP_INSET}% inside the top, or it reads as on the wall`);
        if (b < y - REST_TOLERANCE || b > front + REST_TOLERANCE)
          issue(id, b < y ? "floating" : "wrong-surface", `bottom at y ${b.toFixed(1)}% but ${support} top is at ${front === y ? `${y}%` : `${y}–${front}%`} (${b < y ? "floats" : "sinks"} ${(b < y ? y - b : b - front).toFixed(1)}%)`);
        if (cx < x0 || cx > x1) issue(id, "floating", `centre x ${cx.toFixed(1)}% is off the ${support} (${x0}–${x1}%)`);
      }
    }
  }

  /* ---------------- scale: believable sizes next to each other */
  const solid = things.filter((t) => SOLID(t.phys[2]));
  const rate = (t: (typeof solid)[number]) => drawnSize(t.box) / t.phys[1];
  const typical = median(solid.map(rate));
  if (typical > 0)
    for (const t of solid) {
      const [lo, base] = EXAGGERATION[t.phys[2]]!;
      // Pocket-sized things (a ticket, a phone, a watch) may be drawn bigger still, or nobody could click them.
      const hi = t.phys[2] === "item" && t.phys[1] <= 20 ? 5 : base;
      const e = rate(t) / typical;
      if (e > hi || e < lo) issue(t.id, "scale", `drawn ${e.toFixed(2)}× the scene's scale (allowed ${lo}–${hi}×): ${Math.round(drawnSize(t.box))} units for ${t.phys[1]} cm`);
    }
  for (const a of solid)
    for (const b of solid) {
      if (a === b) continue;
      const [, ca] = a.phys;
      const [, cb] = b.phys;
      const da = drawnSize(a.box);
      const db = drawnSize(b.box);
      if (ca * 5 <= cb && da > db * 0.6) issue(a.id, "much-smaller", `${ca} cm vs ${b.id} ${cb} cm, yet drawn ${Math.round(da)} vs ${Math.round(db)} units (must be well under ${Math.round(db * 0.6)})`);
      else if (ca * 2 <= cb && da >= db) issue(a.id, "much-smaller", `${ca} cm vs ${b.id} ${cb} cm, yet drawn as big or bigger (${Math.round(da)} vs ${Math.round(db)} units)`);
    }
  return out;
}

/** Stage units (any viewBox) → stage percent. */
export const pctBox = (r: readonly [number, number, number, number], W: number, H: number): Box => ({ x: (r[0] / W) * 100, y: (r[1] / H) * 100, w: (r[2] / W) * 100, h: (r[3] / H) * 100 });
