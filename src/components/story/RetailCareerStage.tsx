"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { toPinyin } from "@/data/story/author";
import { surfaceWord } from "@/data/story/surfaces";
import { drawnSurfaceAt } from "./hitProbe";
import { RETAIL_SLOTS, RETAIL_SURFACES, sceneById, STAGE_H, STAGE_W, type RetailProp } from "@/data/stories/retail/world";
import { playSfx, type StorySfx } from "@/lib/story/soundscapeEngine";
import type { RetailBackgroundId, SceneHotspot, StoryEvent } from "@/types/story";
import { moodFor } from "./art/NpcCharacter";
import { RetailPerson, RetailPropArt, RetailRoom, surfaceKindAt, type SurfaceKind } from "./art/RetailCareerArt";
import type { ScenarioStageProps } from "./ScenarioStage";
import { ScenePropTooltip } from "./ScenePropTooltip";
import { GroundShadows } from "./SceneDepthLayout";

/*
 * The 零售求职冒险 stage: one <svg viewBox="0 0 1200 675"> per scene.
 *
 *   room      walls, floor, ceiling, windows (pointer-events: none; a click there is resolved by
 *             position into 墙 / 地板 / 天花板 / 窗户 / 屏幕 / 桌子 on the backing layer)
 *   props     every prop is a self-contained <g data-prop-id> whose hit area is exactly its drawing
 *             rectangle: hover / focus rings it, a click opens the dictionary
 *   NPC       the speaking interviewer (wrapper pointer-events: none) with its own hit rectangle;
 *             in a chat or video-call scene they appear inside the call window
 *
 * Every spot teaches a word, nothing floats, and labels stay inside the visible part of the stage.
 */

const pct = (r: readonly [number, number, number, number]) => ({ x: (r[0] / STAGE_W) * 100, y: (r[1] / STAGE_H) * 100, w: (r[2] / STAGE_W) * 100, h: (r[3] / STAGE_H) * 100 });

/** A scene's props as hotspots: the event's own (same ids as the curriculum) plus every other prop. */
export function retailHotspots(bg: RetailBackgroundId, own: SceneHotspot[] = []): SceneHotspot[] {
  const scene = sceneById(bg);
  const slots = RETAIL_SLOTS[bg];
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

const TABLE = { word: "桌子", en: "table, desk", vi: "cái bàn", hsk: 1 as const };

/** The word for a bare spot of the room. */
export function retailSurfaceHotspot(bg: RetailBackgroundId, x: number, y: number): SceneHotspot {
  const kind: SurfaceKind = surfaceKindAt(bg, x, y);
  const s = kind === "table" ? TABLE : RETAIL_SURFACES[kind];
  const b = pct([Math.max(0, x - 30), Math.max(0, y - 20), 60, 40]);
  return { id: `${bg}:surface:${kind}`, word: s.word, pinyin: toPinyin(s.word), glossByLang: { en: s.en, vi: s.vi }, hskLevel: s.hsk, bounds: b };
}

const PAPER = new Set(["resume", "offer", "contract", "pay", "packet", "handbook", "brochure", "folder", "score", "notebook", "checklist", "rota", "layout", "planogram", "policy", "receipt"]);
const MESSAGE = new Set(["bubble", "invite", "input", "phone", "apply"]);
const BEEP = new Set(["scanner", "pos", "qr", "price_tag"]);

function sfxFor(bg: RetailBackgroundId, prop: RetailProp | undefined): StorySfx {
  if (!prop) return "clink";
  if (BEEP.has(prop.slot)) return "scan";
  if (MESSAGE.has(prop.slot)) return "message";
  if (PAPER.has(prop.slot)) return "paper";
  if (bg === "rj_presentation" && (prop.slot === "screen" || prop.slot === "chart" || prop.slot === "pointer")) return "slide";
  return "clink";
}

/** The NPC's figure box on the stage (400 × 640 local units, scaled to the dialogue framing). */
const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = STAGE_H - 640 * NPC_SCALE;

export function RetailCareerStage({ event, backgroundId, npcId, expression, intro = false, hotspots, onPick, view, className }: ScenarioStageProps & { event?: StoryEvent }) {
  const bg = backgroundId as RetailBackgroundId;
  const scene = sceneById(bg);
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

  const all = useMemo(() => retailHotspots(bg, event?.hotspots ?? hotspots), [bg, event, hotspots]);
  const npcSpot = all.find((h) => h.isNpc);
  const mood = moodFor(expression, intro);
  const activeId = hover ?? pinned;
  const active = all.find((h) => h.id === activeId) ?? (hover ? undefined : surface ?? undefined);

  const pickProp = (h: SceneHotspot, prop?: RetailProp) => {
    setSurface(null);
    setPinned(h.id);
    playSfx(sfxFor(bg, prop));
    onPick(h);
  };
  const pickSurface = (e: MouseEvent<SVGRectElement>) => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const drawn = surfaceWord(drawnSurfaceAt(el.parentElement, e.clientX, e.clientY));
    const base = retailSurfaceHotspot(bg, pt.x, pt.y);
    const h: SceneHotspot = drawn ? { ...base, id: `${bg}:surface:drawn:${drawn[0]}`, word: drawn[0], pinyin: toPinyin(drawn[0]), glossByLang: { en: drawn[1], vi: drawn[2] }, hskLevel: drawn[3] } : base;
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const keys = (h: SceneHotspot, prop?: RetailProp) => (e: KeyboardEvent) => {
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
      className={`relative h-full w-full select-none overflow-hidden bg-[#2F3440] ${className ?? ""}`}
      data-testid="story-stage"
      data-stage="retail"
      data-background={bg}
      data-env={scene.env}
      data-expression={expression}
      data-mood={mood}
    >
      <svg ref={svg} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-testid="retail-svg">
        <defs>
          <clipPath id={`rj-call-${bg}`}>
            <rect x={780} y={50} width={380} height={392} rx={12} />
          </clipPath>
        </defs>
        {/* Backing layer: bare room spots (wall, floor, window…) still teach a word on click. */}
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="transparent" data-testid="scene-surface" className="cursor-pointer" onClick={pickSurface} />
        <RetailRoom id={bg} />
        <GroundShadows scene={bg} props={scene.props} />
        {scene.props.map((pr) => {
          const h = all.find((x) => !x.isNpc && x.word === pr.word && Math.abs(x.bounds.x - (pr.r[0] / STAGE_W) * 100) < 0.01);
          if (!h) return null;
          const [x, y, w, hh] = pr.r;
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
                <RetailPropArt scene={bg} prop={pr} />
              </g>
            </g>
          );
        })}
        {/* The speaking NPC: in the room, or inside the call window for chats and video calls. */}
        <g pointerEvents="none" clipPath={scene.remote ? `url(#rj-call-${bg})` : undefined}>
          <g className={npcSpot && ring(npcSpot.id) ? "story-sil story-silhouette" : "story-sil"}>
          <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`}>
            <RetailPerson id={npcId} mood={mood} />
          </g>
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
        {/* Soft window light over everything (never interactive). */}
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="url(#rj-light)" pointerEvents="none" />
        <defs>
          <linearGradient id="rj-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.08} />
            <stop offset="1" stopColor="#1C2430" stopOpacity={0.1} />
          </linearGradient>
        </defs>
      </svg>
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}
