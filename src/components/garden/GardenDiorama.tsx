"use client";
import { L } from "@/i18n/messages";
import { useShallow } from "zustand/react/shallow";
import { motion, useReducedMotion } from "framer-motion";
import { type PointerEvent as ReactPointerEvent, type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { type GardenZone, propsFor, resolveBackground, useGardenBg, ZONE_NAME_VI, ZONE_ORDER, ZONE_SHORT_VI } from "@/lib/garden/backgrounds";
import { type GardenCatalogId, type GardenEntityType, type GardenStage, STAGE_NAME_VI, spritePx, stageBand } from "@/lib/garden/catalog";
import { cx, Meter } from "../ui/primitives";
import { AmbientFx, LightTint, PhotoOverlay } from "./Atmosphere";
import { GardenBackdrop } from "./GardenBackgrounds";
import { GardenSprite, PixelArt } from "./PixelArt";
import { playGardenSfx } from "@/lib/audio/chimes";
import { chirpFor, reactionKind, reactionLine, type ReactionKind } from "@/lib/garden/reactions";
import { GardenProps, Terrain } from "./Terrain";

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
  /** Label for onClick in the inspect card (e.g. "▶ Tiếp tục dự án"). */
  action?: string;
}

/** Zone an entity lives in unless the learner moved it. */
export const defaultZone = (e: Pick<DioramaEntity, "type" | "catalogId">): GardenZone => (e.type === "tree" ? "bed" : AQUATIC.has(e.catalogId) ? "pond" : "grass");

/** Companions that live in (or at the edge of) the pond. */
export const AQUATIC = new Set<GardenCatalogId>(["bongbong_fish", "xanh_dolphin", "maytrang_whale", "songnho_otter", "perry_platypus", "leo_sealion", "pipi_duck"]);
const SWIMMERS = new Set<GardenCatalogId>(["bongbong_fish", "xanh_dolphin", "maytrang_whale"]);

/*
 * The garden is a panorama three views wide: Bờ hồ bên trái · Vườn hoa trung tâm · Đồi cỏ bên phải.
 * Positions are in "view %": 0..100 is the centre view, −100..0 the left wing, 100..200 the right
 * wing (positions saved before the panorama all fall in the centre). left = centre x, bottom = feet.
 */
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
  [128, 14],
  [170, 40],
  [118, 24],
  [162, 46],
  [140, 26],
  [108, 12],
  [156, 34],
  [184, 10],
] as const;
const POND_SLOTS = [
  [-21, 15],
  [-12, 22],
  [-28, 23],
  [-7, 12],
  [-16, 9],
  [-33, 14],
] as const;

const ZONE_SLOTS: Record<GardenZone, readonly (readonly [number, number])[]> = { bed: BED_SLOTS, grass: LAND_SLOTS, pond: POND_SLOTS };
const HERO_SPOT: Record<GardenZone, [number, number]> = { grass: [150, 12], pond: [-20, 12], bed: [50, 14] };
/** Views across the panorama: 0 = left wing, 1 = centre, 2 = right wing. */
const MAX_PAN = 2;
/** view % ⇄ % of the 3-wide world. */
const toWorld = (v: number) => (v + 100) / 3;
const toView = (w: number) => w * 3 - 100;

const CLOUD = ["..cccc....", ".cccccc.cc", "cccccccccc", ".cccccccc."];
const CLOUD_PAL = { c: "#FFFFFF" };
const SUN = ["...kkkk...", ".kkyyyykk.", ".kyyYYyyk.", "kyyYYYyyyk", "kyYYyyyyyk", "kyyyyyyyyk", "kyyyyyyyyk", ".kyyyyyyk.", ".kkyyyykk.", "...kkkk..."];
const SUN_PAL = { k: "#37343A", y: "#F6E2A6", Y: "#FFFBF6" };

/** Horizontal anchor for a tooltip / bubble so it stays inside the visible window (vx = 0..100 view %). */
const edgeCls = (vx: number) => (vx < 14 ? "left-0" : vx > 86 ? "right-0" : "left-1/2 -translate-x-1/2");

function Tip({ e, vx }: { e: DioramaEntity; vx: number }) {
  return (
    <span className={cx("pointer-events-none absolute bottom-[calc(100%+6px)] z-30 hidden whitespace-nowrap border-[1.5px] border-charcoal bg-paper px-2 py-1 text-left text-[11px] leading-tight shadow-[1.5px_1.5px_0_var(--ink-shadow)] group-hover/ent:block group-focus-visible/ent:block", edgeCls(vx))}>
      <b className="block">{e.name}</b>
      <span className="text-charcoal/70">
        {STAGE_NAME_VI[e.type][e.stage]} · {e.xp} XP{e.paused ? L(" · tạm dừng", " · paused") : ""}
      </span>
    </span>
  );
}

/** Growth + zone card shown when a plant or companion is clicked. */
function Inspect({ e, zone, onZone, onClose, left = 50, bubble }: { e: DioramaEntity; zone: GardenZone; onZone?: (z: GardenZone) => void; onClose: () => void; left?: number; bubble?: ReactNode }) {
  const band = stageBand(e.xp, e.type);
  return (
    <div
      role="dialog"
      aria-label={L(`${e.name}: tăng trưởng và vị trí`, `${e.name}: growth and position`)}
      data-testid="garden-inspect"
      className={cx(
        "absolute bottom-[calc(100%+6px)] z-40 w-56 cursor-default border-[1.5px] border-charcoal bg-paper p-2 text-left text-[11px] leading-snug shadow-[2px_2px_0_var(--ink-shadow)]",
        // Keep the card inside the scene near its left / right edges.
        left < 22 ? "left-0" : left > 78 ? "right-0" : "left-1/2 -translate-x-1/2",
      )}
      onPointerDown={(ev) => ev.stopPropagation()}
      onClick={(ev) => ev.stopPropagation()}
    >
      {bubble}
      <div className="flex items-start justify-between gap-2">
        <b className="text-[12.5px]">{e.name}</b>
        <button type="button" onClick={onClose} aria-label={L("Đóng", "Close")} className="press -mr-0.5 -mt-0.5 rounded-md px-1 text-[13px] font-bold leading-none hover:bg-blush-soft">
          ×
        </button>
      </div>
      <p className="text-charcoal/70">
        {STAGE_NAME_VI[e.type][e.stage]} · {e.xp} XP{e.paused ? L(" · tạm dừng", " · paused") : ""}
      </p>
      <Meter value={band.pct} segments={10} className="mt-1 h-2" color="bg-sage-deep" />
      <p className="mt-0.5 text-[10.5px] text-charcoal/60">
        {band.stage >= 4 ? L("Đã tiến hóa rực rỡ", "Fully evolved") : L(`còn ${band.to - e.xp} XP tới ${STAGE_NAME_VI[e.type][band.next]}`, `${band.to - e.xp} XP to ${STAGE_NAME_VI[e.type][band.next]}`)}
      </p>
      {onZone && (
        <div className="mt-1.5">
          <span className="block font-semibold">{L("Chuyển tới", "Move to")}</span>
          <div className="mt-0.5 flex gap-1" role="radiogroup" aria-label={L("Khu vực trong vườn", "Garden zone")}>
            {ZONE_ORDER.map((z) => (
              <button
                key={z}
                type="button"
                role="radio"
                aria-checked={zone === z}
                onClick={() => onZone(z)}
                title={ZONE_NAME_VI[z]}
                className={cx("press flex-1 rounded-md border-[1.5px] border-charcoal px-1 py-0.5 text-[10.5px] font-semibold", zone === z ? "bg-sage" : "bg-paper hover:bg-blush-soft")}
              >
                {ZONE_SHORT_VI[z]}
              </button>
            ))}
          </div>
        </div>
      )}
      {e.onClick && e.action && (
        <button type="button" onClick={e.onClick} className="press mt-1.5 w-full rounded-md border-[1.5px] border-charcoal bg-accent px-2 py-0.5 text-[11px] font-bold text-on-accent hover:bg-accent-hover">
          {e.action}
        </button>
      )}
    </div>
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

/** Mature plants (stage 3–4): two petals drift down and a sparkle twinkles, on staggered loops. */
function Bloom({ seed }: { seed: number }) {
  const bits = [
    { left: "28%", top: "30%", dx: "-6px", delay: -(seed % 4) * 0.9, petal: true },
    { left: "66%", top: "22%", dx: "7px", delay: -((seed + 2) % 4) * 0.9 - 1.6, petal: true },
    { left: "50%", top: "8%", dx: "0px", delay: -(seed % 3) * 0.7, petal: false },
  ];
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {bits.map((b, i) =>
        b.petal ? (
          <span key={i} className="gaia-petal absolute block h-[3px] w-[3px] bg-[#F5B8C8] shadow-[1px_1px_0_#D77992]" style={{ left: b.left, top: b.top, animationDelay: `${b.delay}s`, ["--dx" as string]: b.dx }} />
        ) : (
          <span key={i} className="gaia-twinkle absolute text-[9px] leading-none text-[#E9B949]" style={{ left: b.left, top: b.top, animationDelay: `${b.delay}s` }}>
            ✦
          </span>
        ),
      )}
    </span>
  );
}

/** Fully evolved companions (stage 4): a soft pastel aura and three twinkling stars around them. */
function Radiance({ seed }: { seed: number }) {
  const stars = [
    { left: "6%", top: "18%", delay: -(seed % 3) * 0.8 },
    { left: "88%", top: "10%", delay: -((seed + 1) % 3) * 0.8 - 1.2 },
    { left: "80%", top: "52%", delay: -((seed + 2) % 3) * 0.8 - 0.4 },
  ];
  return (
    <>
      <span
        aria-hidden
        data-testid="garden-radiance"
        className="pointer-events-none absolute -inset-x-[12%] -bottom-[4%] -top-[10%] -z-10 bg-[radial-gradient(closest-side,rgba(246,226,166,0.75),rgba(221,213,241,0.45)_55%,transparent)] motion-safe:animate-pulse"
      />
      <span aria-hidden className="pointer-events-none absolute inset-0">
        {stars.map((b, i) => (
          <span key={i} className="gaia-twinkle absolute text-[10px] leading-none text-[#E9B949]" style={{ left: b.left, top: b.top, animationDelay: `${b.delay}s` }}>
            ✦
          </span>
        ))}
      </span>
    </>
  );
}

/** One click's particles: ♥ rising off companions, golden ✦ off eggs, leaves falling from plants. */
function ReactionFx({ kind, n }: { kind: ReactionKind; n: number }) {
  const count = 2 + (n % 2);
  const spots = [-14, 2, 15].slice(0, count);
  return (
    <span aria-hidden data-testid="garden-reaction-fx" className="pointer-events-none absolute inset-x-0 top-0 h-full">
      {spots.map((x, i) =>
        kind === "plant" ? (
          <span
            key={i}
            className="gaia-fx-fall absolute block h-[4px] w-[4px] bg-[#8FB289] shadow-[1px_1px_0_#4F7A4A]"
            style={{ left: `calc(50% + ${x}px)`, top: `${22 + i * 8}%`, animationDelay: `${i * 0.09}s`, ["--dx" as string]: `${x > 0 ? 5 : -5}px` }}
          />
        ) : (
          <span
            key={i}
            className={cx("gaia-fx-rise absolute text-[14px] font-bold leading-none [text-shadow:1px_1px_0_#37343A]", kind === "animal" ? "text-rose" : "text-[#E9B949]")}
            style={{ left: `calc(50% + ${x}px)`, top: `${4 + (i % 2) * 8}%`, animationDelay: `${i * 0.08}s`, ["--dx" as string]: `${Math.sign(x) * 3}px` }}
          >
            {kind === "animal" ? "♥" : "✦"}
          </span>
        ),
      )}
    </span>
  );
}

function Entity({
  e,
  left,
  bottom,
  size,
  vx,
  region,
  onMove,
  children,
  open,
  onToggle,
  card,
}: {
  e: DioramaEntity;
  left: number;
  bottom: number;
  /** Sprite box in px (see spritePx). */
  size: number;
  /** Position inside the visible window, 0..100 (keeps tooltips on screen). */
  vx: number;
  region: RefObject<HTMLDivElement | null>;
  onMove?: (pos: [number, number]) => void;
  children?: ReactNode;
  open: boolean;
  onToggle: () => void;
  /** The inspect card; the click bubble rides on top of it while it is open. */
  card: (bubble: ReactNode) => ReactNode;
}) {
  const reduce = useReducedMotion();
  // Click reactions: n counts clicks (re-keys the motion + particles); the bubble fades after 1.6s.
  const [react, setReact] = useState<{ n: number; kind: ReactionKind; line: string | null } | null>(null);
  useEffect(() => {
    if (!react) return;
    const t = setTimeout(() => setReact(null), 1600);
    return () => clearTimeout(t);
  }, [react]);
  const kind = reactionKind(e);
  const poke = () => {
    const n = (react?.n ?? seed) + 1;
    playGardenSfx(kind, kind === "animal" ? chirpFor(e.catalogId) : undefined);
    // The active companion answers with its own chat bubble (GaiaWorld), so it skips this one.
    setReact({ n, kind, line: e.active && e.onClick ? null : reactionLine(e, n) });
  };
  const aquatic = AQUATIC.has(e.catalogId);
  const swim = SWIMMERS.has(e.catalogId);
  const seed = e.key.length + e.catalogId.length;
  const drag = useRef<{ x: number; y: number; moved: boolean; id: number } | null>(null);
  const dragged = useRef(false);
  const [live, setLive] = useState<[number, number] | null>(null);
  const [l, b] = live ?? [left, bottom];
  // Swimmers glide across the pond; everyone else idles in whole-pixel CSS steps (see globals.css).
  const idle = reduce || live || !swim ? undefined : { x: [0, 14, 0, -14, 0] };
  const idleCls = live || swim ? undefined : kind === "plant" ? "gaia-sway" : kind === "animal" ? "gaia-bob" : undefined;
  const reactCls = react ? (kind === "animal" ? "gaia-react-hop" : kind === "egg" ? "gaia-react-wiggle" : "gaia-react-rustle") : undefined;
  const bubble = react?.line ? (
    <span
      key={react.n}
      role="status"
      data-testid="garden-reaction-bubble"
      className={cx("gaia-bubble pointer-events-none absolute bottom-[calc(100%+6px)] z-50 w-max max-w-[220px] border-[1.5px] border-charcoal bg-[#FFFDF9] px-2 py-0.5 text-[11.5px] font-semibold leading-snug text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)]", edgeCls(vx))}
    >
      {react.line}
    </span>
  ) : null;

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
    setLive([clamp(left + (dx / box.width) * 100, 1, 99), clamp(bottom - (dy / box.height) * 100, 0, 88)]);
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
      data-entity
      className={cx("group/ent absolute touch-none", onMove && "cursor-grab", live && "cursor-grabbing")}
      // Feet on the baseline (bottom-centre anchor); 34px floor keeps every sprite clear of the zone bar.
      // Depth: lower baseline = nearer = drawn on top.
      style={{ left: `${l}%`, bottom: `max(${b}%, 34px)`, zIndex: open ? 180 : live ? 150 : 100 - Math.round(b), transform: "translateX(-50%)", transformOrigin: "50% 100%" }}
      data-size={size}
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
      {!(aquatic && swim) && <Shadow width={Math.round(size * 0.55)} />}
      <motion.button
        type="button"
        onClick={() => {
          // The hero is petted on every click; for everyone else the action lives in the card.
          if (e.active && e.onClick && !open) e.onClick();
          poke();
          onToggle();
        }}
        aria-expanded={open}
        aria-label={`${e.name} · ${STAGE_NAME_VI[e.type][e.stage]} · ${e.xp} XP`}
        className={cx("press relative block origin-bottom", e.paused && "opacity-80 hover:opacity-100", live && "scale-105")}
        animate={idle}
        transition={{ repeat: Infinity, duration: 7 + (seed % 4), ease: "easeInOut", delay: (seed % 7) * 0.2 }}
        data-reaction={react ? kind : undefined}
      >
        <span className={cx("block", idleCls)} style={idleCls ? { animationDelay: `${-((seed * 0.37) % 2.6).toFixed(2)}s` } : undefined}>
          <span key={react?.n ?? 0} className={cx("block", reactCls)}>
            <GardenSprite catalogId={e.catalogId} stage={e.stage} size={size} />
          </span>
        </span>
        {aquatic && swim && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-[#8FC1E3]/55" />}
        {kind === "plant" && e.stage >= 3 && !reduce && <Bloom seed={seed} />}
        {kind === "animal" && e.stage >= 4 && !reduce && <Radiance seed={seed} />}
        {react && !reduce && <ReactionFx key={react.n} kind={kind} n={react.n} />}
      </motion.button>
      {!open && !react?.line && <Tip e={e} vx={vx} />}
      {!open && bubble}
      {open && card(bubble)}
      {children}
    </div>
  );
}

export function GardenDiorama({
  entities,
  hero,
  heroSlot,
  overlay,
  week,
  height,
}: {
  entities: DioramaEntity[];
  hero?: DioramaEntity;
  heroSlot?: ReactNode;
  overlay?: ReactNode;
  /** ISO week key: zone moves are saved for this week. */
  week?: string;
  /** Fixed height in px; by default the scene is 16:9 (300–520px tall). */
  height?: number;
}) {
  const reduce = useReducedMotion();
  const region = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bgId = useGardenBg((s) => s.active);
  const focus = useGardenBg((s) => s.focus);
  const render = useGardenBg((s) => s.render);
  const saved = useGardenBg((s) => s.positions[s.active]);
  const kind = useGardenBg((s) => resolveBackground(s.active, s).kind);
  const meadow = kind === "meadow" && bgId === "preset:default-meadow";
  // Painted panoramas and the meadow pan with the garden; photos and older scenes stay put behind it.
  const panoBackdrop = kind === "art";
  const place = useGardenBg((s) => s.place);
  const hydrate = useGardenBg((s) => s.hydrate);
  const light = useGardenBg((s) => s.light);
  const fx = useGardenBg((s) => s.fx);
  const props = useGardenBg(useShallow((s) => propsFor(s.active, s.props)));
  const photoOverlay = useGardenBg((s) => (s.active.startsWith("custom:") ? s.overlay : "none"));
  const weekZones = useGardenBg((s) => (week ? s.zones[week] : undefined));
  const setZone = useGardenBg((s) => s.setZone);
  const [inspecting, setInspecting] = useState<string | null>(null);
  // 0 = left wing … 2 = right wing; the garden opens on the centre.
  const [pan, setPan] = useState(1);
  const [glide, setGlide] = useState(false);
  const [grabbing, setGrabbing] = useState(false);
  const panRef = useRef(pan);
  useEffect(() => {
    panRef.current = pan;
  }, [pan]);
  const drag = useRef<{ x: number; pan: number; id: number; moved: boolean } | null>(null);
  useEffect(() => void hydrate(), [hydrate]);

  const panTo = (v: number, animate: boolean) => {
    setGlide(animate && !reduce);
    setPan(clamp(v, 0, MAX_PAN));
  };

  // Wheel / trackpad: horizontal deltas always pan; vertical ones pan until an edge, then the page scrolls.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (ev: WheelEvent) => {
      const d = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
      const p = panRef.current;
      if (!d || (d > 0 && p >= MAX_PAN) || (d < 0 && p <= 0)) return;
      ev.preventDefault();
      setGlide(false);
      setPan(clamp(p + (d * (ev.deltaMode === 1 ? 16 : 1)) / el.clientWidth, 0, MAX_PAN));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Drag the scene itself (not a sprite, a button or a card) to look around.
  const onDown = (ev: ReactPointerEvent<HTMLDivElement>) => {
    if (ev.button !== 0 || (ev.target as Element).closest("[data-entity],button,[role=dialog],a,input")) return;
    drag.current = { x: ev.clientX, pan: panRef.current, id: ev.pointerId, moved: false };
  };
  const onMove = (ev: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const w = stage.current?.clientWidth;
    if (!d || !w) return;
    const dx = ev.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 4) return;
      d.moved = true;
      setGrabbing(true);
      ev.currentTarget.setPointerCapture(d.id);
    }
    panTo(d.pan - dx / w, false);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    setGrabbing(false);
    // A plain click on the scene closes an open card.
    if (d && !d.moved) setInspecting(null);
  };

  const at = (e: DioramaEntity, slot: readonly [number, number]): [number, number] => saved?.[e.key] ?? [slot[0], slot[1]];
  const zoneOf = (e: DioramaEntity) => weekZones?.[e.key] ?? defaultZone(e);
  const used: Record<GardenZone, number> = { bed: 0, grass: 0, pond: 0 };
  const placed = entities.map((e) => {
    const zone = zoneOf(e);
    const slots = ZONE_SLOTS[zone];
    const [l, b] = at(e, slots[used[zone]++ % slots.length]);
    return { e, l, b, s: spritePx(e.stage, e.type) };
  });
  // The active project stands centre stage unless the learner sent it to another wing.
  const heroZone: GardenZone = hero ? (weekZones?.[hero.key] ?? "bed") : "bed";
  const posOf = new Map(placed.map((p) => [p.e.key, p.l]));
  const heroSpot = hero ? at(hero, HERO_SPOT[heroZone]) : ([50, 14] as [number, number]);
  if (hero) posOf.set(hero.key, heroSpot[0]);
  const card = (e: DioramaEntity, bubble: ReactNode) => (
    <Inspect
      e={e}
      bubble={bubble}
      left={(posOf.get(e.key) ?? 50) + 100 - pan * 100}
      zone={e === hero ? heroZone : zoneOf(e)}
      onZone={
        week
          ? (z) => {
              setZone(week, e.key, z);
              // Follow it to its new wing.
              panTo(ZONE_ORDER.indexOf(z), true);
            }
          : undefined
      }
      onClose={() => setInspecting(null)}
    />
  );
  const toggle = (key: string) => setInspecting((k) => (k === key ? null : key));
  // Every sprite shares the 64×64 grid and grows with its XP band: 52 → 72 → 96 → 128px.
  const heroSize = hero ? spritePx(hero.stage, hero.type) : 0;
  const vxOf = (viewX: number) => viewX + 100 - pan * 100;
  const view = Math.round(pan);
  const sized = height ? { height } : { aspectRatio: "16 / 9", minHeight: 300, maxHeight: 520 };

  return (
    <div
      ref={stage}
      className={cx("relative isolate select-none overflow-hidden border-b-[1.5px] border-charcoal", grabbing ? "cursor-grabbing" : "cursor-grab")}
      style={{ ...sized, background: "linear-gradient(color-mix(in srgb, var(--accent-soft) 30%, #FFF9F1) 0%, color-mix(in srgb, var(--accent-soft) 14%, #FFF9F1) 38%, #FFF9F1 55%)", touchAction: "pan-y" }}
      data-garden-bg={bgId}
      data-testid="garden-panorama"
      data-pan={pan.toFixed(2)}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {!meadow && !panoBackdrop && <GardenBackdrop id={bgId} focus={focus} render={render} />}
      <PhotoOverlay overlay={photoOverlay} />
      {/* sun + drifting clouds (classic meadow) */}
      {meadow && (
        <div aria-hidden className="absolute right-[9%] top-4">
          <PixelArt grid={SUN} palette={SUN_PAL} scale={4} />
        </div>
      )}
      {meadow &&
        [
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
      {/* The world: three views wide, slid sideways by `pan`. */}
      <div
        className={cx("absolute inset-y-0 left-0 w-[300%] will-change-transform", glide && "transition-transform duration-500 ease-out")}
        style={{ transform: `translateX(${(-pan * 100) / 3}%)` }}
        data-testid="garden-world"
      >
        {panoBackdrop && <GardenBackdrop id={bgId} focus={focus} render={render} />}
        <div ref={region} className="absolute inset-x-0 bottom-0" style={{ top: "38%" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="absolute inset-y-0" style={{ left: `${(i * 100) / 3}%`, width: `${100 / 3}%` }}>
                {meadow && <Terrain />}
                <GardenProps fence={props.fence} pond={props.pond && (i === 0 || !meadow)} lantern={props.lantern && i === 1} />
              </div>
            ))}
            {placed.map(({ e, l, b, s }) => (
              <Entity
                key={e.key}
                e={e}
                left={toWorld(l)}
                bottom={b}
                size={s}
                vx={vxOf(l)}
                region={region}
                onMove={(pos) => place(bgId, e.key, [Math.round(toView(pos[0]) * 10) / 10, pos[1]])}
                open={inspecting === e.key}
                onToggle={() => toggle(e.key)}
                card={(b) => card(e, b)}
              />
            ))}
            {hero && (
              <Entity
                e={hero}
                left={toWorld(heroSpot[0])}
                bottom={heroSpot[1]}
                size={heroSize}
                vx={vxOf(heroSpot[0])}
                region={region}
                onMove={(pos) => place(bgId, hero.key, [Math.round(toView(pos[0]) * 10) / 10, pos[1]])}
                open={inspecting === hero.key}
                onToggle={() => toggle(hero.key)}
                card={(b) => card(hero, b)}
              >
                {heroSlot}
              </Entity>
            )}
        </div>
      </div>
      <LightTint light={light} lantern={props.lantern} />
      <AmbientFx fx={fx} />
      {/* ◀ ▶ at the edges. */}
      {(
        [
          ["left", "◀", L("Xem bên trái", "Look left"), Math.ceil(pan - 0.01) - 1, pan <= 0.001],
          ["right", "▶", L("Xem bên phải", "Look right"), Math.floor(pan + 0.01) + 1, pan >= MAX_PAN - 0.001],
        ] as const
      ).map(([side, glyph, label, target, off]) => (
        <button
          key={side}
          type="button"
          aria-label={label}
          title={label}
          disabled={off}
          onClick={() => panTo(target, true)}
          className={cx(
            "press absolute top-1/2 z-[190] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-charcoal bg-paper/90 text-[13px] text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-blush disabled:pointer-events-none disabled:opacity-0",
            side === "left" ? "left-2" : "right-2",
          )}
        >
          {glyph}
        </button>
      ))}
      {/* Where am I: the three wings, with the visible window marked. */}
      <div className="absolute bottom-1.5 left-1/2 z-[190] -translate-x-1/2" data-testid="garden-pan-indicator">
        <div className="flex border-[1.5px] border-charcoal bg-paper/90 shadow-[1.5px_1.5px_0_var(--ink-shadow)]" role="group" aria-label={L("Vị trí trong vườn", "Position in the garden")}>
          {ZONE_ORDER.map((z, i) => (
            <button
              key={z}
              type="button"
              aria-pressed={view === i}
              title={ZONE_NAME_VI[z]}
              onClick={() => panTo(i, true)}
              className={cx("px-2 py-0.5 text-[10.5px] font-semibold leading-tight", i > 0 && "border-l-[1.5px] border-charcoal", view === i ? "bg-sage text-charcoal" : "text-charcoal/70 hover:bg-blush-soft")}
            >
              {ZONE_SHORT_VI[z]}
            </button>
          ))}
        </div>
        <div aria-hidden className="relative mx-auto mt-0.5 h-1 w-full bg-charcoal/15">
          <span className="absolute inset-y-0 w-1/3 bg-charcoal/70" style={{ left: `${(pan / 3) * 100}%` }} />
        </div>
      </div>
      {overlay}
    </div>
  );
}
