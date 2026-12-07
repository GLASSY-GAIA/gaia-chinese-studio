"use client";
import { L } from "@/i18n/messages";
import { statusClasses } from "@/lib/design/tokens";
import type { WordStatus } from "@/lib/providers/assessment/types";
import { STATUS_LABEL_VI } from "@/lib/speech/scoring";
import { cx } from "../ui/primitives";

/** One-line key for the coloured underlines drawn beneath the practised sentence. */
export function StatusLegend({ className }: { className?: string }) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-charcoal/65", className)} aria-label={L("Chú thích màu gạch chân", "Underline colour legend")}>
      {(Object.keys(STATUS_LABEL_VI) as WordStatus[]).map((s, i) => (
        <span key={s} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="text-charcoal/30">·</span>}
          <i className={cx("block h-2.5 w-2.5 border border-charcoal", statusClasses[s].dot)} />
          {STATUS_LABEL_VI[s]}
        </span>
      ))}
    </p>
  );
}
