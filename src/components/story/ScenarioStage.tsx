"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { surfaceAt } from "@/data/story/surfaces";
import { playSfx } from "@/lib/story/soundscapeEngine";
import type { BackgroundId, NpcExpression, NpcId, SceneHotspot } from "@/types/story";
import { BROTH, Lantern, PropArt, SCENE_WATERCOLOR, WatercolorDefs } from "./art/PropArt";
import { moodFor, NpcCharacter } from "./art/NpcCharacter";
import { DepthLayer, MuteWash, Spotlight, useParallax } from "./art/Depth";
import { SceneBackground, SceneLighting, VH, VW } from "./art/SceneArt";
import { SceneDetails, SceneDressing, SceneForeground } from "./art/SceneDetails";
import { WORD_ICON } from "./art/wordIcons";
import { ScenePropTooltip, type Rect } from "./ScenePropTooltip";

/*
 * The scene: layered vector restaurant + props on the hotspot slots + the illustrated NPC.
 * Hotspots get a breathing glow ring on hover/focus and a label clamped inside the stage;
 * a click opens the dictionary (and plays a little foley).
 */

/** Things the background already draws (no separate prop on top). */
const DRAWN_BY_SCENE = new Set(["sign", "door", "screen", "hours"]);

const DEFAULT_SLOT_ICON: Partial<Record<BackgroundId, Record<string, string>>> = {
  entrance_facade: { lantern: "lantern" },
  reception_desk: { lantern: "lantern", tablet: "tablet", receipt: "receipt" },
  waiting_area: { lantern: "lantern", snack: "snack", drink: "lemon_water", fruit: "watermelon", nail: "nail" },
  dining_booth: { lantern: "lantern", pot: "pot_twin", plate_l: "beef_slices", plate_r: "cabbage", drink: "sour_plum" },
  sauce_bar: { lantern: "lantern", sauce_l: "sauce_sesame", sauce_m: "sauce_garlic", sauce_r: "sauce_chili", fruit: "fruit", bowl: "sauce_sesame" },
  noodle_stage: { lantern: "lantern", pot: "pot_tomato", plate_l: "beef_slices", plate_r: "tofu" },
  checkout_counter: { lantern: "lantern", scanner: "qr", gift: "gift", receipt: "receipt" },
};

const FOOD = /^(pot_|beef|pork|wagyu|tripe|aorta|duck|fish|shrimp|tofu|noodle|ciba|gluten|cabbage|potato|enoki|corn|dumplings|rice|snack|fruit|watermelon)/;

export const isFoodIcon = (icon: string) => FOOD.test(icon) || Boolean(BROTH[icon]);

/** What a slot shows when its word has no drawing of its own (an abstract word on the tablet, a slip…). */
const SLOT_FALLBACK: Record<string, string> = { tablet: "tablet", receipt: "receipt", card: "card", scanner: "qr", item: "receipt", lantern: "lantern", drink: "lemon_water", pot: "pot_twin", plate_l: "beef_slices", plate_r: "cabbage", snack: "snack", noodles: "noodle_long", bowl: "sauce_sesame", sauce_l: "sauce_sesame", sauce_m: "sauce_garlic", sauce_r: "sauce_chili", fruit: "fruit", nail: "nail" };

export function iconForHotspot(h: SceneHotspot): string {
  return WORD_ICON[h.word] ?? SLOT_FALLBACK[h.id.split("-").pop()!] ?? "gift";
}

function slotArt(bg: BackgroundId, hotspots: SceneHotspot[]) {
  const filled: Record<string, string> = { ...(DEFAULT_SLOT_ICON[bg] ?? {}) };
  for (const h of hotspots) {
    if (h.isNpc) continue;
    const slot = h.id.split("-").pop()!;
    filled[slot] = iconForHotspot(h);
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
}

export function ScenarioStage({ backgroundId, npcId, expression, intro = false, hotspots, onPick, overlay, className, view }: ScenarioStageProps) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [surface, setSurface] = useState<SceneHotspot | null>(null);
  useParallax(box);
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
  const px = (b: { x: number; y: number; w: number; h: number }) => ({ x: (b.x / 100) * VW, y: (b.y / 100) * VH, w: (b.w / 100) * VW, h: (b.h / 100) * VH });

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#2B1A12] ${className ?? ""}`}
      data-testid="story-stage"
      data-background={backgroundId}
      data-expression={expression}
      data-mood={mood}
    >
      <svg viewBox={`0 0 ${VW} ${VH}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <WatercolorDefs id={SCENE_WATERCOLOR} />
        {/* far: the room, muted so characters and props read first; drifts for depth */}
        <DepthLayer depth="far">
          <g transform={`translate(${VW / 2} ${VH / 2}) scale(1.025) translate(${-VW / 2} ${-VH / 2})`}>
            <SceneBackground id={backgroundId} />
            <SceneDetails id={backgroundId} />
            <MuteWash w={VW} h={VH} />
          </g>
        </DepthLayer>
        <Spotlight id={`spot-${backgroundId}`} cx={(npc.x / 100) * VW + (npc.w / 100) * VW * 0.5} cy={VH * 0.42} r={330} />
        {/* mid: props and the NPC, full colour and still (the hotspots sit on them) */}
        {Object.entries(art).map(([slot, icon]) => {
          const b = slots[slot];
          if (!b || DRAWN_BY_SCENE.has(icon) || DRAWN_BY_SCENE.has(slot)) return null;
          const r = px(b);
          if (slot === "noodles") return <Noodle key={slot} {...r} />;
          if (icon === "lantern") return <Lantern key={slot} cx={r.x + r.w / 2} cy={r.y + r.h * 0.55} r={Math.min(r.w, r.h) * 0.42} />;
          return <PropArt key={slot} icon={icon} {...r} />;
        })}
        <SceneDressing id={backgroundId} />
        <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`}>
          <NpcCharacter id={npcId} mood={mood} expression={expression} />
        </g>
        {/* near: a few dark shapes low in the corners */}
        <DepthLayer depth="near">
          <SceneForeground id={backgroundId} />
        </DepthLayer>
        <SceneLighting />
      </svg>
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
          className={`story-hotspot absolute cursor-pointer rounded-md outline-none ${hover === h.id || pinned === h.id ? "story-ring" : ""}`}
          style={{ left: `${h.bounds.x}%`, top: `${h.bounds.y}%`, width: `${h.bounds.w}%`, height: `${h.bounds.h}%` }}
          onMouseEnter={() => setHover(h.id)}
          onMouseLeave={() => setHover((v) => (v === h.id ? null : v))}
          onFocus={() => setHover(h.id)}
          onBlur={() => setHover((v) => (v === h.id ? null : v))}
          onClick={() => {
            setSurface(null);
            setPinned(h.id);
            playSfx(!h.isNpc && isFoodIcon(iconForHotspot(h)) ? "sizzle" : "clink");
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
