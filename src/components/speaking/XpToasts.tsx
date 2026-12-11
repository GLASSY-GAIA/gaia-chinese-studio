"use client";
import { useEffect, useRef } from "react";
import { playChime } from "@/lib/audio/chimes";
import { catalogEntry, stageBand } from "@/lib/garden/catalog";
import { useActiveProject } from "@/lib/state/garden";
import { useProgress } from "@/lib/state/progress";
import { GardenSprite } from "../garden/PixelArt";
import { XP_SOURCE_LABEL_VI } from "@/lib/xp/rules";
import { Sprite } from "../pixel/Sprite";

/** "+13 XP" celebrations under the HUD. XP is only ever added, so toasts are always positive. */
export function XpToasts() {
  const toasts = useProgress((s) => s.toasts);
  const dismiss = useProgress((s) => s.dismiss);
  const active = useActiveProject();
  const lastChimed = useRef(0);
  useEffect(() => {
    const newest = toasts[toasts.length - 1];
    if (newest && newest.id !== lastChimed.current) {
      lastChimed.current = newest.id;
      playChime("xp");
    }
  }, [toasts]);
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismiss(toasts[0].id), 3600);
    return () => clearTimeout(t);
  }, [toasts, dismiss]);
  return (
    <div className="pointer-events-none fixed right-4 top-14 z-50 flex flex-col items-end gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="animate-xp-pop flex items-center gap-2 border-[1.5px] border-charcoal bg-paper px-3 py-2 shadow-[3px_3px_0_#37343A]">
          <Sprite name="heart" size={2} />
          <span className="stamp bg-lavender text-[12px]">[+{t.total} XP]</span>
          <span className="max-w-56 text-[11px] leading-snug text-charcoal/60">
            {t.awards.map((a) => XP_SOURCE_LABEL_VI[a.source]).join(" · ")}
            {active && (
              <span className="mt-0.5 flex items-center gap-1 text-charcoal/75">
                <GardenSprite catalogId={active.catalogId} stage={active.stage} scale={1} />
                {active.nickname || catalogEntry(active.catalogId)?.nameVi} {active.liveXp}/{stageBand(active.liveXp).to} XP
              </span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
