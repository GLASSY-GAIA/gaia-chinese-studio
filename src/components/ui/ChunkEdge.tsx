"use client";
import { PixelIcon } from "./PixelIcon";

/** "+" / "−" pair on one edge of the subtitle strip: grow or trim the merged chunk on that side. */
export function EdgeControls({ side, onAdd, addDisabled, onRemove, removeDisabled }: { side: "left" | "right"; onAdd: () => void; addDisabled: boolean; onRemove: () => void; removeDisabled: boolean }) {
  const left = side === "left";
  const addLabel = left ? "Thêm 1 câu trước" : "Thêm 1 câu sau";
  const removeLabel = left ? "Bớt 1 câu đầu" : "Bớt 1 câu cuối";
  return (
    <div className="flex shrink-0 flex-col items-center justify-center gap-1" role="group" aria-label={left ? "Đầu đoạn" : "Cuối đoạn"}>
      <button type="button" className={edgeBtn} onClick={onAdd} disabled={addDisabled} title={addLabel} aria-label={addLabel}>
        <PixelIcon name="plus" />
      </button>
      <button type="button" className={edgeBtn} onClick={onRemove} disabled={removeDisabled} title={removeLabel} aria-label={removeLabel}>
        <PixelIcon name="minus" />
      </button>
    </div>
  );
}

const edgeBtn =
  "press flex h-6 w-7 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_#37343A] hover:bg-lavender active:translate-x-px active:translate-y-px active:shadow-none disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none disabled:hover:bg-paper";

