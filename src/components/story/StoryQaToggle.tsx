"use client";
import { useEffect } from "react";
import { L } from "@/i18n/messages";
import { IS_ZH } from "@/config/appEdition";
import { useStoryProgress } from "@/lib/story/progressStore";
import { cx } from "../ui/primitives";

/** "Unlock All Levels (QA)": lets testers open any HSK level of the Haidilao story without finishing the previous one. */
export function StoryQaToggle() {
  const hydrate = useStoryProgress((s) => s.hydrate);
  const on = useStoryProgress((s) => s.progress.unlockAll);
  const setUnlockAll = useStoryProgress((s) => s.setUnlockAll);
  useEffect(() => hydrate(), [hydrate]);
  if (!IS_ZH) return null;
  return (
    <div className="flex items-center justify-between gap-2 border-t-[1.5px] border-charcoal/20 px-3 py-2.5">
      <div className="min-w-0">
        <div className="text-[12px] font-bold">{L("Mở khóa mọi cấp độ (QA)", "Unlock All Levels (QA)")}</div>
        <div className="text-[11px] text-charcoal/60">{L("Cốt truyện Haidilao: bỏ qua thứ tự HSK", "Haidilao story: skip the HSK order")}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        data-testid="story-unlock-all"
        onClick={() => setUnlockAll(!on)}
        className={cx(
          "press h-7 shrink-0 rounded-md border-[1.5px] border-charcoal px-2.5 text-[11px] font-bold shadow-[1.5px_1.5px_0_var(--color-ink-soft)]",
          on ? "bg-accent text-on-accent" : "bg-paper hover:bg-blush-soft",
        )}
      >
        {on ? L("BẬT", "ON") : L("TẮT", "OFF")}
      </button>
    </div>
  );
}
