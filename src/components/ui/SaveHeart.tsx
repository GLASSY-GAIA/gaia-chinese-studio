"use client";
import type { MouseEvent } from "react";
import { PixelIcon } from "./PixelIcon";
import { cx } from "./primitives";

/** The one save heart: the 8-bit pixel heart of TRÌNH PHÁT and the ĐÃ LƯU nav item, filled or hollow. */
export function PixelHeartIcon({ filled = true, size = 16, className }: { filled?: boolean; size?: 16 | 18 | 20 | 24; className?: string }) {
  return <PixelIcon name={filled ? "heart" : "heart-empty"} size={size} className={className} />;
}

/**
 * 34×34 save button for a sentence row (ĐỌC, VIDEO transcript). Saved rows always show the filled
 * heart on pink, so they stand out while scrolling; unsaved rows show a hollow heart, faint until
 * the row is hovered or active.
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
      aria-label={saved ? "Bỏ lưu câu" : "Lưu câu"}
      title={saved ? "Đã lưu · bấm để bỏ lưu (S)" : "Lưu câu (S)"}
      className={cx(
        "press flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[4px] border-2 border-charcoal shadow-[2px_2px_0_#37343A] transition-opacity",
        saved ? "bg-[#FADCE4]" : "bg-[#FFFDFB] hover:bg-blush-soft",
        !saved && !rowActive && "opacity-65 group-hover/sentence:opacity-100 group-hover/row:opacity-100 focus-visible:opacity-100",
        className,
      )}
    >
      <PixelHeartIcon filled={saved} size={18} />
    </button>
  );
}

/** The "Đã lưu" pill used on ĐÃ LƯU cards and the sentence action row. */
export const savedPillClass = "border-2 border-charcoal bg-[#FADCE4] text-rose-deep";
