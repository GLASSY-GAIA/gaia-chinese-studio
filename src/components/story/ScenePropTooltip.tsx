"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { glossFor } from "@/lib/story/storyText";
import type { SceneHotspot } from "@/types/story";

export const TOOLTIP_MARGIN = 12;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Where a prop label goes inside the stage: centred on the prop, clamped to
 * [margin, stageW − tipW − margin] horizontally, above the prop when it fits, otherwise below,
 * and always inside the stage vertically.
 */
export function placeTooltip(stage: { w: number; h: number }, anchor: Rect, tip: { w: number; h: number }, margin = TOOLTIP_MARGIN, gap = 6) {
  const maxLeft = Math.max(margin, stage.w - tip.w - margin);
  const left = Math.min(Math.max(anchor.x + anchor.w / 2 - tip.w / 2, margin), maxLeft);
  const above = anchor.y - gap - tip.h;
  const below = anchor.y + anchor.h + gap;
  let placement: "above" | "below" = above >= margin ? "above" : "below";
  if (placement === "below" && below + tip.h > stage.h - margin && above >= 0) placement = "above";
  const raw = placement === "above" ? above : below;
  const top = Math.min(Math.max(raw, margin), Math.max(margin, stage.h - tip.h - margin));
  return { left, top, placement };
}

/** The Hanzi · Pinyin · meaning label for a scene prop, wrapped and kept inside the stage. */
/** `view` is the part of the stage on screen (the full-screen scene is cropped); the label stays inside it. */
export function ScenePropTooltip({ hotspot, stageW, stageH, view }: { hotspot: SceneHotspot; stageW: number; stageH: number; view?: Rect }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const anchor = { x: (hotspot.bounds.x / 100) * stageW, y: (hotspot.bounds.y / 100) * stageH, w: (hotspot.bounds.w / 100) * stageW, h: (hotspot.bounds.h / 100) * stageH };
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const v = view ?? { x: 0, y: 0, w: stageW, h: stageH };
    const p = placeTooltip({ w: v.w, h: v.h }, { ...anchor, x: anchor.x - v.x, y: anchor.y - v.y }, { w: el.offsetWidth, h: el.offsetHeight });
    setPos({ left: p.left + v.x, top: p.top + v.y });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hotspot.id, hotspot.bounds.x, hotspot.bounds.y, stageW, stageH, view?.x, view?.y, view?.w, view?.h]);
  const gloss = glossFor(hotspot);
  return (
    <div
      ref={ref}
      role="tooltip"
      data-testid="hotspot-tooltip"
      className="pointer-events-none absolute z-30 w-max max-w-[min(280px,78vw)] whitespace-normal break-words border-[1.5px] border-charcoal bg-paper px-2.5 py-1 text-[13px] leading-snug text-charcoal shadow-[1.5px_1.5px_0_var(--color-ink-soft)]"
      style={pos ? { left: pos.left, top: pos.top } : { left: 0, top: 0, visibility: "hidden" }}
    >
      <b lang="zh-Hans" className="font-zh text-[15px]">{hotspot.word}</b>
      <span className="mx-1 text-charcoal/35">·</span>
      <span className="text-ruby">{hotspot.pinyin}</span>
      {gloss && (
        <>
          <span className="mx-1 text-charcoal/35">·</span>
          <span className="font-vi">{gloss}</span>
        </>
      )}
    </div>
  );
}
