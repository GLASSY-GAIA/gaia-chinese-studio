"use client";
import { motion, useReducedMotion } from "framer-motion";
import { type PointerEvent as ReactPointerEvent, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { useGardenBg } from "@/lib/garden/backgrounds";
import { type GardenCatalogId, type GardenEntityType, type GardenStage, STAGE_NAME_VI } from "@/lib/garden/catalog";
import { cx } from "../ui/primitives";
import { GardenBackdrop } from "./GardenBackgrounds";
import { GardenSprite, PixelArt } from "./PixelArt";
import { Terrain } from "./Terrain";

/*
 * Khu vườn Gaia as a little pixel diorama. The backdrop is the learner's choice (🖼 Đổi nền vườn):
 * the classic meadow below, a preset scene or an uploaded image. Every sprite stands on a soft
 * pixel shadow and can be dragged; positions are remembered per background.
 *
 * Classic meadow:: sky with drifting clouds, two rows of hills, a fence,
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

/** Soft grounded pixel shadow (two stepped bars) under a sprite. */
function Shadow({ width }: { width: number }) {
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2" style={{ bottom: -3, width }}>
      <span className="mx-auto block h-[2px] w-[70%] bg-[rgba(0,0,0,0.25)]" />
      <span className="mx-auto block h-[2px] w-full bg-[rgba(0,0,0,0.25)]" />
      <span className="mx-auto block h-[2px] w-[70%] bg-[rgba(0,0,0,0.25)]" />
    </span>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function Entity({
  e,
  left,
  bottom,
  scale,
  region,
  onMove,
  children,
}: {
  e: DioramaEntity;
  left: number;
  bottom: number;
  scale: number;
  region: RefObject<HTMLDivElement | null>;
  onMove?: (pos: [number, number]) => void;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const aquatic = AQUATIC.has(e.catalogId);
  const swim = SWIMMERS.has(e.catalogId);
  const seed = e.key.length + e.catalogId.length;
  const drag = useRef<{ x: number; y: number; moved: boolean; id: number } | null>(null);
  const dragged = useRef(false);
  const [live, setLive] = useState<[number, number] | null>(null);
  const [l, b] = live ?? [left, bottom];
  const idle =
    reduce || live
      ? undefined
      : swim
        ? { x: [0, 14, 0, -14, 0] }
        : e.type === "animal"
          ? { y: [0, -3, 0, 0, -2, 0] }
          : { rotate: [0, 1.2, 0, -1.2, 0] };

  // Drag only starts after a 4px move, so a plain click still pets / resumes.
  const down = (ev: ReactPointerEvent<HTMLDivElement>) => {
    if (!onMove || ev.button !== 0) return;
    drag.current = { x: ev.clientX, y: ev.clientY, moved: false, id: ev.pointerId };
  };
  const move = (ev: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const box = region.current?.getBoundingClientRect();
    if (!d || !box) return;
    const dx = ev.clientX - d.x;
    const dy = ev.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      d.moved = true;
      ev.currentTarget.setPointerCapture(d.id);
    }
    setLive([clamp(left + (dx / box.width) * 100, 3, 97), clamp(bottom - (dy / box.height) * 100, 0, 88)]);
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved && live) {
      dragged.current = true;
      onMove?.([Math.round(live[0] * 10) / 10, Math.round(live[1] * 10) / 10]);
      setTimeout(() => (dragged.current = false), 0);
    }
    setLive(null);
  };

  return (
    <div
      className={cx("group/ent absolute touch-none", onMove && "cursor-grab", live && "cursor-grabbing")}
      style={{ left: `${l}%`, bottom: `${b}%`, zIndex: live ? 150 : 100 - Math.round(b), transform: "translateX(-50%)" }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onClickCapture={(ev) => {
        if (!dragged.current) return;
        ev.stopPropagation();
        ev.preventDefault();
      }}
    >
      {!(aquatic && swim) && <Shadow width={Math.max(18, scale * 11)} />}
      <motion.button
        type="button"
        onClick={e.onClick}
        disabled={!e.onClick}
        aria-label={`${e.name} · ${STAGE_NAME_VI[e.type][e.stage]} · ${e.xp} XP`}
        className={cx("press relative block origin-bottom disabled:cursor-default", e.paused && "opacity-80 hover:opacity-100", live && "scale-105")}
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
  const region = useRef<HTMLDivElement>(null);
  const bgId = useGardenBg((s) => s.active);
  const focus = useGardenBg((s) => s.focus);
  const render = useGardenBg((s) => s.render);
  const saved = useGardenBg((s) => s.positions[s.active]);
  const meadow = useGardenBg((s) => s.active === "preset:default-meadow" && !s.files["default-meadow"]);
  const place = useGardenBg((s) => s.place);
  const hydrate = useGardenBg((s) => s.hydrate);
  useEffect(() => void hydrate(), [hydrate]);
  const at = (e: DioramaEntity, slot: readonly [number, number]): [number, number] => saved?.[e.key] ?? [slot[0], slot[1]];
  let bed = 0;
  let land = 0;
  let pond = 0;
  const placed = entities.map((e) => {
    if (e.type === "tree") {
      const [l, b] = at(e, BED_SLOTS[bed++ % BED_SLOTS.length]);
      return { e, l, b, s: 2 };
    }
    if (AQUATIC.has(e.catalogId)) {
      const [l, b] = at(e, POND_SLOTS[pond++ % POND_SLOTS.length]);
      return { e, l, b, s: 2 };
    }
    const [l, b] = at(e, LAND_SLOTS[land++ % LAND_SLOTS.length]);
    return { e, l, b, s: 3 };
  });
  const heroAquatic = hero && AQUATIC.has(hero.catalogId);
  // Every sprite shares the 64×64 grid, so one scale rule keeps plants and companions in proportion.
  const heroScale = hero ? (hero.type === "tree" ? (hero.stage <= 2 ? 6 : hero.stage === 3 ? 5 : 4) : 5) : 0;

  return (
    <div
      className="relative overflow-hidden border-b-[1.5px] border-charcoal pt-4"
      style={{ height, background: "linear-gradient(#FBEAEE 0%, #FDF1EC 38%, #FFF9F1 55%)" }}
      data-garden-bg={bgId}
    >
      {!meadow && <GardenBackdrop id={bgId} focus={focus} render={render} />}
      {/* sun + drifting clouds (classic meadow) */}
      {meadow && <div aria-hidden className="absolute right-[9%] top-4">
        <PixelArt grid={SUN} palette={SUN_PAL} scale={4} />
      </div>}
      {meadow && [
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
      <div ref={region} className="absolute inset-x-0 bottom-0" style={{ top: "38%" }}>
        {meadow && <Terrain />}
        {placed.map(({ e, l, b, s }) => (
          <Entity key={e.key} e={e} left={l} bottom={b} scale={s} region={region} onMove={(pos) => place(bgId, e.key, pos)} />
        ))}
        {hero && (
          <Entity
            e={hero}
            left={at(hero, heroAquatic ? [80, 12] : [50, 10])[0]}
            bottom={at(hero, heroAquatic ? [80, 12] : [50, 10])[1]}
            scale={heroScale}
            region={region}
            onMove={(pos) => place(bgId, hero.key, pos)}
          >
            {heroSlot}
          </Entity>
        )}
      </div>
      {overlay}
    </div>
  );
}
