import { memo } from "react";
import { catalogEntry, type GardenCatalogId, type GardenStage } from "@/lib/garden/catalog";
import { GARDEN_PALETTE, type Grid, gardenSprite } from "@/lib/garden/sprites";

/** Crisp SVG pixel art. Horizontal runs of one colour become one <rect> to keep the DOM small. */
export const PixelArt = memo(function PixelArt({
  grid,
  scale = 4,
  palette = GARDEN_PALETTE,
  title,
  className,
}: {
  grid: Grid;
  scale?: number;
  palette?: Record<string, string>;
  title?: string;
  className?: string;
}) {
  const h = grid.length;
  const w = Math.max(...grid.map((r) => r.length));
  const rects: Array<[number, number, number, string]> = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (palette[ch]) rects.push([x, y, end - x, palette[ch]]);
      x = end;
    }
  });
  return (
    <svg
      className={`pixelated ${className ?? ""}`}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects.map(([x, y, len, fill]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={len} height={1} fill={fill} />
      ))}
    </svg>
  );
});

/**
 * A garden species on its 64×64 grid. `scale` keeps its historic meaning (pixels per cell of the
 * old ~32-cell art), so the 64-cell grid renders at scale / 2.
 */
export function GardenSprite({
  catalogId,
  stage,
  scale = 4,
  title,
  className,
  still,
}: {
  catalogId: GardenCatalogId;
  stage: GardenStage;
  scale?: number;
  title?: string;
  className?: string;
  /** No egg wobble (stage-up "before → after" pairs). */
  still?: boolean;
}) {
  // Animals start as an egg (Trứng), which wobbles gently on its base.
  const isEgg = stage <= 1 && catalogEntry(catalogId)?.type === "animal";
  const cls = isEgg && !still ? `origin-[50%_86%] motion-safe:animate-egg-wobble ${className ?? ""}` : className;
  return <PixelArt grid={gardenSprite(catalogId, stage)} scale={scale / 2} title={title} className={cls} />;
}
