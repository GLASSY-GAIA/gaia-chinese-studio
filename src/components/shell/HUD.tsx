"use client";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { CompanionWidget } from "../companion/CompanionWidget";
import { PixelIcon } from "../ui/PixelIcon";
import { cx, Meter } from "../ui/primitives";

const box = "flex h-8 shrink-0 items-center whitespace-nowrap gap-1.5 border-[1.5px] border-charcoal px-2 shadow-[2px_2px_0_#DDD0D6]";

/** Top HUD: speaking minutes + streak lead (speaking drives progress), then XP and HSK. */
export function HUD({ className }: { className?: string }) {
  const stats = useProgress((s) => s.stats);
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const minutes = Math.floor(stats.dailySpeakingSeconds / 60);
  const pct = Math.min(100, (minutes / goal) * 100);
  return (
    <div className={cx("flex items-center gap-2 text-xs", className)} aria-label="Tiến độ hôm nay">
      <span className={cx(box, "bg-blush")} title="Phút luyện nói hôm nay / mục tiêu">
        <PixelIcon name="mic" />
        <span className="font-mono text-[12px] font-bold tabular-nums">
          {minutes} / {goal} phút
        </span>
        <Meter value={pct} segments={5} className="hidden h-3 w-16 bg-cream sm:block" color="bg-rose" />
      </span>
      <span className={cx(box, "bg-paper")} title="Chuỗi ngày luyện nói">
        <PixelIcon name="flame" />
        <span className="font-mono text-[12px] font-bold tabular-nums">Chuỗi {stats.currentStreak} ngày</span>
      </span>
      <span className={cx(box, "hidden bg-paper sm:flex")} title="XP hôm nay">
        <PixelIcon name="heart" />
        <span className="font-mono text-[12px] tabular-nums">+{stats.dailyXp} XP</span>
      </span>
      <span className={cx(box, "hidden bg-lavender font-pixel text-[12px] sm:flex")} title="Trình độ HSK hiện tại">
        HSK {stats.currentHsk}
      </span>
      <CompanionWidget />
    </div>
  );
}
