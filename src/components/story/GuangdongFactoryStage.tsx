"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { toPinyin } from "@/data/story/author";
import { surfaceWord } from "@/data/story/surfaces";
import { GUANGDONG_SLOTS, officeSampleAt, sceneById, STAGE_H, STAGE_W, type GuangdongProp } from "@/data/stories/guangdong/world";
import { playPropFoley, playSfx, type StorySfx } from "@/lib/story/soundscapeEngine";
import type { GuangdongBackgroundId, SceneHotspot, StoryEvent } from "@/types/story";
import { moodFor } from "./art/NpcCharacter";
import { drawnSurfaceAt } from "./hitProbe";
import type { ScenarioStageProps } from "./ScenarioStage";
import { ScenePropTooltip } from "./ScenePropTooltip";
import { vividHotspots } from "@/data/story/sceneHotspots";
import { VividPropLayer } from "./VividPropLayer";
import { GroundShadows } from "./SceneDepthLayout";
import { GuangdongPerson, GuangdongPropArt, GuangdongRoom, guangdongSurfaceAt } from "./scenes/GuangdongFactoryScenes";

/*
 * The 广东工厂参观记 stage: one <svg viewBox="0 0 1200 675"> per scene, the same contract as the
 * other SVG stories. Every prop is a <g data-prop-id> whose hit area is exactly its drawing
 * rectangle; hover or focus shows only its silhouette and the 中文 · pinyin · translation badge.
 * Bare spots (wall, floor, door, windows) still teach a word. In the Ho Chi Minh City office the
 * desk only holds a sample once one exists in the story (officeSampleAt(event id)).
 */

const pct = (r: readonly [number, number, number, number]) => ({ x: (r[0] / STAGE_W) * 100, y: (r[1] / STAGE_H) * 100, w: (r[2] / STAGE_W) * 100, h: (r[3] / STAGE_H) * 100 });

/** The props drawn in a scene: the office desk holds a sample only once the story has one. */
export function guangdongProps(bg: GuangdongBackgroundId, eventId?: string | null): GuangdongProp[] {
  const all = sceneById(bg).props;
  return bg === "hcmc_trading_office" && officeSampleAt(eventId) === "none" ? all.filter((pr) => pr.slot !== "sample") : all;
}

/** A scene's props as hotspots: the event's own (same ids as the curriculum) plus every other prop. */
export function guangdongHotspots(bg: GuangdongBackgroundId, own: SceneHotspot[] = [], eventId?: string | null): SceneHotspot[] {
  const slots = GUANGDONG_SLOTS[bg];
  const props = guangdongProps(bg, eventId).map((pr): SceneHotspot => {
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
export function guangdongSurfaceHotspot(bg: GuangdongBackgroundId, x: number, y: number): SceneHotspot {
  const kind = guangdongSurfaceAt(bg, x, y);
  const s = SURFACE_WORD[kind];
  return { id: `${bg}:surface:${kind}`, word: s.word, pinyin: toPinyin(s.word), glossByLang: { en: s.en, vi: s.vi }, hskLevel: s.hsk, bounds: pct([Math.max(0, x - 30), Math.max(0, y - 20), 60, 40]) };
}

const PAPER = new Set(["board", "map", "catalog", "passport", "sign", "wifi", "breakfast", "card", "certs", "banner", "kanban", "chart", "report", "list", "quote", "contract", "drawing", "booth", "poster", "brochure", "hsr", "taxi"]);
const sfxFor = (prop: GuangdongProp | undefined): StorySfx => (prop && PAPER.has(prop.slot) ? "paper" : "clink");

/** Furniture is drawn first, so what stands on it is drawn over its top. */
const FURNITURE = new Set(["table", "desk", "counter", "shelf", "line", "bench", "racks", "rack", "aisle"]);

const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = STAGE_H - 640 * NPC_SCALE;

export function GuangdongFactoryStage({ event, backgroundId, npcId, expression, intro = false, hotspots, onPick, view, className }: ScenarioStageProps & { event?: StoryEvent }) {
  const bg = backgroundId as GuangdongBackgroundId;
  const scene = sceneById(bg);
  const eventId = event?.id ?? null;
  const props = useMemo(() => guangdongProps(bg, eventId), [bg, eventId]);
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

  const all = useMemo(() => [...guangdongHotspots(bg, event?.hotspots ?? hotspots, eventId), ...vividHotspots(bg)], [bg, event, hotspots, eventId]);
  const npcSpot = all.find((h) => h.isNpc);
  const mood = moodFor(expression, intro);
  const activeId = hover ?? pinned;
  const active = all.find((h) => h.id === activeId) ?? (hover ? undefined : surface ?? undefined);

  const pickProp = (h: SceneHotspot, prop?: GuangdongProp) => {
    setSurface(null);
    setPinned(h.id);
    // a prop with its own foley plays that; the rest keep the stage's click sound (never both)
    if (h.foleyId) playPropFoley(h.foleyId);
    else playSfx(sfxFor(prop));
    onPick(h);
  };
  const pickSurface = (e: MouseEvent<SVGRectElement>) => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const drawn = surfaceWord(drawnSurfaceAt(el.parentElement, e.clientX, e.clientY));
    const base = guangdongSurfaceHotspot(bg, pt.x, pt.y);
    const h: SceneHotspot = drawn ? { ...base, id: `${bg}:surface:drawn:${drawn[0]}`, word: drawn[0], pinyin: toPinyin(drawn[0]), glossByLang: { en: drawn[1], vi: drawn[2] }, hskLevel: drawn[3] } : base;
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const keys = (h: SceneHotspot, prop?: GuangdongProp) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    pickProp(h, prop);
  };
  const ring = (id: string) => hover === id || pinned === id;
  // The speaker answers where the figure is drawn (not a box around it), like every prop.
  const npcHit = npcSpot
    ? {
        "data-prop-id": "npc",
        "data-testid": "hotspot-npc",
        "data-word": npcSpot.word,
        role: "button" as const,
        tabIndex: 0,
        "aria-label": `${npcSpot.word} · ${npcSpot.pinyin}`,
        className: "story-npc-hit cursor-pointer outline-none",
        onMouseEnter: () => setHover(npcSpot.id),
        onMouseLeave: () => setHover((v: string | null) => (v === npcSpot.id ? null : v)),
        onFocus: () => setHover(npcSpot.id),
        onBlur: () => setHover((v: string | null) => (v === npcSpot.id ? null : v)),
        onClick: () => pickProp(npcSpot),
        onKeyDown: keys(npcSpot),
      }
    : { pointerEvents: "none" as const };

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#FFF0EB] ${className ?? ""}`}
      data-testid="story-stage"
      data-stage="guangdong"
      data-office-sample={bg === "hcmc_trading_office" ? officeSampleAt(eventId) : undefined}
      data-background={bg}
      data-light={scene.light}
      data-expression={expression}
      data-mood={mood}
    >
      <svg ref={svg} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-testid="guangdong-svg">
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="transparent" data-testid="scene-surface" className="cursor-pointer" onClick={pickSurface} />
        <GuangdongRoom id={bg} />
        <GroundShadows scene={bg} props={props} />
        {[...props].sort((a, b) => Number(FURNITURE.has(b.slot)) - Number(FURNITURE.has(a.slot))).map((pr) => {
          const h = all.find((x) => !x.isNpc && x.word === pr.word && Math.abs(x.bounds.x - (pr.r[0] / STAGE_W) * 100) < 0.01);
          if (!h) return null;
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
              <g pointerEvents="visiblePainted" className={ring(h.id) ? "story-sil story-silhouette" : "story-sil"}>
                <GuangdongPropArt scene={bg} prop={pr} eventId={eventId} />
              </g>
            </g>
          );
        })}
        <VividPropLayer scene={bg} lit={ring} onHover={(id, on) => setHover((v) => (on ? id : v === id ? null : v))} onPick={(h) => pickProp(h)} />
        <g className={npcSpot && ring(npcSpot.id) ? "story-sil story-silhouette" : "story-sil"}>
          <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`} {...npcHit}>
            <GuangdongPerson id={npcId} mood={mood} />
          </g>
        </g>
      </svg>
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}
