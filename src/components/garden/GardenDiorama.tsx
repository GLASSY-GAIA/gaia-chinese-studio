"use client";
import { motion, useReducedMotion } from "framer-motion";
import { memo, type ReactNode } from "react";
import { type GardenCatalogId, type GardenEntityType, type GardenStage, STAGE_NAME_VI } from "@/lib/garden/catalog";
import { cx } from "../ui/primitives";
import { spriteScaleBoost } from "@/lib/garden/sprites";
import { GardenSprite, PixelArt } from "./PixelArt";

/*
 * Khu vườn Gaia as a little pixel diorama: sky with drifting clouds, two rows of hills, a fence,
 * a winding path, flower beds and a pond. Plants grow in the beds, land companions wander the
 * grass, water companions live in the pond, and the active project stands centre stage.
 */

export interface DioramaEntity {
  key: string;
  catalogId: GardenCatalogId;
  type: GardenEntityType;
  stage: GardenStage;
  xp: number;
  name: string;
  active: boolean;
  paused: boolean;
  onClick?: () => void;
}

/** Companions that live in (or at the edge of) the pond. */
export const AQUATIC = new Set<GardenCatalogId>(["bongbong_fish", "xanh_dolphin", "maytrang_whale", "songnho_otter", "perry_platypus", "leo_sealion", "pipi_duck"]);
const SWIMMERS = new Set<GardenCatalogId>(["bongbong_fish", "xanh_dolphin", "maytrang_whale"]);

// Slots in % of the scene: left = centre x, bottom = feet.
const BED_SLOTS = [
  [9, 44],
  [20, 45],
  [31, 44],
  [14, 39],
  [26, 39],
  [38, 40],
  [6, 36],
  [43, 45],
] as const;
const LAND_SLOTS = [
  [28, 14],
  [70, 40],
  [18, 24],
  [62, 46],
  [40, 26],
  [8, 12],
  [56, 34],
  [34, 8],
] as const;
const POND_SLOTS = [
  [79, 15],
  [88, 22],
  [72, 23],
  [93, 12],
  [84, 9],
  [67, 14],
] as const;

const CLOUD = ["..cccc....", ".cccccc.cc", "cccccccccc", ".cccccccc."];
const CLOUD_PAL = { c: "#FFFFFF" };
const SUN = ["...kkkk...", ".kkyyyykk.", ".kyyYYyyk.", "kyyYYYyyyk", "kyYYyyyyyk", "kyyyyyyyyk", "kyyyyyyyyk", ".kyyyyyyk.", ".kkyyyykk.", "...kkkk..."];
const SUN_PAL = { k: "#37343A", y: "#F6E2A6", Y: "#FFFBF6" };

// ---------------------------------------------------------------- terrain (one pixel SVG, 200×100)
type R = [x: number, y: number, w: number, h: number, fill: string];

function terrain(): R[] {
  const out: R[] = [];
  // Hills (far, near): stepped silhouettes.
  for (let x = 0; x < 200; x += 4) {
    const far = Math.round(30 - 7 * Math.sin(x / 26) - 4 * Math.sin(x / 11 + 1));
    out.push([x, far, 4, 60 - far, "#DDE9D8"]);
  }
  for (let x = 0; x < 200; x += 4) {
    const near = Math.round(41 - 5 * Math.sin(x / 19 + 2) - 2 * Math.sin(x / 7));
    out.push([x, near, 4, 60 - near, "#C9DCC5"]);
  }
  // Grass with darker stripes.
  out.push([0, 50, 200, 50, "#BBD3B6"]);
  for (let y = 54; y < 100; y += 6) out.push([0, y, 200, 2, "#B2CDAC"]);
  // Fence along the horizon.
  out.push([0, 46, 200, 1, "#7D6356"]);
  out.push([0, 49, 200, 1, "#7D6356"]);
  for (let x = 2; x < 200; x += 8) {
    out.push([x, 44, 2, 7, "#7D6356"]);
    out.push([x, 45, 1, 5, "#FFF9F1"]);
  }
  // Winding path from the front edge to a gap in the fence.
  for (let y = 51; y < 100; y++) {
    const k = (y - 51) / 49;
    const half = 2 + k * 13;
    const cx = 100 + Math.sin(k * 3.2) * 9;
    out.push([Math.round(cx - half), y, Math.round(half * 2), 1, y % 5 === 0 ? "#EBDDC6" : "#F3E7D3"]);
  }
  // Flower beds (back left).
  for (const [x, y, w] of [
    [4, 52, 44],
    [8, 58, 36],
  ] as const) {
    out.push([x, y, w, 4, "#7D6356"]);
    out.push([x, y, w, 1, "#9C7A5B"]);
    for (let i = x + 2; i < x + w - 1; i += 4) out.push([i, y - 1, 1, 1, ["#D77992", "#F6E2A6", "#FFFFFF", "#DDD5F1"][(i + y) % 4]]);
  }
  // Pond (front right): a stepped ellipse with a darker rim and highlights.
  const [pcx, pcy, rx, ry] = [158, 84, 34, 11];
  for (let y = pcy - ry; y <= pcy + ry; y++) {
    const t = (y - pcy) / ry;
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
    out.push([pcx - half - 1, y, half * 2 + 2, 1, "#5B86B5"]);
    out.push([pcx - half + 1, y, Math.max(0, half * 2 - 2), 1, y < pcy - ry + 3 ? "#A8D0EA" : "#8FC1E3"]);
  }
  for (const [x, y, w] of [
    [140, 80, 8],
    [165, 86, 10],
    [150, 90, 5],
  ] as const)
    out.push([x, y, w, 1, "#CFE8F5"]);
  // Lily pads.
  for (const [x, y] of [
    [131, 86],
    [176, 79],
  ] as const) {
    out.push([x, y, 5, 2, "#8FB289"]);
    out.push([x + 1, y - 1, 3, 1, "#8FB289"]);
  }
  return out;
}

const TERRAIN = terrain();

const Terrain = memo(function Terrain() {
  return (
    <svg aria-hidden className="pixelated absolute inset-0 h-full w-full" viewBox="0 0 200 100" preserveAspectRatio="none" shapeRendering="crispEdges">
      {TERRAIN.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
});

function Tip({ e }: { e: DioramaEntity }) {
  return (
    <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1 hidden -translate-x-1/2 whitespace-nowrap border-[1.5px] border-charcoal bg-paper px-2 py-1 text-left text-[11px] leading-tight shadow-[2px_2px_0_#37343A] group-hover/ent:block group-focus-visible/ent:block">
      <b className="block">{e.name}</b>
      <span className="text-charcoal/70">
        {STAGE_NAME_VI[e.type][e.stage]} · {e.xp} XP{e.paused ? " · tạm dừng" : ""}
      </span>
    </span>
  );
}

function Entity({ e, left, bottom, scale, children }: { e: DioramaEntity; left: number; bottom: number; scale: number; children?: ReactNode }) {
  const reduce = useReducedMotion();
  const aquatic = AQUATIC.has(e.catalogId);
  const swim = SWIMMERS.has(e.catalogId);
  const seed = e.key.length + e.catalogId.length;
  const idle = reduce
    ? undefined
    : swim
      ? { x: [0, 14, 0, -14, 0] }
      : e.type === "animal"
        ? { y: [0, -3, 0, 0, -2, 0] }
        : { rotate: [0, 1.2, 0, -1.2, 0] };
  return (
    <div className="group/ent absolute" style={{ left: `${left}%`, bottom: `${bottom}%`, zIndex: 100 - Math.round(bottom), transform: "translateX(-50%)" }}>
      <motion.button
        type="button"
        onClick={e.onClick}
        disabled={!e.onClick}
        aria-label={`${e.name} · ${STAGE_NAME_VI[e.type][e.stage]} · ${e.xp} XP`}
        className={cx("press relative block origin-bottom disabled:cursor-default", e.paused && "opacity-80 hover:opacity-100")}
        animate={idle}
        transition={{ repeat: Infinity, duration: swim ? 7 + (seed % 4) : 2.6 + (seed % 5) * 0.4, ease: "easeInOut", delay: (seed % 7) * 0.2 }}
      >
        <GardenSprite catalogId={e.catalogId} stage={e.stage} scale={scale} />
        {aquatic && swim && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-[#8FC1E3]/55" />}
      </motion.button>
      <Tip e={e} />
      {children}
    </div>
  );
}

export function GardenDiorama({ entities, hero, heroSlot, overlay, height = 360 }: { entities: DioramaEntity[]; hero?: DioramaEntity; heroSlot?: ReactNode; overlay?: ReactNode; height?: number }) {
  const reduce = useReducedMotion();
  let bed = 0;
  let land = 0;
  let pond = 0;
  const placed = entities.map((e) => {
    if (e.type === "tree") {
      const [l, b] = BED_SLOTS[bed++ % BED_SLOTS.length];
      return { e, l, b, s: 2 };
    }
    if (AQUATIC.has(e.catalogId)) {
      const [l, b] = POND_SLOTS[pond++ % POND_SLOTS.length];
      return { e, l, b, s: 2 };
    }
    const [l, b] = LAND_SLOTS[land++ % LAND_SLOTS.length];
    return { e, l, b, s: 3 };
  });
  const heroAquatic = hero && AQUATIC.has(hero.catalogId);
  // Small flowers are drawn on a half-size canvas (GardenSprite doubles them): keep the hero in proportion.
  const heroScale = hero ? Math.max(2, Math.round((hero.type === "tree" ? (hero.stage <= 2 ? 6 : hero.stage === 3 ? 5 : 4) : 5) / spriteScaleBoost(hero.catalogId))) : 0;

  return (
    <div className="relative overflow-hidden border-b-[1.5px] border-charcoal pt-4" style={{ height, background: "linear-gradient(#FBEAEE 0%, #FDF1EC 38%, #FFF9F1 55%)" }}>
      {/* sun + drifting clouds */}
      <div aria-hidden className="absolute right-[9%] top-4">
        <PixelArt grid={SUN} palette={SUN_PAL} scale={4} />
      </div>
      {[
        { top: 18, scale: 5, dur: 70, delay: 0 },
        { top: 52, scale: 4, dur: 95, delay: -40 },
        { top: 30, scale: 3, dur: 120, delay: -80 },
      ].map((c, i) => (
        <motion.div
          key={i}
          aria-hidden
          className="pointer-events-none absolute opacity-90"
          style={{ top: c.top, left: reduce ? `${15 + i * 30}%` : undefined }}
          animate={reduce ? undefined : { left: ["-12%", "104%"] }}
          transition={{ repeat: Infinity, duration: c.dur, ease: "linear", delay: c.delay }}
        >
          <PixelArt grid={CLOUD} palette={CLOUD_PAL} scale={c.scale} />
        </motion.div>
      ))}
      <div className="absolute inset-x-0 bottom-0" style={{ top: "38%" }}>
        <Terrain />
        {placed.map(({ e, l, b, s }) => (
          <Entity key={e.key} e={e} left={l} bottom={b} scale={s} />
        ))}
        {hero && (
          <Entity e={hero} left={heroAquatic ? 80 : 50} bottom={heroAquatic ? 12 : 10} scale={heroScale}>
            {heroSlot}
          </Entity>
        )}
      </div>
      {overlay}
    </div>
  );
}
