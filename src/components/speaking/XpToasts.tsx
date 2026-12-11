"use client";
import { useEffect } from "react";
import { useProgress } from "@/lib/state/progress";
import { XP_SOURCE_LABEL_VI } from "@/lib/xp/rules";
import { Sprite } from "../pixel/Sprite";

/** "+13 XP" celebrations under the HUD. XP is only ever added, so toasts are always positive. */
export function XpToasts() {
  const toasts = useProgress((s) => s.toasts);
  const dismiss = useProgress((s) => s.dismiss);
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismiss(toasts[0].id), 3600);
    return () => clearTimeout(t);
  }, [toasts, dismiss]);
  return (
    <div className="pointer-events-none fixed right-4 top-14 z-50 flex flex-col items-end gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="animate-xp-pop flex items-center gap-2 rounded-2xl border border-charcoal/10 bg-white/95 px-3 py-2 shadow-[var(--shadow-pop)]">
          <Sprite name="heart" size={2} />
          <span className="font-pixel text-sm text-rose">+{t.total} XP</span>
          <span className="max-w-56 text-[11px] leading-snug text-charcoal/60">{t.awards.map((a) => XP_SOURCE_LABEL_VI[a.source]).join(" · ")}</span>
        </div>
      ))}
    </div>
  );
}
