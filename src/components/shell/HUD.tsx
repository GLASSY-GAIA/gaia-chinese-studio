"use client";
import { L } from "@/i18n/messages";
import { useState } from "react";
import { sentencesPractisedToday } from "@/lib/xp/today";
import { useProgress } from "@/lib/state/progress";
import { useSettings } from "@/lib/state/settings";
import { CompanionWidget } from "../companion/CompanionWidget";
import { RankChip } from "../gamify/Gamify";
import { PixelIcon } from "../ui/PixelIcon";
import { GoalPicker } from "../speaking/GoalPicker";
import { cx, Meter, RetroPopup } from "../ui/primitives";

const box = "flex h-8 shrink-0 items-center whitespace-nowrap gap-1 border-[1.5px] border-charcoal px-1.5 shadow-[2px_2px_0_var(--accent-shadow)]";

/** Top HUD: speaking minutes + streak lead (speaking drives progress), then XP and HSK. */
export function HUD({ className }: { className?: string }) {
  const stats = useProgress((s) => s.stats);
  const [goalOpen, setGoalOpen] = useState(false);
  const [sentencesToday, setSentencesToday] = useState(0);
  const openGoal = (v: boolean) => {
    setGoalOpen(v);
    if (v) void sentencesPractisedToday().then(setSentencesToday);
  };
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const minutes = Math.floor(stats.dailySpeakingSeconds / 60);
  const pct = Math.min(100, (minutes / goal) * 100);
  const goalButton = (p: { "aria-expanded": boolean; "aria-haspopup": "dialog"; onClick: () => void }) => (
          <button type="button" {...p} className={cx(box, "press rounded-md bg-blush hover:bg-blush-soft")} title={L("Phút luyện nói hôm nay / mục tiêu · bấm để đổi mục tiêu", "Speaking minutes today / goal · click to change the goal")}>
            <PixelIcon name="mic" />
            <span className="font-mono text-[12px] font-bold tabular-nums">
              {minutes}/{goal}{L("p", "m")}
            </span>
            <Meter value={pct} segments={5} className="hidden h-3 w-12 bg-cream @min-[880px]:block" color="bg-rose" />
          </button>
  );
  return (
    <div className={cx("flex shrink-0 items-center gap-1.5 text-xs", className)} aria-label={L("Tiến độ hôm nay", "Today's progress")}>
      <RetroPopup
        open={goalOpen}
        onOpenChange={openGoal}
        title={L("Mục tiêu hôm nay", "Today's goal")}
        tone="blush"
        width={300}
        trigger={goalButton}
      >
        <div className="space-y-2 p-3">
          <p className="text-[11.5px] text-charcoal/70">
            {L("Hôm nay", "Today")}: <b>{minutes}</b> / {goal} {L("phút", "min")} · <b>{sentencesToday}</b> {L("câu", "sentences")}
          </p>
          <GoalPicker />
        </div>
      </RetroPopup>
      <span className={cx(box, "bg-paper")} title={L(`Chuỗi ${stats.currentStreak} ngày luyện nói liên tiếp`, `${stats.currentStreak}-day speaking streak`)}>
        <PixelIcon name="flame" />
        <span className="font-mono text-[12px] font-bold tabular-nums">{L("Chuỗi", "Streak")} {stats.currentStreak}</span>
      </span>
      {/* Re-keyed on each XP gain so the box pulses once. */}
      <span key={stats.dailyXp} className={cx(box, "hidden bg-paper sm:flex", stats.dailyXp > 0 && "animate-xp-pop")} title={L("XP hôm nay", "XP today")}>
        <PixelIcon name="heart" />
        <span className="font-mono text-[12px] tabular-nums">+{stats.dailyXp} XP</span>
      </span>
      <RankChip className="hidden md:flex" />
      <CompanionWidget />
    </div>
  );
}
