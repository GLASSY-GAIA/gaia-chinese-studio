"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { MIXUE_GLOSSARY, MIXUE_NPC_RECT, MIXUE_PROPS, mixueSurfaceAt, SCENE_H, SCENE_W, SNOW_KING_ENTRY, type Rect } from "@/data/stories/mixue/catalog";
import { NPC_WORD } from "@/data/story/scenes";
import { playSfx } from "@/lib/story/soundscapeEngine";
import { storyLabel } from "@/lib/story/storyText";
import { auditStageHitboxes } from "@/lib/story/auditStageHitboxes";
import { toPinyin } from "@/data/story/author";
import { surfaceWord } from "@/data/story/surfaces";
import { drawnSurfaceAt } from "./hitProbe";
import type { MixueZoneId, NpcExpression, NpcId, SceneHotspot } from "@/types/story";
import { MixueBackdrop, MixueNpc, MixuePropArt, MXC } from "./art/MixueArt";
import { moodFor } from "./art/NpcCharacter";
import { ScenePropTooltip } from "./ScenePropTooltip";
import { GroundShadows } from "./SceneDepthLayout";

/*
 * 蜜雪冰城 stage: one <svg viewBox="0 0 1200 675"> per environment.
 *
 *   surface rect (transparent, pointer-events all) → the wall / floor / sky word under the pointer
 *   backdrop (pointer-events none)
 *   each prop: <g data-prop-id data-hanzi>
 *                <g data-art pointer-events="none">drawing</g>
 *                <rect data-hit fill="transparent" pointer-events="all"/>   ← getBBox() of the drawing + 4 px
 *   NPC wrapper (pointer-events none) + its own hit rect
 *
 * Hit targets call stopPropagation, so a prop never also triggers the surface word below it. Nothing
 * moves except the NPC's breathing and blinking. The tooltip is HTML, clamped inside the visible stage.
 */

const HIT_PAD = 4;
/** The NPC drawn on the shared 400×640 rig: the same place and size as the other stories' NPCs. */
const NPC_SCALE = 0.8625;
const NPC_X = 796;
const NPC_Y = SCENE_H - 640 * NPC_SCALE;

export interface MixueStageProps {
  backgroundId: MixueZoneId;
  npcId: NpcId;
  expression: NpcExpression;
  intro?: boolean;
  hotspots: SceneHotspot[];
  onPick(h: SceneHotspot): void;
  /** The 雪王 standee was clicked (dictionary card + audio). */
  onSnowKing?(): void;
  view?: Rect;
  hideNpc?: boolean;
}

const slotOf = (h: SceneHotspot) => h.id.split("-").pop()!;

function glossHotspot(id: string, word: string, bounds: SceneHotspot["bounds"]): SceneHotspot {
  const g = MIXUE_GLOSSARY[word];
  return { id, word, pinyin: g?.[3] ?? toPinyin(word), glossByLang: { en: g?.[0] ?? "", vi: g?.[1] ?? "" }, hskLevel: g?.[2] ?? 3, bounds };
}

export function MixueStage({ backgroundId: zone, npcId, expression, intro = false, hotspots, onPick, onSnowKing, view, hideNpc }: MixueStageProps) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [surface, setSurface] = useState<SceneHotspot | null>(null);
  const [hits, setHits] = useState<Record<string, Rect>>({});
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
    const t = setTimeout(() => (setPinned(null), setSurface(null)), 2600);
    return () => clearTimeout(t);
  }, [pinned, surface]);
  // QA hook for the Playwright audit (dictionary open/closed × desktop/tablet/phone).
  useEffect(() => {
    (window as unknown as { __auditStageHitboxes?: () => unknown }).__auditStageHitboxes = () => auditStageHitboxes(document.querySelector("[data-testid='scene-area']") ?? document.body);
  }, []);

  // Tight hit targets: measure each drawing once it is in the DOM (bbox + 4 px).
  useLayoutEffect(() => {
    const root = svg.current;
    if (!root) return;
    const next: Record<string, Rect> = {};
    root.querySelectorAll<SVGGElement>("[data-prop-id] > [data-art]").forEach((g) => {
      const slot = g.parentElement!.getAttribute("data-slot")!;
      try {
        const b = g.getBBox();
        if (b.width > 0 && b.height > 0) next[slot] = { x: b.x - HIT_PAD, y: b.y - HIT_PAD, w: b.width + HIT_PAD * 2, h: b.height + HIT_PAD * 2 };
      } catch {
        /* not rendered (jsdom): keep the authored rectangle */
      }
    });
    setHits(next);
  }, [zone, hotspots]);

  // Scene units → stage pixels (the svg covers the box, cropping like a cover image).
  const s = size.w && size.h ? Math.max(size.w / SCENE_W, size.h / SCENE_H) : 1;
  const ox = (size.w - SCENE_W * s) / 2;
  const oy = (size.h - SCENE_H * s) / 2;
  const toPct = (r: Rect) => (size.w ? { x: ((ox + r.x * s) / size.w) * 100, y: ((oy + r.y * s) / size.h) * 100, w: ((r.w * s) / size.w) * 100, h: ((r.h * s) / size.h) * 100 } : { x: 0, y: 0, w: 0, h: 0 });

  const words = useMemo(() => {
    const m: Record<string, SceneHotspot> = {};
    for (const h of hotspots) if (!h.isNpc) m[slotOf(h)] = h;
    return m;
  }, [hotspots]);
  const npcSpot = hotspots.find((h) => h.isNpc);

  const props = MIXUE_PROPS[zone].map((p) => {
    const hit = hits[p.slot] ?? p.rect;
    const given = words[p.slot];
    const id = `mixue_${p.slot}`;
    const base = given ? { ...given, id } : glossHotspot(id, p.word, toPct(hit));
    const spot: SceneHotspot =
      p.slot === "snow_king"
        ? { ...base, word: SNOW_KING_ENTRY.word, pinyin: SNOW_KING_ENTRY.pinyin, glossByLang: { en: `${SNOW_KING_ENTRY.tooltip.vi} · ${SNOW_KING_ENTRY.tooltip.en}`, vi: `${SNOW_KING_ENTRY.tooltip.vi} · ${SNOW_KING_ENTRY.tooltip.en}` }, bounds: toPct(hit) }
        : { ...base, bounds: toPct(hit) };
    return { p, hit, spot, word: given?.word ?? p.word };
  });
  const npcHot: SceneHotspot | null = hideNpc ? null : npcSpot ? { ...npcSpot, id: "mixue_npc", bounds: toPct(MIXUE_NPC_RECT) } : glossHotspot("mixue_npc", NPC_WORD[npcId].word, toPct(MIXUE_NPC_RECT));
  const all = npcHot ? [...props.map((x) => x.spot), npcHot] : props.map((x) => x.spot);
  const active = all.find((h) => h.id === (hover ?? pinned)) ?? (hover ? undefined : surface ?? undefined);

  const activate = (spot: SceneHotspot, snow: boolean) => {
    setSurface(null);
    setPinned(spot.id);
    playSfx("clink");
    if (snow && onSnowKing) onSnowKing();
    else onPick(spot);
  };
  const handlers = (spot: SceneHotspot, snow = false) => ({
    onPointerEnter: (e: PointerEvent) => (e.stopPropagation(), setHover(spot.id)),
    onPointerLeave: () => setHover((v) => (v === spot.id ? null : v)),
    onClick: (e: MouseEvent) => (e.stopPropagation(), activate(spot, snow)),
    onFocus: () => setHover(spot.id),
    onBlur: () => setHover((v) => (v === spot.id ? null : v)),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      e.stopPropagation();
      activate(spot, snow);
    },
  });

  const surfaceClick = (e: MouseEvent<SVGRectElement>) => {
    const r = box.current!.getBoundingClientRect();
    const x = (e.clientX - r.left - ox) / s;
    const y = (e.clientY - r.top - oy) / s;
    const [word, en, vi, hsk] = surfaceWord(drawnSurfaceAt(box.current, e.clientX, e.clientY)) ?? mixueSurfaceAt(zone, x, y);
    const h: SceneHotspot = { id: `mixue_surface_${word}`, word, pinyin: toPinyin(word), glossByLang: { en, vi }, hskLevel: hsk, bounds: toPct({ x: x - 8, y: y - 8, w: 16, h: 16 }) };
    setPinned(null);
    setSurface(h);
    playSfx("clink");
    onPick(h);
  };
  const mood = moodFor(expression, intro);
  const ringFor = (id: string) => hover === id || pinned === id;

  return (
    <div ref={box} className="relative isolate h-full w-full select-none overflow-hidden" style={{ background: MXC.cream }} data-testid="story-stage" data-background={zone} data-stage="mixue" data-expression={expression} data-mood={mood}>
      <svg ref={svg} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" data-scene-units="1200x675" data-mixue-scene={zone}>
        {/* Everything that isn't a prop (wall, floor, sky, counter…) still teaches a word. */}
        <rect x={0} y={0} width={SCENE_W} height={SCENE_H} fill="transparent" pointerEvents="all" className="cursor-pointer" data-testid="scene-surface" onClick={surfaceClick} />
        <MixueBackdrop id={zone} />
        <GroundShadows scene={zone} props={props.map(({ p }) => ({ slot: p.slot, r: [p.rect.x, p.rect.y, p.rect.w, p.rect.h] as const }))} />
        {props.map(({ p, hit, spot, word }) => (
          <g key={p.slot} data-prop-id={p.slot === "snow_king" ? "mixue_snow_king" : `mixue_${p.slot}`} data-slot={p.slot} data-hanzi={spot.word}>
            <g data-art pointerEvents="none" className={ringFor(spot.id) ? "story-sil story-silhouette" : "story-sil"}>
              <MixuePropArt art={p.art} r={p.rect} word={word} face={p.slot === "snow_king" ? (pinned === spot.id ? "love" : hover === spot.id ? "wink" : "smile") : undefined} />
            </g>
            <rect
              data-hit
              data-testid="hotspot"
              data-word={spot.word}
              role="button"
              tabIndex={0}
              aria-label={`${spot.word} · ${spot.pinyin}`}
              x={hit.x}
              y={hit.y}
              width={hit.w}
              height={hit.h}
              fill="transparent"
              pointerEvents="all"
              className="cursor-pointer outline-none"
              {...handlers(spot, p.slot === "snow_king")}
            />
          </g>
        ))}
        {npcHot && (
          <>
            <g className={ringFor(npcHot.id) ? "story-sil story-silhouette" : "story-sil"} pointerEvents="none">
              <g transform={`translate(${NPC_X} ${NPC_Y}) scale(${NPC_SCALE})`}>
                <MixueNpc id={npcId} mood={mood} />
              </g>
            </g>
            <rect
              data-testid="hotspot-npc"
              data-word={npcHot.word}
              role="button"
              tabIndex={0}
              aria-label={`${npcHot.word} · ${npcHot.pinyin}`}
              x={MIXUE_NPC_RECT.x}
              y={MIXUE_NPC_RECT.y}
              width={MIXUE_NPC_RECT.w}
              height={MIXUE_NPC_RECT.h}
              fill="transparent"
              pointerEvents="all"
              className="cursor-pointer outline-none"
              {...handlers(npcHot)}
            />
          </>
        )}
      </svg>
      {active && size.w > 0 && <ScenePropTooltip key={`${active.id}:${active.bounds.x}:${active.bounds.y}`} hotspot={active} stageW={size.w} stageH={size.h} view={view} />}
    </div>
  );
}

/** The 雪王 dictionary card: headword, character breakdown, cultural note, related words and an example. */
export function SnowKingCard({ onSpeak, onClose }: { onSpeak(text: string): void; onClose?(): void }) {
  const e = SNOW_KING_ENTRY;
  // Below lg the dictionary is a short strip under the scene: the note and the example take turns there.
  const [tab, setTab] = useState<"example" | "note">("example");
  const tabBtn = (t: typeof tab, label: string) => (
    <button type="button" onClick={() => setTab(t)} aria-pressed={tab === t} className={`press h-7 border-[1.5px] px-2 text-[12px] ${tab === t ? "border-charcoal bg-charcoal text-paper" : "border-charcoal/40"}`} data-testid={`snow-king-tab-${t}`}>
      {label}
    </button>
  );
  return (
    <article className="flex flex-col gap-2.5 p-3 text-charcoal lg:gap-3" data-testid="snow-king-card">
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <b lang="zh-Hans" className="font-zh text-[30px] leading-tight">{e.word}</b>
            <span className="text-[16px] text-ruby">{e.pinyin}</span>
          </p>
          <p className="whitespace-normal break-words text-[12.5px] leading-relaxed text-charcoal/65">{storyLabel(e.pos)}</p>
          <p className="whitespace-normal break-words font-vi text-[14px] leading-relaxed">{storyLabel(e.tooltip)}</p>
        </div>
        <button type="button" onClick={() => onSpeak(e.word)} className="press h-9 border-[1.5px] border-charcoal bg-paper px-2.5 text-[13px]" data-testid="snow-king-audio" aria-label="▶ 雪王">
          ▶
        </button>
        {onClose && (
          <button type="button" onClick={onClose} className="press h-9 border-[1.5px] border-charcoal bg-paper px-2.5 text-[13px]" aria-label="×">
            ×
          </button>
        )}
      </header>
      <section className="grid grid-cols-2 gap-2" data-testid="snow-king-breakdown">
        {e.breakdown.map((c) => (
          <div key={c.zh} className="border-[1.5px] border-charcoal/30 p-2">
            <b lang="zh-Hans" className="font-zh text-[22px]">{c.zh}</b> <span className="text-ruby">{c.pinyin}</span>
            <p className="text-[12.5px] leading-snug text-charcoal/75">{storyLabel({ en: c.en, vi: c.vi })}</p>
          </div>
        ))}
      </section>
      <div className="flex gap-1.5 lg:hidden">
        {tabBtn("example", storyLabel({ en: "Example", vi: "Ví dụ" }))}
        {tabBtn("note", storyLabel({ en: "Culture note", vi: "Ghi chú văn hoá" }))}
      </div>
      <p className={`whitespace-normal break-words font-vi text-[13px] leading-relaxed text-charcoal/80 lg:block ${tab === "note" ? "block" : "hidden"}`} data-testid="snow-king-note">{storyLabel(e.note)}</p>
      <section className={`lg:block ${tab === "note" ? "block" : "hidden"}`}>
        <p className="text-[12px] font-bold uppercase tracking-wide text-charcoal/55">{storyLabel({ en: "Related", vi: "Từ liên quan" })}</p>
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {e.related.map((r) => (
            <li key={r.zh}>
              <button type="button" onClick={() => onSpeak(r.zh)} className="press border-[1.5px] border-charcoal/40 px-2 py-0.5 text-[13px]">
                <span lang="zh-Hans" className="font-zh">{r.zh}</span> <span className="text-ruby">{r.pinyin}</span> · {storyLabel({ en: r.en, vi: r.vi })}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className={`border-l-2 border-accent pl-2 lg:block ${tab === "example" ? "block" : "hidden"}`} data-testid="snow-king-example">
        <button type="button" onClick={() => onSpeak(e.example.zh)} className="press text-left" aria-label={`▶ ${e.example.zh}`}>
          <span lang="zh-Hans" className="font-zh text-[16px] leading-relaxed">▶ {e.example.zh}</span>
        </button>
        <p className="whitespace-normal break-words text-[12.5px] leading-relaxed text-ruby">{e.example.pinyin}</p>
        <p className="whitespace-normal break-words font-vi text-[13px] leading-relaxed text-charcoal/75">{storyLabel({ en: e.example.en, vi: e.example.vi })}</p>
      </section>
    </article>
  );
}
