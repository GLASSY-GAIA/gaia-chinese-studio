"use client";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { Sprite } from "../pixel/Sprite";
import { cx } from "../ui/primitives";

/** Compact global HUD: HSK level · Daily XP · Speaking minutes · Streak. */
export function HUD({ className }: { className?: string }) {
  const stats = useProgress((s) => s.stats);
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const minutes = Math.floor(stats.dailySpeakingSeconds / 60);
  const pct = Math.min(100, (minutes / goal) * 100);
  return (
    <div className={cx("flex items-center gap-2 text-xs", className)} aria-label="Tiến độ hôm nay">
      <span className="rounded-full bg-lavender px-2.5 py-1 font-pixel text-[12px] leading-none text-charcoal/80" title="Trình độ HSK hiện tại">
        HSK {stats.currentHsk}
      </span>
      <span className="flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 shadow-sm" title="XP hôm nay">
        <Sprite name="heart" size={2} />
        <span className="font-pixel text-[12px] leading-none">{stats.dailyXp} XP</span>
      </span>
      <span className="flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 shadow-sm" title="Phút luyện nói hôm nay">
        🎙
        <span className="tabular-nums">
          {minutes} / {goal} min
        </span>
        <span className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-cream-deep sm:block">
          <span className="block h-full rounded-full bg-sage-deep" style={{ width: `${pct}%` }} />
        </span>
      </span>
      <span className="flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 shadow-sm" title="Chuỗi ngày">
        <Sprite name="flame" size={2} />
        <span className="font-pixel text-[12px] leading-none">{stats.currentStreak}</span>
      </span>
    </div>
  );
}
