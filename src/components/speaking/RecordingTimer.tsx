"use client";
import { L } from "@/i18n/messages";
import { useEffect, useState } from "react";
import { useRecorder } from "@/lib/state/recorder";
import { cx } from "../ui/primitives";

/** "00:05" since the take started (ticks while recording). */
export function RecElapsed({ className }: { className?: string }) {
  const startedAt = useRecorder((s) => s.startedAt);
  const recording = useRecorder((s) => s.recording);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [recording]);
  const sec = recording ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  return (
    <span className={cx("font-mono tabular-nums", className)} aria-label={L(`Đã ghi ${sec} giây`, `Recorded ${sec} seconds`)}>
      {String(Math.floor(sec / 60)).padStart(2, "0")}:{String(sec % 60).padStart(2, "0")}
    </span>
  );
}

/** Bars lit for a peak level: −60 dBFS … −6 dBFS → 0 … 8, so a quiet mic still visibly moves. */
export function meterBars(level: number): number {
  if (!(level > 0)) return 0;
  const db = 20 * Math.log10(level);
  return Math.round(Math.max(0, Math.min(1, (db + 60) / 54)) * 8);
}

/** Live 8-bar pixel voice meter (log scale). */
export function PixelMeter({ className, tone = "cream" }: { className?: string; tone?: "cream" | "rose" }) {
  const level = useRecorder((s) => s.level);
  const lit = meterBars(level);
  return (
    <span className={cx("inline-flex h-3.5 items-end gap-[2px]", className)} aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          className={cx("w-[3px]", i < lit ? (tone === "cream" ? "bg-cream" : "bg-rose") : tone === "cream" ? "bg-cream/30" : "bg-charcoal/15")}
          style={{ height: `${4 + i * 1.4}px` }}
        />
      ))}
    </span>
  );
}
