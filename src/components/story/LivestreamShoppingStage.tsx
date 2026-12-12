"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { toPinyin } from "@/data/story/author";
import { surfaceWord } from "@/data/story/surfaces";
import { apartmentAt, isApartment, LIVESTREAM_SLOTS, sceneById, STAGE_H, STAGE_W, type ApartmentLook, type LivestreamProp } from "@/data/stories/livestream/world";
import { playSfx, type StorySfx } from "@/lib/story/soundscapeEngine";
import type { LivestreamBackgroundId, SceneHotspot, StoryEvent } from "@/types/story";
import { moodFor } from "./art/NpcCharacter";
import { drawnSurfaceAt } from "./hitProbe";
import type { ScenarioStageProps } from "./ScenarioStage";
import { ScenePropTooltip } from "./ScenePropTooltip";
import { vividHotspots } from "@/data/story/sceneHotspots";
import { VividPropLayer } from "./VividPropLayer";
import { GroundShadows, hudSafeRect } from "./SceneDepthLayout";
import { LivestreamPerson, LivestreamPropArt, LivestreamRoom, livestreamSurfaceAt } from "./scenes/LivestreamShoppingScenes";

/*
 * The 中国直播间购物记 stage: one <svg viewBox="0 0 1200 675"> per scene, the same contract as
 * the other SVG stories. Every prop is a <g data-prop-id> whose hit area is exactly its drawing
 * rectangle; hover or focus shows only its silhouette and the 中文 · pinyin · translation badge.
 * Bare spots (wall, floor, door, shelves) still teach a word. In 小林's flat only what she owns at
 * that point of the story is drawn (and clickable): apartmentAt(event id).
 */

const pct = (r: readonly [number, number, number, number]) => ({ x: (r[0] / STAGE_W) * 100, y: (r[1] / STAGE_H) * 100, w: (r[2] / STAGE_W) * 100, h: (r[3] / STAGE_H) * 100 });

/** The props drawn in a scene: in the flat, only what is owned at this point of the story. */
export function livestreamProps(bg: LivestreamBackgroundId, look: ApartmentLook): LivestreamProp[] {
  const all = sceneById(bg).props;
  return isApartment(bg) ? all.filter((pr) => look.slots.has(pr.slot)) : all;
}

/** A scene's props as hotspots: the event's own (same ids as the curriculum) plus every other prop. */
export function livestreamHotspots(bg: LivestreamBackgroundId, own: SceneHotspot[] = [], look: ApartmentLook = apartmentAt(null)): SceneHotspot[] {
  const slots = LIVESTREAM_SLOTS[bg];
  const props = livestreamProps(bg, look).map((pr): SceneHotspot => {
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

const SURFACE_WORD = {
  wall: { word: "墙", en: "wall", vi: "bức tường", hsk: 3 },
  floor: { word: "地板", en: "floor", vi: "sàn nhà", hsk: 4 },
  ceiling: { word: "天花板", en: "ceiling", vi: "trần nhà", hsk: 6 },
} as const;

/** The word for a bare spot of the scene (x, y in stage units). */
export function livestreamSurfaceHotspot(bg: LivestreamBackgroundId, x: number, y: number): SceneHotspot {
  const kind = livestreamSurfaceAt(bg, x, y);
  const s = SURFACE_WORD[kind];
  return { id: `${bg}:surface:${kind}`, word: s.word, pinyin: toPinyin(s.word), glossByLang: { en: s.en, vi: s.vi }, hskLevel: s.hsk, bounds: pct([Math.max(0, x - 30), Math.max(0, y - 20), 60, 40]) };
}

const PAPER = new Set(["notice", "menu", "poster", "screen", "cart", "timer", "tag", "sign", "live"]);
const sfxFor = (prop: LivestreamProp | undefined): StorySfx => (prop && PAPER.has(prop.slot) ? "paper" : "clink");

/** Furniture is drawn first, so what stands on it is drawn over its top. */
const FURNITURE = new Set(["table", "desk", "bed", "counter", "shelf", "shelves"]);

const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = STAGE_H - 640 * NPC_SCALE;

export function LivestreamShoppingStage({ event, backgroundId, npcId, expression, intro = false, hotspots, onPick, view, className }: ScenarioStageProps & { event?: StoryEvent }) {
  const bg = backgroundId as LivestreamBackgroundId;
  const scene = sceneById(bg);
  const look = useMemo(() => apartmentAt(event?.id), [event?.id]);
  const props = useMemo(() => livestreamProps(bg, look), [bg, look]);
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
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

  const all = useMemo(() => [...livestreamHotspots(bg, event?.hotspots ?? hotspots, look), ...vividHotspots(bg)], [bg, event, hotspots, look]);
  const npcSpot = all.find((h) => h.isNpc);
  const mood = moodFor(expression, intro);
  const activeId = hover ?? pinned;
  const active = all.find((h) => h.id === activeId) ?? (hover ? undefined : surface ?? undefined);

  const pickProp = (h: SceneHotspot, prop?: LivestreamProp) => {
    setSurface(null);
    setPinned(h.id);
    playSfx(sfxFor(prop));
    onPick(h);
  };
  const pickSurface = (e: MouseEvent<SVGRectElement>) => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const drawn = surfaceWord(drawnSurfaceAt(el.parentElement, e.clientX, e.clientY));
    const base = livestreamSurfaceHotspot(bg, pt.x, pt.y);
    const h: SceneHotspot = drawn ? { ...base, id: `${bg}:surface:drawn:${drawn[0]}`, word: drawn[0], pinyin: toPinyin(drawn[0]), glossByLang: { en: drawn[1], vi: drawn[2] }, hskLevel: drawn[3] } : base;
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const keys = (h: SceneHotspot, prop?: LivestreamProp) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    pickProp(h, prop);
  };
  const ring = (id: string) => hover === id || pinned === id;
  const npcBox = npcSpot ? [(npcSpot.bounds.x / 100) * STAGE_W, (npcSpot.bounds.y / 100) * STAGE_H, (npcSpot.bounds.w / 100) * STAGE_W, (npcSpot.bounds.h / 100) * STAGE_H] : null;

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#FFF0EB] ${className ?? ""}`}
      data-testid="story-stage"
      data-stage="livestream"
      data-apartment={isApartment(bg) ? [...look.slots].sort().join(" ") : undefined}
      data-background={bg}
      data-light={scene.light}
      data-expression={expression}
      data-mood={mood}
    >
      <svg ref={svg} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-testid="livestream-svg">
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="transparent" data-testid="scene-surface" className="cursor-pointer" onClick={pickSurface} />
        <LivestreamRoom id={bg} look={look} />
        <GroundShadows scene={bg} props={props} />
        {[...props].sort((a, b) => Number(FURNITURE.has(b.slot)) - Number(FURNITURE.has(a.slot))).map((pr) => {
          const h = all.find((x) => !x.isNpc && x.word === pr.word && Math.abs(x.bounds.x - (pr.r[0] / STAGE_W) * 100) < 0.01);
          if (!h) return null;
          const [x, y, w, hh] = hudSafeRect(pr.r);
          return (
            <g
              key={pr.slot}
              data-prop-id={pr.slot}
              data-testid="hotspot"
              data-word={pr.word}
              role="button"
              tabIndex={0}
              aria-label={`${pr.word} · ${h.pinyin}`}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHover(h.id)}
              onMouseLeave={() => setHover((v) => (v === h.id ? null : v))}
              onFocus={() => setHover(h.id)}
              onBlur={() => setHover((v) => (v === h.id ? null : v))}
              onClick={() => pickProp(h, pr)}
              onKeyDown={keys(h, pr)}
            >
              <rect x={x} y={y} width={w} height={hh} fill="transparent" pointerEvents="all" />
              <g pointerEvents="none" className={ring(h.id) ? "story-sil story-silhouette" : "story-sil"}>
                <LivestreamPropArt scene={bg} prop={pr} look={look} />
              </g>
            </g>
          );
        })}
        <VividPropLayer scene={bg} lit={ring} onHover={(id, on) => setHover((v) => (on ? id : v === id ? null : v))} onPick={(h) => pickProp(h)} />
        <g pointerEvents="none" className={npcSpot && ring(npcSpot.id) ? "story-sil story-silhouette" : "story-sil"}>
          <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`}>
            <LivestreamPerson id={npcId} mood={mood} />
          </g>
        </g>
        {npcSpot && npcBox && (
          <g data-prop-id="npc">
            <rect
              x={npcBox[0]}
              y={npcBox[1]}
              width={npcBox[2]}
              height={npcBox[3]}
              fill="transparent"
              pointerEvents="all"
              role="button"
              tabIndex={0}
              aria-label={`${npcSpot.word} · ${npcSpot.pinyin}`}
              data-testid="hotspot-npc"
              data-word={npcSpot.word}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHover(npcSpot.id)}
              onMouseLeave={() => setHover((v) => (v === npcSpot.id ? null : v))}
              onFocus={() => setHover(npcSpot.id)}
              onBlur={() => setHover((v) => (v === npcSpot.id ? null : v))}
              onClick={() => pickProp(npcSpot)}
              onKeyDown={keys(npcSpot)}
            />
          </g>
        )}
      </svg>
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}
