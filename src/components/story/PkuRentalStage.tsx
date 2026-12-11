"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { toPinyin } from "@/data/story/author";
import { PKU_SLOTS, PKU_SURFACES, pkuSceneById, STAGE_H, STAGE_W, type PkuProp } from "@/data/stories/pku/world";
import { playSfx, type StorySfx } from "@/lib/story/soundscapeEngine";
import type { PkuBackgroundId, SceneHotspot, StoryEvent } from "@/types/story";
import { PkuPerson, PkuPropArt, PkuRoom, pkuSurfaceAt } from "./art/PkuRentalArt";
import type { ScenarioStageProps } from "./ScenarioStage";
import { ScenePropTooltip } from "./ScenePropTooltip";

/*
 * The 北京大学租房记 stage: one <svg viewBox="0 0 1200 675"> per scene.
 *
 *   room      walls, floor, sky, willows (pointer-events: none; a click on a bare spot is resolved
 *             by position into 墙 / 地板 / 窗户 / 天空 / 地面 / 柳树 / 桌子 on the backing layer)
 *   props     each prop is a <g class="pku-sil"> hit-tested on its painted shapes only, so the
 *             pointer has to be over the drawing itself. Hover or focus lights up the silhouette
 *             (contour glow, ink lines +0.8px, scale 1.035, livelier colour); there is never a box.
 *   NPC       the speaking character is hoverable the same way and opens their name in the badge
 *
 * The floating badge (Chinese · pinyin · translation) is the shared ScenePropTooltip.
 */

const pct = (r: readonly [number, number, number, number]) => ({ x: (r[0] / STAGE_W) * 100, y: (r[1] / STAGE_H) * 100, w: (r[2] / STAGE_W) * 100, h: (r[3] / STAGE_H) * 100 });

/** A scene's props as hotspots: the event's own (same ids as the curriculum) plus every other prop. */
export function pkuHotspots(bg: PkuBackgroundId, own: SceneHotspot[] = []): SceneHotspot[] {
  const scene = pkuSceneById(bg);
  const slots = PKU_SLOTS[bg];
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

/** The word for a bare spot of the scene. */
export function pkuSurfaceHotspot(bg: PkuBackgroundId, x: number, y: number): SceneHotspot {
  const kind = pkuSurfaceAt(bg, x, y);
  const s = kind === "table" ? TABLE : PKU_SURFACES[kind];
  const b = pct([Math.max(0, x - 30), Math.max(0, y - 20), 60, 40]);
  return { id: `${bg}:surface:${kind}`, word: s.word, pinyin: toPinyin(s.word), glossByLang: { en: s.en, vi: s.vi }, hskLevel: s.hsk, bounds: b };
}

const PAPER = new Set(["contract", "receipt", "form", "map", "notice", "board", "handbook", "notes", "rota", "agreement", "photo", "card", "register", "poster", "book", "guide", "banner", "metro"]);
const MESSAGE = new Set(["phone", "laptop", "screen", "computer"]);
const BEEP = new Set(["calc", "meter", "thermo"]);

function sfxFor(prop: PkuProp | undefined): StorySfx {
  if (!prop) return "clink";
  if (MESSAGE.has(prop.slot)) return "message";
  if (PAPER.has(prop.slot)) return "paper";
  if (BEEP.has(prop.slot)) return "scale_beep";
  return "clink";
}

/** The NPC's figure box on the stage (400 × 640 local units, scaled to the dialogue framing). */
const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = STAGE_H - 640 * NPC_SCALE;

/** Silhouette-only hover. Ink lines are drawn with stroke-width 1.6–7; each gets +0.8px. */
const SIL_CSS = `
.pku-sil { transform-box: fill-box; transform-origin: 50% 60%; transition: transform 160ms ease, filter 160ms ease; }
.pku-sil[data-active="true"] {
  transform: scale(1.035);
  filter: drop-shadow(1.6px 0 0 #FFF7EC) drop-shadow(-1.6px 0 0 #FFF7EC) drop-shadow(0 1.6px 0 #FFF7EC) drop-shadow(0 -1.6px 0 #FFF7EC)
          drop-shadow(0 0 5px rgba(240,122,94,0.95)) saturate(1.3) brightness(1.06);
}
.pku-sil[data-active="true"] [data-ink][stroke-width="1.6"] { stroke-width: 2.4px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="1.8"] { stroke-width: 2.6px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="2"] { stroke-width: 2.8px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="3"] { stroke-width: 3.8px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="4"] { stroke-width: 4.8px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="5"] { stroke-width: 5.8px; }
.pku-sil[data-active="true"] [data-ink][stroke-width="7"] { stroke-width: 7.8px; }
.pku-sil:focus-visible { outline: none; }
@media (prefers-reduced-motion: reduce) { .pku-sil, .pku-sil[data-active="true"] { transition: none; transform: none; } }
`;

export function PkuRentalStage({ event, backgroundId, npcId, expression, intro = false, hotspots, onPick, view, className }: ScenarioStageProps & { event?: StoryEvent }) {
  const bg = backgroundId as PkuBackgroundId;
  const scene = pkuSceneById(bg);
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

  const all = useMemo(() => pkuHotspots(bg, event?.hotspots ?? hotspots), [bg, event, hotspots]);
  const npcSpot = all.find((h) => h.isNpc);
  const activeId = hover ?? pinned;
  const active = all.find((h) => h.id === activeId) ?? (hover ? undefined : surface ?? undefined);

  const pickProp = (h: SceneHotspot, prop?: PkuProp) => {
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
    const h = pkuSurfaceHotspot(bg, pt.x, pt.y);
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const keys = (h: SceneHotspot, prop?: PkuProp) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    pickProp(h, prop);
  };
  const lit = (id: string) => hover === id || pinned === id;
  const hoverProps = (h: SceneHotspot, prop?: PkuProp) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `${h.word} · ${h.pinyin}`,
    "data-word": h.word,
    "data-active": lit(h.id) ? "true" : "false",
    className: "pku-sil cursor-pointer outline-none",
    onMouseEnter: () => setHover(h.id),
    onMouseLeave: () => setHover((v) => (v === h.id ? null : v)),
    onFocus: () => setHover(h.id),
    onBlur: () => setHover((v) => (v === h.id ? null : v)),
    onClick: () => pickProp(h, prop),
    onKeyDown: keys(h, prop),
  });

  return (
    <div
      ref={box}
      className={`relative h-full w-full select-none overflow-hidden bg-[#2F3440] ${className ?? ""}`}
      data-testid="story-stage"
      data-stage="pku"
      data-background={bg}
      data-expression={expression}
    >
      <style>{SIL_CSS}</style>
      <svg ref={svg} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-testid="pku-svg">
        {/* Backing layer: bare spots (wall, floor, sky, willow…) still teach a word on click. */}
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="transparent" data-testid="scene-surface" className="cursor-pointer" onClick={pickSurface} />
        <g pointerEvents="none">
          <PkuRoom id={bg} />
        </g>
        {scene.props.map((pr) => {
          const h = all.find((x) => !x.isNpc && x.word === pr.word && Math.abs(x.bounds.x - (pr.r[0] / STAGE_W) * 100) < 0.01);
          if (!h) return null;
          return (
            <g key={pr.slot} data-prop-id={pr.slot} data-testid="hotspot" {...hoverProps(h, pr)}>
              <PkuPropArt scene={bg} prop={pr} />
            </g>
          );
        })}
        {/* The speaking character: hit-tested on the figure itself, lit as a silhouette. */}
        <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`}>
          {npcSpot ? (
            <g data-prop-id="npc" data-testid="hotspot-npc" {...hoverProps(npcSpot)}>
              <PkuPerson id={npcId} expression={expression} intro={intro} />
            </g>
          ) : (
            <g pointerEvents="none">
              <PkuPerson id={npcId} expression={expression} intro={intro} />
            </g>
          )}
        </g>
        {/* Soft daylight over everything (never interactive). */}
        <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="url(#pku-light)" pointerEvents="none" />
        <defs>
          <linearGradient id="pku-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF4E0" stopOpacity={0.1} />
            <stop offset="1" stopColor="#1C2430" stopOpacity={0.08} />
          </linearGradient>
        </defs>
      </svg>
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}
