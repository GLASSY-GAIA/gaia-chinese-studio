"use client";
import { EDITION } from "@/config/appEdition";
import { L } from "@/i18n/messages";
import type { MouseEvent } from "react";
import { PixelIcon } from "./PixelIcon";
import { cx } from "./primitives";

/** The one save heart: the 8-bit pixel heart of TRÌNH PHÁT and the ĐÃ LƯU nav item, filled or hollow. */
export function PixelHeartIcon({ filled = true, size = 16, className }: { filled?: boolean; size?: 16 | 18 | 20 | 24; className?: string }) {
  return <PixelIcon name={filled ? "heart" : "heart-empty"} size={size} className={className} />;
}

/** 13px pixel heart outline drawn in currentColor; filled rose when saved. */
const ROW_HEART = [
  "..oooo....oooo..",
  ".offffo..offffo.",
  "offffffoofffffo",
  "offfffffffffffo",
  "offfffffffffffo",
  ".offfffffffffo.",
  "..offfffffffo..",
  "...offfffffo...",
  "....offfffo....",
  ".....offfo.....",
  "......ofo......",
  ".......o.......",
];

function RowHeartIcon({ filled }: { filled: boolean }) {
  const rects: Array<[number, number, number, "o" | "f"]> = [];
  ROW_HEART.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (ch === "o" || (ch === "f" && filled)) rects.push([x, y, end - x, ch]);
      x = end;
    }
  });
  return (
    <svg width={13} height={13} viewBox="0 -2 16 16" shapeRendering="crispEdges" aria-hidden className="block">
      {rects.map(([x, y, w, ch]) => (
        <rect key={`${x}-${y}-${ch}`} x={x} y={y} width={w} height={1} fill={ch === "o" ? "currentColor" : EDITION.palette.mid} />
      ))}
    </svg>
  );
}

/**
 * Compact save button for a sentence row (ĐỌC, VIDEO transcript): a 22×22 borderless ghost button
 * with a 13px pixel heart. Unsaved it is a faint taupe outline (calmer still on inactive rows),
 * rose on hover; saved it is a small filled rose heart. TRÌNH PHÁT keeps the big ♥ (and S).
 */
export function SaveHeartButton({ saved, onToggle, rowActive = false, className }: { saved: boolean; onToggle: () => void; rowActive?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={(e: MouseEvent) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={saved}
      aria-label={saved ? L("Bỏ lưu câu", "Unsave sentence") : L("Lưu câu", "Save sentence")}
      title={saved ? L("Đã lưu · bấm để bỏ lưu (S)", "Saved · click to unsave (S)") : L("Lưu câu (S)", "Save sentence (S)")}
      className={cx(
        "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md border-0 bg-transparent p-1 shadow-none transition-[opacity,color] duration-150",
        saved
          ? "text-rose opacity-100"
          : cx(
              "text-[#B5AEB9] hover:!text-rose hover:!opacity-100 focus-visible:opacity-100",
              rowActive ? "opacity-85" : "opacity-45 group-hover/sentence:opacity-85 group-hover/row:opacity-85",
            ),
        className,
      )}
    >
      <RowHeartIcon filled={saved} />
    </button>
  );
}

/** The "Đã lưu" pill used on ĐÃ LƯU cards and the sentence action row. */
export const savedPillClass = "border-2 border-charcoal bg-[#FADCE4] text-rose-deep";
