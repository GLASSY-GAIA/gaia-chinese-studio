"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { glossFor } from "@/lib/story/storyText";
import type { SceneHotspot } from "@/types/story";
import { hudSafeBounds } from "./SceneDepthLayout";

export const TOOLTIP_MARGIN = 12;

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * The top band of the visible stage the player's HUD sits on (back / title pill on the left; 拼, 译,
 * map and ♪ on the right; StoryPlayer reserves 52 px for it). No label may be drawn there.
 */
export const HUD_SAFE_TOP = 60;

/**
 * Where a prop label goes inside the stage: centred on the prop, clamped to
 * [margin, stageW − tipW − margin] horizontally, above the prop when it fits below the HUD band
 * (`safeTop`), otherwise flipped down: inside the top of a tall thing (the NPC, a doorway; 14 px
 * under its top edge) or just under a short one (a sign by the eaves). It always stays inside the
 * stage, below the HUD band.
 */
export function placeTooltip(stage: { w: number; h: number }, anchor: Rect, tip: { w: number; h: number }, margin = TOOLTIP_MARGIN, gap = 6, safeTop = margin) {
  const top0 = Math.max(margin, safeTop);
  const maxLeft = Math.max(margin, stage.w - tip.w - margin);
  const left = Math.min(Math.max(anchor.x + anchor.w / 2 - tip.w / 2, margin), maxLeft);
  const above = anchor.y - gap - tip.h;
  const tall = anchor.h >= tip.h * 3;
  const below = tall ? Math.max(anchor.y, top0) + 14 : anchor.y + anchor.h + gap;
  let placement: "above" | "below" = above >= top0 ? "above" : "below";
  if (placement === "below" && below + tip.h > stage.h - margin && above >= 0) placement = "above";
  const raw = placement === "above" ? above : below;
  const top = Math.min(Math.max(raw, top0), Math.max(top0, stage.h - tip.h - margin));
  return { left, top, placement };
}

/** The same placement under the name the scene-layout spec uses. */
export const placeSafeHotspotTooltip = (stage: { w: number; h: number }, anchor: Rect, tip: { w: number; h: number }) => placeTooltip(stage, anchor, tip, TOOLTIP_MARGIN, 6, HUD_SAFE_TOP);

/**
 * The Hanzi · Pinyin · meaning label for a scene prop, wrapped and kept inside the stage and below
 * the HUD band. `view` is the part of the stage on screen (the full-screen scene is cropped); the label stays inside it.
 */
export function ScenePropTooltip({ hotspot, stageW, stageH, view }: { hotspot: SceneHotspot; stageW: number; stageH: number; view?: Rect }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const hb = hudSafeBounds(hotspot.bounds);
  const anchor = { x: (hb.x / 100) * stageW, y: (hb.y / 100) * stageH, w: (hb.w / 100) * stageW, h: (hb.h / 100) * stageH };
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const v = view ?? { x: 0, y: 0, w: stageW, h: stageH };
    const p = placeSafeHotspotTooltip({ w: v.w, h: v.h }, { ...anchor, x: anchor.x - v.x, y: anchor.y - v.y }, { w: el.offsetWidth, h: el.offsetHeight });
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

/** Alias under the scene-layout spec's name. */
export const SafeHotspotTooltip = ScenePropTooltip;
