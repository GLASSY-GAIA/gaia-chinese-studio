"use client";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { surfaceAt } from "@/data/story/surfaces";
import { playSfx } from "@/lib/story/soundscapeEngine";
import type { BackgroundId, NpcExpression, NpcId, SceneHotspot } from "@/types/story";
import { BROTH, Lantern, PropArt } from "./art/PropArt";
import { moodFor, NpcCharacter } from "./art/NpcCharacter";
import { SceneBackground, SceneLighting, VH, VW } from "./art/SceneArt";
import { MeiyijiaBack, MeiyijiaClerk, MeiyijiaFore, MeiyijiaFx, MeiyijiaLighting, MeiyijiaMid, MeiyijiaProduct, PAPER_GRAIN, SceneMotionStyle, WatercolorDefs } from "./art/MeiyijiaArt";
import { MEIYIJIA_WORD_ICON } from "@/data/stories/meiyijia/zones";
import type { MeiyijiaZoneId } from "@/types/story";
import { WORD_ICON } from "./art/wordIcons";
import { ScenePropTooltip, type Rect } from "./ScenePropTooltip";

/*
 * The scene: layered vector restaurant + props on the hotspot slots + the illustrated NPC.
 * Hotspots get a breathing glow ring on hover/focus and a label clamped inside the stage;
 * a click opens the dictionary (and plays a little foley).
 */

/** Things the background already draws (no separate prop on top). */
const DRAWN_BY_SCENE = new Set(["sign", "door"]);

const DEFAULT_SLOT_ICON: Partial<Record<BackgroundId, Record<string, string>>> = {
  entrance_facade: { lantern: "lantern" },
  dining_booth: { lantern: "lantern", pot: "pot_twin", plate_l: "beef_slices", plate_r: "cabbage", drink: "sour_plum" },
  sauce_bar: { lantern: "lantern", sauce_l: "sauce_sesame", sauce_m: "sauce_garlic", sauce_r: "sauce_chili", fruit: "fruit", bowl: "sauce_sesame" },
  noodle_stage: { lantern: "lantern", pot: "pot_tomato", plate_l: "beef_slices", plate_r: "tofu" },
  checkout_counter: { lantern: "lantern", scanner: "qr", gift: "gift", receipt: "receipt" },
};

const FOOD = /^(pot_|beef|pork|wagyu|tripe|aorta|duck|fish|shrimp|tofu|noodle|ciba|gluten|cabbage|potato|enoki|corn|dumplings|rice|snack|fruit|watermelon)/;

export const isFoodIcon = (icon: string) => FOOD.test(icon) || Boolean(BROTH[icon]);

/** 美宜佳 store zones draw their own art (src/components/story/art/MeiyijiaArt.tsx). */
export const isMeiyijiaZone = (bg: BackgroundId): bg is MeiyijiaZoneId => bg.startsWith("myj_");

export function iconForHotspot(h: SceneHotspot, store = false): string {
  return (store ? MEIYIJIA_WORD_ICON[h.word] : WORD_ICON[h.word]) ?? MEIYIJIA_WORD_ICON[h.word] ?? "gift";
}

function slotArt(bg: BackgroundId, hotspots: SceneHotspot[]) {
  const store = isMeiyijiaZone(bg);
  const filled: Record<string, string> = { ...(DEFAULT_SLOT_ICON[bg] ?? {}) };
  for (const h of hotspots) {
    if (h.isNpc) continue;
    // Hotspot ids end with their slot ("…-g1"); explore-mode products carry it in `slot:` form.
    const slot = h.id.includes("slot:") ? h.id.split("slot:").pop()! : h.id.split("-").pop()!;
    filled[slot] = iconForHotspot(h, store);
  }
  return filled;
}

function Noodle({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const d = `M${x} ${y + h} C ${x + w * 0.25} ${y - h * 0.2}, ${x + w * 0.6} ${y + h * 0.9}, ${x + w} ${y + h * 0.35}`;
  return (
    <g className="story-noodle">
      <path d={d} stroke="#F4DC9A" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#E8C676" strokeWidth={3} fill="none" strokeDasharray="10 16" strokeLinecap="round" />
    </g>
  );
}

export interface ScenarioStageProps {
  backgroundId: BackgroundId;
  npcId: NpcId;
  expression: NpcExpression;
  /** The NPC is opening the scene (welcoming wave). */
  intro?: boolean;
  hotspots: SceneHotspot[];
  onPick(h: SceneHotspot): void;
  /** In-scene overlay (tablet / sauce bar / kiosk / bill). */
  overlay?: ReactNode;
  className?: string;
  /** The part of the stage that is on screen, in stage pixels (the full-screen scene is cropped). */
  view?: Rect;
  /** Store scenes: non-speaking rush-hour customers in the background. */
  rush?: boolean;
  /** Hide the NPC (store exploration shows the shelves only). */
  hideNpc?: boolean;
  /** The hotspot to keep highlighted (e.g. the product picked in the store walk). */
  selectedId?: string | null;
}

export function ScenarioStage({ backgroundId, npcId, expression, intro = false, hotspots, onPick, overlay, className, view, rush, hideNpc, selectedId }: ScenarioStageProps) {
  const store = isMeiyijiaZone(backgroundId);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [surface, setSurface] = useState<SceneHotspot | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!pinned && !surface) return;
    const t = setTimeout(() => {
      setPinned(null);
      setSurface(null);
    }, 2600);
    return () => clearTimeout(t);
  }, [pinned, surface]);
  const slots = HOTSPOT_SLOTS[backgroundId];
  const art = slotArt(backgroundId, hotspots);
  const npc = HOTSPOT_SLOTS.npc;
  const npcScale = 1.15;
  const mood = moodFor(expression, intro);
  const active = hotspots.find((h) => h.id === (hover ?? pinned)) ?? (hover ? undefined : surface ?? undefined);
  // Depth: the back layer drifts less than the scene and the foreground more, when the view pans and,
  // gently, with the pointer (desktop). Values are in SVG units (1600 wide).
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const tiltFrame = useRef(0);
  const onTilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!store || e.pointerType !== "mouse" || tiltFrame.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    tiltFrame.current = requestAnimationFrame(() => {
      tiltFrame.current = 0;
      setTilt({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    });
  };
  const unit = size.w ? VW / size.w : 1;
  const panX = (view?.x ?? 0) * unit;
  const layer = (k: number, t: number) => ({ transform: `translate(${(panX * k - tilt.x * t).toFixed(1)}px, ${(-tilt.y * t * 0.5).toFixed(1)}px)`, transition: "transform 600ms ease-out" });
  const px = (b: { x: number; y: number; w: number; h: number }) => ({ x: (b.x / 100) * VW, y: (b.y / 100) * VH, w: (b.w / 100) * VW, h: (b.h / 100) * VH });

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#2B1A12] ${className ?? ""}`}
      onPointerMove={onTilt}
      data-testid="story-stage"
      data-background={backgroundId}
      data-expression={expression}
      data-mood={mood}
      data-rush={rush || undefined}
    >
      <svg viewBox={`0 0 ${VW} ${VH}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {store ? (
          <>
            <SceneMotionStyle />
            <WatercolorDefs />
            <g style={layer(0.06, 8)}>
              <MeiyijiaBack id={backgroundId} rush={rush} />
            </g>
            <MeiyijiaMid id={backgroundId} />
          </>
        ) : (
          <SceneBackground id={backgroundId} />
        )}
        {Object.entries(art).map(([slot, icon]) => {
          const b = slots[slot];
          if (!b || DRAWN_BY_SCENE.has(icon) || DRAWN_BY_SCENE.has(slot)) return null;
          const r = px(b);
          if (store) return <MeiyijiaProduct key={slot} icon={icon} {...r} />;
          if (slot === "noodles") return <Noodle key={slot} {...r} />;
          if (icon === "lantern") return <Lantern key={slot} cx={r.x + r.w / 2} cy={r.y + r.h * 0.55} r={Math.min(r.w, r.h) * 0.42} />;
          return <PropArt key={slot} icon={icon} {...r} />;
        })}
        {store && <MeiyijiaFx id={backgroundId} />}
        {!hideNpc && (
          <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`}>
            {store ? <MeiyijiaClerk gender={npcId === "myj_clerk_m" ? "male" : "female"} mood={mood} /> : <NpcCharacter id={npcId} mood={mood} expression={expression} />}
          </g>
        )}
        {store && (
          <g style={layer(-0.1, -16)}>
            <MeiyijiaFore id={backgroundId} />
          </g>
        )}
        {store ? <MeiyijiaLighting rush={rush} /> : <SceneLighting />}
      </svg>
      {store && <div className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply" style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "240px 240px" }} aria-hidden data-testid="paper-grain" />}
      {/* Everything that isn't a prop (wall, floor, ceiling, tables…) still teaches a word on click. */}
      <div
        className="absolute inset-0 cursor-pointer"
        data-testid="scene-surface"
        aria-hidden
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const h = surfaceAt(backgroundId, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
          setPinned(null);
          setSurface(h);
          playSfx("clink");
          onPick(h);
        }}
      />
      {hotspots.map((h) => (
        <div
          key={h.id}
          role="button"
          tabIndex={0}
          data-testid={h.isNpc ? "hotspot-npc" : "hotspot"}
          data-word={h.word}
          aria-label={`${h.word} · ${h.pinyin}`}
          className={`story-hotspot absolute cursor-pointer rounded-md outline-none ${hover === h.id || pinned === h.id || selectedId === h.id ? "story-ring" : ""}`}
          style={{ left: `${h.bounds.x}%`, top: `${h.bounds.y}%`, width: `${h.bounds.w}%`, height: `${h.bounds.h}%` }}
          onMouseEnter={() => setHover(h.id)}
          onMouseLeave={() => setHover((v) => (v === h.id ? null : v))}
          onFocus={() => setHover(h.id)}
          onBlur={() => setHover((v) => (v === h.id ? null : v))}
          onClick={() => {
            setSurface(null);
            setPinned(h.id);
            playSfx(store ? (h.isNpc ? "clink" : "scan") : !h.isNpc && isFoodIcon(iconForHotspot(h)) ? "sizzle" : "clink");
            onPick(h);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              setPinned(h.id);
              onPick(h);
            }
          }}
        />
      ))}
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
      {overlay && <div className="absolute inset-0 z-20 flex items-stretch justify-center bg-[#2B1A12]/35 p-2 sm:p-3">{overlay}</div>}
    </div>
  );
}
