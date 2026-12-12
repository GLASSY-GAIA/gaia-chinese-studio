"use client";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { propIconSurface, surfaceAt } from "@/data/story/surfaces";
import { drawnObjectAt } from "./hitProbe";
import { toPinyin } from "@/data/story/author";
import { playPropFoley, playSfx } from "@/lib/story/soundscapeEngine";
import { vividHotspots } from "@/data/story/sceneHotspots";
import type { BackgroundId, NpcExpression, NpcId, SceneHotspot } from "@/types/story";
import { BROTH, Lantern, PropArt, SCENE_WATERCOLOR, WatercolorDefs } from "./art/PropArt";
import { moodFor, NpcCharacter } from "./art/NpcCharacter";
import { Backdrop } from "./art/Backdrop";
import { Atmosphere } from "./art/Atmosphere";
import { DepthLayer, MuteWash, Spotlight } from "./art/Depth";
import { SceneBackground, SceneLighting, VH, VW } from "./art/SceneArt";
import { MeiyijiaBack, MeiyijiaClerk, MeiyijiaFore, MeiyijiaFx, MeiyijiaLighting, MeiyijiaMid, MeiyijiaProduct, PAPER_GRAIN, SceneMotionStyle, WatercolorDefs as MeiyijiaWatercolorDefs } from "./art/MeiyijiaArt";
import { MEIYIJIA_WORD_ICON } from "@/data/stories/meiyijia/zones";
import { CONTAINER_SLOTS, isCarrySlot, isGiftSlot, isMarketZoneId, MARKET_WORD_ICON } from "@/data/stories/guangzhou/zones";
import { MarketProduct, MarketVendor, ShopperBasket } from "./art/GuangzhouMarketArt";
import { MarketBack, MarketFore, MarketFx, MarketLighting, MarketMid } from "./art/GuangzhouMarketScenes";
import type { MeiyijiaZoneId } from "@/types/story";
import { SceneDetails, SceneDressing, SceneForeground } from "./art/SceneDetails";
import { LuckinNpc, LuckinScene } from "./art/LuckinArt";
import { isLuckinZoneId, luckinZoneHotspots, SCENE_H, SCENE_W } from "@/data/stories/luckin/catalog";
import { WORD_ICON } from "./art/wordIcons";
import { VividPropLayer } from "./VividPropLayer";
import { ScenePropTooltip, type Rect } from "./ScenePropTooltip";
import { hudSafeBounds, propShadow } from "./SceneDepthLayout";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";

/*
 * The scene: layered vector restaurant + props on the hotspot slots + the illustrated NPC.
 * Hotspots get a breathing glow ring on hover/focus and a label clamped inside the stage;
 * a click opens the dictionary (and plays a little foley).
 */

/** Things the background already draws (no separate prop on top). */
const DRAWN_BY_SCENE = new Set(["sign", "door", "screen", "hours"]);

export const DEFAULT_SLOT_ICON: Partial<Record<BackgroundId, Record<string, string>>> = {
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

/** 美宜佳 store zones draw their own art (src/components/story/art/MeiyijiaArt.tsx). */
export const isMeiyijiaZone = (bg: BackgroundId): bg is MeiyijiaZoneId => bg.startsWith("myj_");

/** What a slot shows when its word has no drawing of its own (an abstract word on the tablet, a slip…). */
export const SLOT_FALLBACK: Record<string, string> = { tablet: "tablet", receipt: "receipt", card: "card", scanner: "qr", item: "receipt", lantern: "lantern", drink: "lemon_water", pot: "pot_twin", plate_l: "beef_slices", plate_r: "cabbage", snack: "snack", noodles: "noodle_long", bowl: "sauce_sesame", sauce_l: "sauce_sesame", sauce_m: "sauce_garlic", sauce_r: "sauce_chili", fruit: "fruit", nail: "nail" };

export function iconForHotspot(h: SceneHotspot, store = false, market = false): string {
  if (market) return MARKET_WORD_ICON[h.word] ?? "";
  if (store) return MEIYIJIA_WORD_ICON[h.word] ?? WORD_ICON[h.word] ?? "gift";
  return WORD_ICON[h.word] ?? SLOT_FALLBACK[h.id.split("-").pop()!] ?? "gift";
}

/** Hotspot ids end with their slot ("…-g1"); explore-mode products carry it in `slot:` form. */
const slotOf = (h: SceneHotspot) => (h.id.includes("slot:") ? h.id.split("slot:").pop()! : h.id.split("-").pop()!);

function slotArt(bg: BackgroundId, hotspots: SceneHotspot[]) {
  const store = isMeiyijiaZone(bg);
  const market = isMarketZoneId(bg);
  const filled: Record<string, string> = { ...(DEFAULT_SLOT_ICON[bg] ?? {}) };
  for (const h of hotspots) {
    if (h.isNpc) continue;
    filled[slotOf(h)] = iconForHotspot(h, store, market);
  }
  return filled;
}

/** A warm, soft-edged contact shadow under a prop, so it sits on its surface instead of floating. */
/**
 * The contact shadow under a prop, from the scene's physics (what holds it up): things that stand on the
 * floor or a table get one; signs, posters and anything hung on a wall or from the ceiling get none.
 */
function ContactShadow({ bg, slot, x, y, w, h }: { bg: BackgroundId; slot: string; x: number; y: number; w: number; h: number }) {
  const phys = SCENE_PHYSICS[bg];
  if (phys) return <g pointerEvents="none">{propShadow({ x, y, w, h }, phys.props[slot])}</g>;
  return <ellipse cx={x + w / 2} cy={y + h - 2} rx={w * 0.4} ry={Math.max(4, h * 0.055)} fill="rgba(55,52,58,0.18)" data-shadow data-contact-shadow pointerEvents="none" />;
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
  /** 瑞幸: order numbers the dialogue mentions, so the pickup screen shows them. */
  orderCodes?: string[];
}

/** A hotspot's clickable box, kept under the HUD band and above the dialogue box. */
function hitStyle(bounds: { x: number; y: number; w: number; h: number }) {
  const b = hudSafeBounds(bounds);
  return { left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` };
}

export function ScenarioStage({ backgroundId, npcId, expression, intro = false, hotspots, onPick, overlay, className, view, rush, hideNpc, selectedId, orderCodes }: ScenarioStageProps) {
  const store = isMeiyijiaZone(backgroundId);
  const market = isMarketZoneId(backgroundId);
  /** 瑞幸咖啡: editorial vector scenes drawn in their own 1200×675 units, props as <g data-prop-id>. */
  const luckin = isLuckinZoneId(backgroundId);
  /** Watercolor stories (美宜佳, 广州菜市场) share the ink filters, paper grain and pointer parallax. */
  const ink = store || market;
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
  // The scene's vivid background props (src/data/story/sceneHotspots.ts) answer like any other hotspot.
  // Luckin: every drawn prop answers with its own word, not only the ones the current line asks about
  // (a click on the scooter or the bags must not fall through to the shop window behind them).
  const spots = store || market ? hotspots : luckin ? [...hotspots, ...luckinZoneHotspots(backgroundId).filter((z) => !hotspots.some((h) => h.word === z.word || h.id.endsWith(`-${z.id.split("-walk-")[1]}`)))] : [...hotspots, ...vividHotspots(backgroundId)];
  const art = slotArt(backgroundId, hotspots);
  const slotHot: Record<string, SceneHotspot> = Object.fromEntries(hotspots.filter((h) => !h.isNpc).map((h) => [slotOf(h), h]));
  const npc = HOTSPOT_SLOTS.npc;
  const npcScale = 1.15;
  const mood = moodFor(expression, intro);
  /**
   * What the learner is pointing at, by what is drawn there (not by which rectangle is on top): the NPC
   * figure, a prop with its own word, or a bare surface. Rectangular hit boxes overlap (the scooter's box
   * reaches over the bags, the NPC's over the shelf), so a box only stands for the drawing under the pointer.
   */
  const pointed = (cx: number, cy: number, fallback?: SceneHotspot): { spot: SceneHotspot } | { surface: SceneHotspot } => {
    const tag = drawnObjectAt(box.current, cx, cy);
    if (!tag && fallback) return { spot: fallback };
    const npcSpot = spots.find((h) => h.isNpc) ?? fallback;
    if (tag?.getAttribute("data-testid") === "npc-character" && npcSpot) return { spot: npcSpot };
    const id = tag?.getAttribute("data-hotspot");
    const word = tag?.getAttribute("data-word");
    const own = (id ? spots.find((h) => h.id === id) : undefined) ?? (word ? spots.find((h) => !h.isNpc && h.word === word) : undefined);
    if (own) return { spot: own };
    const r = box.current?.getBoundingClientRect();
    const at = r ? { x: ((cx - r.left) / r.width) * 100, y: ((cy - r.top) / r.height) * 100 } : { x: 50, y: 50 };
    if (word && tag && (tag.hasAttribute("data-prop-id") || tag.hasAttribute("data-slot")))
      return { spot: { id: `${backgroundId}:drawn:${word}`, word, pinyin: toPinyin(word), glossByLang: {}, hskLevel: 3, bounds: { x: at.x - 2.5, y: at.y - 3, w: 5, h: 6 } } };
    return { surface: surfaceAt(backgroundId, at.x, at.y, tag?.getAttribute("data-surface") ?? null) };
  };
  const active = spots.find((h) => h.id === (hover ?? pinned)) ?? (hover ? undefined : surface ?? undefined);
  // Hover / focus / pick bolds the element's own silhouette (no rectangle): its slot art or the NPC.
  const hot = spots.find((h) => h.id === (hover ?? pinned ?? selectedId));
  const hotSlot = hot && !hot.isNpc ? slotOf(hot) : null;
  const sil = (on: boolean) => (on ? "story-sil story-silhouette" : "story-sil");
  // Depth while the store walk pans: the back layer moves less than the scene and the foreground more.
  // Nothing follows the pointer (scenes stay still). Values are in SVG units (1600 wide).
  const unit = size.w ? VW / size.w : 1;
  const panX = (view?.x ?? 0) * unit;
  const layer = (k: number) => ({ transform: `translate(${(panX * k).toFixed(1)}px, 0px)`, transition: "transform 600ms ease-out" });
  const px = (b: { x: number; y: number; w: number; h: number }) => ({ x: (b.x / 100) * VW, y: (b.y / 100) * VH, w: (b.w / 100) * VW, h: (b.h / 100) * VH });
  // The shopper's basket, around whatever they carry (c1, c2) at the market.
  const carried = market ? Object.keys(art).filter((k) => art[k] && isCarrySlot(k) && slots?.[k]).map((k) => px(slots[k])) : [];
  const basket = carried.length
    ? (() => {
        const x0 = Math.min(...carried.map((b) => b.x)) - 8;
        const x1 = Math.max(...carried.map((b) => b.x + b.w)) + 8;
        const y0 = Math.min(...carried.map((b) => b.y));
        const y1 = Math.max(...carried.map((b) => b.y + b.h)) + 10;
        return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      })()
    : null;

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#2B1A12] ${className ?? ""}`}
      data-testid="story-stage"
      data-background={backgroundId}
      data-expression={expression}
      data-mood={mood}
      data-rush={rush || undefined}
    >
      <svg viewBox={`0 0 ${VW} ${VH}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {luckin ? (
          <>
            <svg x={0} y={0} width={VW} height={VH} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} data-scene-units="1200x675">
              <LuckinScene id={backgroundId} hotspots={hotspots} rush={rush} hotSlot={hotSlot} orderCodes={orderCodes} />
            </svg>
            {!hideNpc && (
              <g className={sil(Boolean(hot?.isNpc))}>
                <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`} pointerEvents="none">
                  <LuckinNpc id={npcId} mood={mood} />
                </g>
              </g>
            )}
            <Atmosphere world="cafe" />
          </>
        ) : market ? (
          <>
            <SceneMotionStyle />
            <MeiyijiaWatercolorDefs />
            <g style={layer(0.06)}>
              <MarketBack id={backgroundId} />
              <Backdrop id={backgroundId} />
            </g>
            <MarketMid id={backgroundId} />
            {basket && <ShopperBasket {...basket} part="back" />}
            {Object.entries(art).map(([slot, icon]) => {
              const b = slots[slot];
              // An empty tank / tray / glass case is the stall's own container (drawn by MarketMid).
              if (!b || !icon || slot === "sign" || CONTAINER_SLOTS.has(slot)) return null;
              return (
                <Fragment key={slot}>
                  <ContactShadow bg={backgroundId} slot={slot} {...px(b)} />
                  <g data-slot={slot} data-surface={store ? undefined : propIconSurface(icon)} data-hotspot={slotHot[slot]?.id} data-word={slotHot[slot]?.word} className={sil(slot === hotSlot)}>
                    <MarketProduct icon={icon} priced={!isCarrySlot(slot)} gift={isGiftSlot(slot)} {...px(b)} />
                  </g>
                </Fragment>
              );
            })}
            {basket && <ShopperBasket {...basket} part="front" />}
            <MarketFx id={backgroundId} />
            {!hideNpc && (
              <g className={sil(Boolean(hot?.isNpc))}>
                <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`}>
                  <MarketVendor id={npcId} mood={mood} />
                </g>
              </g>
            )}
            <g style={layer(-0.1)}>
              <MarketFore id={backgroundId} />
            </g>
            <Atmosphere world="market" />
            <MarketLighting id={backgroundId} />
          </>
        ) : (
          <>
        {store ? (
          <>
            <SceneMotionStyle />
            <MeiyijiaWatercolorDefs />
            <g style={layer(0.06)}>
              <MeiyijiaBack id={backgroundId} rush={rush} />
              <Backdrop id={backgroundId} />
            </g>
            <MeiyijiaMid id={backgroundId} />
          </>
        ) : (
          <>
        <WatercolorDefs id={SCENE_WATERCOLOR} />
        {/* far: the room, muted so characters and props read first; drifts for depth */}
        <DepthLayer depth="far">
          <g transform={`translate(${VW / 2} ${VH / 2}) scale(1.025) translate(${-VW / 2} ${-VH / 2})`}>
            <SceneBackground id={backgroundId} />
            <SceneDetails id={backgroundId} />
            <Backdrop id={backgroundId} />
            <MuteWash w={VW} h={VH} amount={0.4} />
          </g>
        </DepthLayer>
        <Spotlight id={`spot-${backgroundId}`} cx={(npc.x / 100) * VW + (npc.w / 100) * VW * 0.5} cy={VH * 0.42} r={330} />
        {/* mid: props and the NPC, full colour and still (the hotspots sit on them) */}
          </>
        )}
        {Object.entries(art).map(([slot, icon]) => {
          const b = slots[slot];
          if (!b || DRAWN_BY_SCENE.has(icon) || DRAWN_BY_SCENE.has(slot)) return null;
          const r = px(b);
          return (
            <Fragment key={slot}>
            {icon !== "lantern" && <ContactShadow bg={backgroundId} slot={slot} {...r} />}
            <g data-slot={slot} data-surface={store ? undefined : propIconSurface(icon)} data-hotspot={slotHot[slot]?.id} data-word={slotHot[slot]?.word} className={sil(slot === hotSlot)}>
              {store ? (
                <MeiyijiaProduct icon={icon} {...r} />
              ) : slot === "noodles" ? (
                <Noodle {...r} />
              ) : icon === "lantern" ? (
                <g>
                  {/* the cord runs up to the ceiling, so the lantern hangs below the HUD band */}
                  <path d={`M${r.x + r.w / 2} 0 V${r.y + r.h * 0.55 - Math.min(r.w, r.h) * 0.42 * 1.9}`} stroke="#3A2E2A" strokeWidth={Math.max(2, Math.min(r.w, r.h) * 0.42 * 0.06)} />
                  <Lantern cx={r.x + r.w / 2} cy={r.y + r.h * 0.55} r={Math.min(r.w, r.h) * 0.42} />
                </g>
              ) : (
                <PropArt icon={icon} {...r} />
              )}
            </g>
            </Fragment>
          );
        })}
        {store ? (
          <>
        {store && <MeiyijiaFx id={backgroundId} />}
        {!hideNpc && (
          <g className={sil(Boolean(hot?.isNpc))}>
          <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`}>
            {store ? <MeiyijiaClerk gender={npcId === "myj_clerk_m" ? "male" : "female"} mood={mood} /> : <NpcCharacter id={npcId} mood={mood} expression={expression} />}
          </g>
          </g>
        )}
        {store && (
          <g style={layer(-0.1)}>
            <MeiyijiaFore id={backgroundId} />
          </g>
        )}
        <Atmosphere world={store ? "store" : "hotpot"} />
        {store ? <MeiyijiaLighting rush={rush} /> : <SceneLighting />}
          </>
        ) : (
          <>
        <SceneDressing id={backgroundId} />
        <svg x={0} y={0} width={VW} height={VH} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} data-scene-units="1200x675">
          <VividPropLayer scene={backgroundId} interactive={false} lit={(id) => hot?.id === id} />
        </svg>
        <g className={sil(Boolean(hot?.isNpc))}>
          <g transform={`translate(${(npc.x / 100) * VW - 10} ${VH - 640 * npcScale}) scale(${npcScale})`}>
            <NpcCharacter id={npcId} mood={mood} expression={expression} />
          </g>
        </g>
        {/* near: a few dark shapes low in the corners */}
        <DepthLayer depth="near">
          <SceneForeground id={backgroundId} />
        </DepthLayer>
        <Atmosphere world="hotpot" />
        <SceneLighting />
          </>
        )}
          </>
        )}
      </svg>
      {ink && <div className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "240px 240px" }} aria-hidden data-testid="paper-grain" />}
      {/* Everything that isn't a prop (wall, floor, ceiling, tables…) still teaches a word on click. */}
      <div
        className="absolute inset-0 cursor-pointer"
        data-testid="scene-surface"
        aria-hidden
        onClick={(e) => {
          // the same reading of the drawing as the hotspots: a prop drawn here answers with its own word
          const p = pointed(e.clientX, e.clientY);
          setHover(null);
          if ("spot" in p && spots.some((x) => x.id === p.spot.id)) {
            const own = p.spot;
            setSurface(null);
            setPinned(own.id);
            if (own.foleyId) playPropFoley(own.foleyId);
            else playSfx(!own.isNpc && isFoodIcon(iconForHotspot(own)) ? "sizzle" : "clink");
            onPick(own);
            return;
          }
          const h = "spot" in p ? p.spot : p.surface;
          setPinned(null);
          setSurface(h);
          playSfx("clink");
          onPick(h);
        }}
      />
      {spots.map((h) => (
        <div
          key={h.id}
          role="button"
          tabIndex={0}
          data-testid={h.isNpc ? "hotspot-npc" : "hotspot"}
          data-word={h.word}
          aria-label={`${h.word} · ${h.pinyin}`}
          className="story-hotspot absolute cursor-pointer outline-none"
          data-hot={hot?.id === h.id || undefined}
          style={hitStyle(h.bounds)}
          onMouseMove={(e) => {
            const p = pointed(e.clientX, e.clientY, h);
            const id = "spot" in p ? p.spot.id : null;
            setHover((v) => (v === id ? v : id));
          }}
          onMouseLeave={() => setHover(null)}
          onFocus={() => setHover(h.id)}
          onBlur={() => setHover((v) => (v === h.id ? null : v))}
          onClick={(e) => {
            const p = pointed(e.clientX, e.clientY, h);
            // the label shows what the click found, whatever the last hover said
            if ("surface" in p) {
              setHover(null);
              setPinned(null);
              setSurface(p.surface);
              playSfx("clink");
              onPick(p.surface);
              return;
            }
            const hit = p.spot;
            // a drawn prop the scene has no hotspot for still shows its word (as a bare spot does)
            const listed = spots.some((x) => x.id === hit.id);
            setSurface(listed ? null : hit);
            setPinned(listed ? hit.id : null);
            setHover(listed ? hit.id : null);
            if (hit.foleyId) playPropFoley(hit.foleyId);
            else playSfx(market || luckin ? "clink" : store ? (hit.isNpc ? "clink" : "scan") : !hit.isNpc && isFoodIcon(iconForHotspot(hit)) ? "sizzle" : "clink");
            onPick(hit);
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
