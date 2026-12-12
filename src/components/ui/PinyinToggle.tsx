"use client";
import { L } from "@/i18n/messages";
import { usePinyinToggle } from "@/lib/state/settings";
import { cx } from "./primitives";

/** The one Pinyin on/off button, bound to the global setting (same state on every screen). */
export function PinyinToggle({ className }: { className?: string }) {
  const [on, setOn] = usePinyinToggle();
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setOn(!on)}
      title={on ? L("Ẩn pinyin trên mọi câu", "Hide pinyin on all sentences") : L("Hiện pinyin trên mọi câu", "Show pinyin on all sentences")}
      className={cx(
        "press inline-flex h-8 items-center rounded-md border-[1.5px] border-charcoal px-2.5 text-xs font-semibold text-charcoal shadow-[1.5px_1.5px_0_var(--ink-shadow)]",
        on ? "bg-lavender" : "bg-paper hover:bg-blush-soft",
        className,
      )}
    >
      Pinyin
    </button>
  );
}
