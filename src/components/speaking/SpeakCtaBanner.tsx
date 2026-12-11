"use client";
import Link from "next/link";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { Meter } from "../ui/primitives";

/**
 * "🎙 Bắt đầu luyện nói" banner. Speaking is the main way GAIA grows, so every pane that isn't
 * the reading sheet itself (TEXT landing, SAVE, LIBRARY) leads with it.
 */
export function SpeakCtaBanner({ href, label = "Bắt đầu luyện nói", note }: { href?: string; label?: string; note?: string }) {
  const stats = useProgress((s) => s.stats);
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const minutes = Math.floor(stats.dailySpeakingSeconds / 60);
  const target = href ?? "/text";
  return (
    <section className="flex flex-wrap items-center gap-4 border-[1.5px] border-charcoal bg-blush px-4 py-3 shadow-[3px_3px_0_#37343A]" aria-label="Luyện nói hôm nay">
      <div className="min-w-0 flex-1">
        <p className="font-pixel text-[13px] tracking-wide text-charcoal">SPEAKING_QUEST.EXE</p>
        <p className="mt-0.5 text-sm text-charcoal/80">
          {note ?? "Đọc to từng câu, nhận điểm phát âm + thanh điệu và XP cho khu vườn Gaia."}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <Meter value={(minutes / goal) * 100} segments={10} className="h-3 w-40 bg-cream" color="bg-rose" />
          <span className="font-mono text-[11px] tabular-nums text-charcoal">
            {minutes} / {goal} min · 🔥 {stats.currentStreak}
          </span>
        </div>
      </div>
      <Link
        href={target}
        className="press inline-flex h-11 items-center gap-2 rounded-md border-[1.5px] border-charcoal bg-rose px-5 text-[15px] font-bold text-cream shadow-[3px_3px_0_#37343A] hover:bg-rose-deep"
        role="button"
      >
        🎙 {label}
        <span className="border border-cream/80 px-1 font-mono text-[10px] leading-4">M</span>
      </Link>
    </section>
  );
}
