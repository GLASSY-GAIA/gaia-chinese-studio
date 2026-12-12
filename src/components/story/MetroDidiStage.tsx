"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { toPinyin } from "@/data/story/author";
import { MOBILITY_SLOTS, PHONE_CALLS, STAGE_H, STAGE_W, mobilitySceneById, type MobilityProp } from "@/data/stories/metro/world";
import { playPropFoley, playSfx, type StorySfx } from "@/lib/story/soundscapeEngine";
import type { MobilityBackgroundId, SceneHotspot, StoryEvent } from "@/types/story";
import { moodFor } from "./art/NpcCharacter";
import { Crowd, INK, MetroPropArt, MetroRoom } from "./art/MetroDidiArt";
import { RetailPerson } from "./art/RetailCareerArt";
import type { ScenarioStageProps } from "./ScenarioStage";
import { ScenePropTooltip } from "./ScenePropTooltip";
import { vividHotspots } from "@/data/story/sceneHotspots";
import { VividPropLayer } from "./VividPropLayer";
import { GroundShadows } from "./SceneDepthLayout";
import { drawnSurfaceAt } from "./hitProbe";
import { surfaceWord } from "@/data/story/surfaces";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";

/*
 * The 城市出行记 stage: one <svg viewBox="0 0 1200 675"> per scene.
 *
 *   room   sky, streets, halls (never interactive)
 *   props  each a <g data-prop-id> hit-tested on its painted shapes only (no rectangle):
 *          hover / focus lifts the silhouette itself (a contour drop-shadow, a slightly
 *          heavier ink line, scale 1.035, a little more colour) and shows the
 *          Chinese · Pinyin · meaning tag; a click opens the dictionary and plays the word
 *   NPC    one speaker per scene, in the room or, for phone calls, inside a call card
 */

/** A scene's props as hotspots: the event's own (same ids as the curriculum) plus every other prop. */
export function metroHotspots(bg: MobilityBackgroundId, own: SceneHotspot[] = []): SceneHotspot[] {
  const scene = mobilitySceneById(bg);
  const slots = MOBILITY_SLOTS[bg];
  const props = scene.props.map((pr): SceneHotspot => {
    const mine = own.find((h) => !h.isNpc && (h.id.endsWith(`-${pr.slot}`) || h.word === pr.word));
    return {
      id: mine?.id ?? `${bg}:slot:${pr.slot}`,
      word: pr.word,
      pinyin: mine?.pinyin ?? pr.pinyin ?? toPinyin(pr.word),
      glossByLang: mine?.glossByLang ?? { en: pr.en, vi: pr.vi },
      hskLevel: pr.hsk,
      bounds: slots[pr.slot],
    };
  });
  return [...props, ...own.filter((h) => h.isNpc)];
}

/** Is this scene a phone call (the NPC in a call card)? */
export function isPhoneScene(event: Pick<StoryEvent, "id" | "npcId">): boolean {
  return event.npcId === "didi_support" || PHONE_CALLS.has(event.id.replace(/^md-/, ""));
}

const BEEP = new Set(["machine", "qr", "gate", "xray", "nav", "phone", "screen"]);
const PAPER = new Set(["receipt", "form", "pass", "ticket", "fares", "map", "id", "badge", "chart"]);
function sfxFor(prop: MobilityProp | undefined): StorySfx {
  if (!prop) return "clink";
  if (BEEP.has(prop.slot)) return "scan";
  if (PAPER.has(prop.slot)) return "paper";
  return "clink";
}

const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = STAGE_H - 640 * NPC_SCALE;
/** The call card: where a phone-call NPC appears. */
const CALL = { x: 800, y: 100, w: 330, h: 380 };

/** Silhouette hover: the drawing itself lifts; there is never a box around it. */
const HOVER_CSS = `
.md-prop { transform-box: fill-box; transform-origin: 50% 60%; transition: transform 140ms ease, filter 140ms ease; }
.md-prop:focus { outline: none; }
.md-prop[data-hot="1"] { transform: scale(1.035); filter: drop-shadow(0 0 0.5px ${INK}) drop-shadow(0 0 3px #FF3737) drop-shadow(0 3px 4px rgba(55,52,58,0.35)) saturate(1.3); }
.md-prop[data-hot="1"] [stroke="${INK}"] { stroke-width: 2.55px; }
.md-npc { transition: filter 140ms ease; }
.md-npc[data-hot="1"] { filter: drop-shadow(0 0 3px #FF3737) saturate(1.2); }
@media (prefers-reduced-motion: reduce) { .md-prop, .md-npc { transition: none; } .md-prop[data-hot="1"] { transform: none; } .md-rain { display: none; } }
`;

export function MetroDidiStage({ event, backgroundId, npcId, expression, intro = false, hotspots, onPick, view, className, rush }: ScenarioStageProps & { event?: StoryEvent }) {
  const bg = backgroundId as MobilityBackgroundId;
  const scene = mobilitySceneById(bg);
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

  const all = useMemo(() => [...metroHotspots(bg, event?.hotspots ?? hotspots), ...vividHotspots(bg)], [bg, event, hotspots]);
  const npcSpot = all.find((h) => h.isNpc);
  const mood = moodFor(expression, intro);
  const phone = event ? isPhoneScene(event) : npcId === "didi_support";
  const crowd = rush ?? event?.rush;
  const activeId = hover ?? pinned;
  const active = all.find((h) => h.id === activeId) ?? (hover ? undefined : (surface ?? undefined));
  const hot = (id: string) => (hover === id || pinned === id ? "1" : undefined);

  /** A bare spot: the word for what is drawn under the pointer (barrier, escalator, rain…), else floor / wall. */
  const pickSurface = (e: MouseEvent<SVGRectElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const floor = ((SCENE_PHYSICS[bg]?.floor ?? 70) / 100) * STAGE_H;
    const w = surfaceWord(drawnSurfaceAt(box.current, e.clientX, e.clientY)) ?? surfaceWord(pt.y >= floor ? "floor" : "wall")!;
    const h: SceneHotspot = { id: `${bg}:surface:${w[0]}`, word: w[0], pinyin: toPinyin(w[0]), glossByLang: { en: w[1], vi: w[2] }, hskLevel: w[3], bounds: { x: Math.max(0, (pt.x / STAGE_W) * 100 - 2.5), y: Math.max(0, (pt.y / STAGE_H) * 100 - 3), w: 5, h: 6 } };
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const pick = (h: SceneHotspot, prop?: MobilityProp) => {
    setSurface(null);
    setPinned(h.id);
    // a prop with its own foley plays that; the rest keep the stage's click sound (never both)
    if (h.foleyId) playPropFoley(h.foleyId);
    else playSfx(sfxFor(prop));
    onPick(h);
  };
  const keys = (h: SceneHotspot, prop?: MobilityProp) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    pick(h, prop);
  };
  const enter = (id: string) => () => setHover(id);
  const leave = (id: string) => () => setHover((v) => (v === id ? null : v));

  // The NPC's tag sits over the figure (or the call card) it names.
  const npcTag = npcSpot && phone ? { ...npcSpot, bounds: { x: (CALL.x / STAGE_W) * 100, y: (CALL.y / STAGE_H) * 100, w: (CALL.w / STAGE_W) * 100, h: (CALL.h / STAGE_H) * 100 } } : npcSpot;
  const tag = active && npcSpot && active.id === npcSpot.id ? npcTag : active;

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#2F3440] ${className ?? ""}`}
      data-testid="story-stage"
      data-stage="metro"
      data-background={bg}
      data-mood={mood}
      data-env={scene.mood}
      data-expression={expression}
      data-phone={phone || undefined}
    >
      <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-testid="metro-svg">
        <style>{HOVER_CSS}</style>
        <defs>
          {/* Sticker finish: a white cut-line around each prop and a hard offset shadow, like the app's cards. */}
          <filter id="md-sticker" x="-10%" y="-10%" width="125%" height="125%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="grow" />
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite in="white" in2="grow" operator="in" result="outline" />
            <feOffset in="grow" dx="3" dy="4" result="off" />
            <feFlood floodColor="#37343A" floodOpacity="0.16" result="ink" />
            <feComposite in="ink" in2="off" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="transparent" data-testid="scene-surface" className="cursor-pointer" onClick={pickSurface} />
        <g pointerEvents="none">
          <MetroRoom id={bg} />
        </g>
        <GroundShadows scene={bg} props={scene.props} />
        {crowd && bg !== "beijing_transfer_hub" && bg !== "night_concert_station" && <Crowd y={500} n={12} from={20} to={760} />}
        {scene.props.map((pr) => {
          const h = all.find((x) => !x.isNpc && x.word === pr.word && Math.abs(x.bounds.x - (pr.r[0] / STAGE_W) * 100) < 0.01);
          if (!h) return null;
          return (
            <g
              key={pr.slot}
              className="md-prop cursor-pointer"
              data-prop-id={pr.slot}
              data-testid="hotspot"
              data-word={pr.word}
              data-hot={hot(h.id)}
              role="button"
              tabIndex={0}
              aria-label={`${pr.word} · ${h.pinyin}`}
              pointerEvents="visiblePainted"
              onMouseEnter={enter(h.id)}
              onMouseLeave={leave(h.id)}
              onFocus={enter(h.id)}
              onBlur={leave(h.id)}
              onClick={() => pick(h, pr)}
              onKeyDown={keys(h, pr)}
            >
              <g filter="url(#md-sticker)">
                <MetroPropArt scene={bg} prop={pr} />
              </g>
            </g>
          );
        })}
        <VividPropLayer scene={bg} lit={(id) => Boolean(hot(id))} onHover={(id, on) => setHover((v) => (on ? id : v === id ? null : v))} onPick={(h) => pick(h)} />
        {/* The speaker: in the room, or on a phone call inside the call card. */}
        <g
          className="md-npc cursor-pointer"
          data-prop-id="npc"
          data-hot={npcSpot ? hot(npcSpot.id) : undefined}
          data-testid={npcSpot ? "hotspot-npc" : undefined}
          data-word={npcSpot?.word}
          role={npcSpot ? "button" : undefined}
          tabIndex={npcSpot ? 0 : undefined}
          aria-label={npcSpot ? `${npcSpot.word} · ${npcSpot.pinyin}` : undefined}
          onMouseEnter={npcSpot ? enter(npcSpot.id) : undefined}
          onMouseLeave={npcSpot ? leave(npcSpot.id) : undefined}
          onFocus={npcSpot ? enter(npcSpot.id) : undefined}
          onBlur={npcSpot ? leave(npcSpot.id) : undefined}
          onClick={npcSpot ? () => pick(npcSpot) : undefined}
          onKeyDown={npcSpot ? keys(npcSpot) : undefined}
        >
          {phone ? (
            <g data-testid="metro-call-card">
              <defs>
                <clipPath id={`md-call-${bg}`}>
                  <rect x={CALL.x + 10} y={CALL.y + 44} width={CALL.w - 20} height={CALL.h - 110} />
                </clipPath>
              </defs>
              <rect x={CALL.x + 6} y={CALL.y + 6} width={CALL.w} height={CALL.h} fill={INK} />
              <rect x={CALL.x} y={CALL.y} width={CALL.w} height={CALL.h} fill="#FFFDF9" stroke={INK} strokeWidth={1.75} />
              <rect x={CALL.x} y={CALL.y} width={CALL.w} height={36} fill="#FF8383" stroke={INK} strokeWidth={1.75} />
              <text x={CALL.x + 14} y={CALL.y + 18} fontSize={18} fontWeight={700} fill={INK} dominantBaseline="central" fontFamily="'Noto Sans SC',sans-serif">
                通话中 · 00:{intro ? "05" : "42"}
              </text>
              <rect x={CALL.x + 10} y={CALL.y + 44} width={CALL.w - 20} height={CALL.h - 110} fill="#FFF0EB" />
              <g clipPath={`url(#md-call-${bg})`}>
                <g transform={`translate(${CALL.x + CALL.w / 2 - 200 * 0.78} ${CALL.y + 40}) scale(0.78)`}>
                  <RetailPerson id={npcId} mood={mood} />
                </g>
              </g>
              <circle cx={CALL.x + CALL.w / 2 - 50} cy={CALL.y + CALL.h - 32} r={20} fill="#C9CDD2" stroke={INK} strokeWidth={1.75} />
              <circle cx={CALL.x + CALL.w / 2 + 50} cy={CALL.y + CALL.h - 32} r={20} fill="#FF3737" stroke={INK} strokeWidth={1.75} />
              <path d={`M${CALL.x + CALL.w / 2 + 40} ${CALL.y + CALL.h - 30} q10 -8 20 0`} stroke="#FFFDF9" strokeWidth={4} fill="none" />
            </g>
          ) : (
            <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`}>
              {/* Hit shape: the figure's own head and body outline, invisible. */}
              <g fill="transparent" pointerEvents="visiblePainted" data-testid="metro-npc-hit">
                <ellipse cx={200} cy={210} rx={110} ry={130} />
                <path d="M66 640 L84 388 Q94 338 150 324 L250 324 Q306 338 316 388 L334 640z" />
              </g>
              <RetailPerson id={npcId} mood={mood} />
            </g>
          )}
        </g>
      </svg>
      {tag && size.w > 0 && <ScenePropTooltip key={`${tag.id}:${tag.bounds.x}:${tag.bounds.y}`} hotspot={tag} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}
