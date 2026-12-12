"use client";
import type { KeyboardEvent } from "react";
import { vividBox, vividHotspots, vividPropsFor } from "@/data/story/sceneHotspots";
import type { SceneHotspot } from "@/types/story";
import { VividPropArt } from "./art/VividPropPrimitives";
import { GroundedProp, hudSafeRect } from "./SceneDepthLayout";

/*
 * The vivid background props of a story scene (src/data/story/sceneHotspots.ts), drawn on the
 * 1200 × 675 stage after the scene's own props. Resting props sit on a perspective contact shadow;
 * wall pieces hang without one. Hover / focus / pick bolds only the prop's silhouette (.story-sil →
 * .story-silhouette: ink contour glow, +0.8 stroke, scale 1.035), never a box.
 *
 * `interactive` (the SVG stages): each prop is its own <g role="button"> whose hit area is its drawing
 * box, clipped to the HUD-safe band. Without it (the Haidilao stage, whose hotspots are HTML boxes over
 * the SVG) only the art is drawn, tagged with data-hotspot so a click on the drawing finds its word.
 */

export function VividPropLayer({ scene, lit, interactive = true, onHover, onPick }: { scene: string; lit(id: string): boolean; interactive?: boolean; onHover?(id: string, on: boolean): void; onPick?(h: SceneHotspot): void }) {
  const props = vividPropsFor(scene);
  if (!props.length) return null;
  const spots = vividHotspots(scene);
  return (
    <g data-testid="vivid-props">
      {props.map((p, i) => {
        const h = spots[i];
        const [x, y, w, hh] = vividBox(p);
        const s = p.s ?? 1;
        const art = (
          <g pointerEvents="none" className={lit(h.id) ? "story-sil story-silhouette" : "story-sil"} data-vivid>
            <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
              <VividPropArt art={p.art} tub={p.tub} />
            </g>
          </g>
        );
        const body = p.hang ? art : (
          <GroundedProp x={x} y={y} w={w} h={hh} shadow={{ rx: w * 0.46, ry: Math.max(3, Math.min(w * 0.08, 9)) }}>
            {art}
          </GroundedProp>
        );
        if (!interactive)
          return (
            <g key={p.id} data-prop-id={`vivid-${p.id}`} data-hotspot={h.id} data-word={h.word} data-foley={p.foleyId} data-vivid-plane={p.plane}>
              {body}
            </g>
          );
        const [hx, hy, hw, hh2] = hudSafeRect([x, y, w, hh]);
        const keys = (e: KeyboardEvent) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          e.stopPropagation();
          onPick?.(h);
        };
        return (
          <g
            key={p.id}
            data-prop-id={`vivid-${p.id}`}
            data-testid="hotspot"
            data-word={h.word}
            data-foley={p.foleyId}
            data-vivid-plane={p.plane}
            role="button"
            tabIndex={0}
            aria-label={`${h.word} · ${h.pinyin}`}
            className="cursor-pointer outline-none"
            onMouseEnter={() => onHover?.(h.id, true)}
            onMouseLeave={() => onHover?.(h.id, false)}
            onFocus={() => onHover?.(h.id, true)}
            onBlur={() => onHover?.(h.id, false)}
            onClick={() => onPick?.(h)}
            onKeyDown={keys}
          >
            <rect x={hx} y={hy} width={hw} height={hh2} fill="transparent" pointerEvents="all" />
            {body}
          </g>
        );
      })}
    </g>
  );
}
