"use client";
import { L } from "@/i18n/messages";
import { useSettings } from "@/lib/state/settings";
import { cx, Slider } from "../ui/primitives";

const QUICK = [2, 5, 10, 15, 20];
const step = "press flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-charcoal bg-paper font-mono text-sm font-bold hover:bg-lavender disabled:opacity-35";

/** L("Mục tiêu luyện nói mỗi ngày", "Daily speaking goal"): quick picks 2/5/10/15/20 phút, a stepper and a 1–60 slider. */
export function GoalPicker() {
  const goal = useSettings((s) => s.settings.dailySpeakingGoalMin);
  const update = useSettings((s) => s.update);
  const set = (v: number) => update({ dailySpeakingGoalMin: Math.min(60, Math.max(1, Math.round(v))) });
  return (
    <div className="space-y-2" role="group" aria-label={L("Mục tiêu luyện nói mỗi ngày", "Daily speaking goal")}>
      <p className="text-[11.5px] font-semibold text-charcoal">{L("Mục tiêu luyện nói mỗi ngày", "Daily speaking goal")}</p>
      <div className="flex flex-wrap items-center gap-1">
        {QUICK.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={goal === m}
            onClick={() => set(m)}
            className={cx("press h-7 rounded-md border-[1.5px] border-charcoal px-2 font-mono text-[11.5px] font-bold", goal === m ? "bg-accent text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)]" : "bg-paper hover:bg-blush-soft")}
          >
            {m}p
          </button>
        ))}
        <span className="ml-auto flex items-center gap-1">
          <button type="button" className={step} onClick={() => set(goal - 1)} disabled={goal <= 1} aria-label={L("Bớt 1 phút", "1 minute less")}>
            −
          </button>
          <span className="min-w-[52px] text-center font-mono text-xs font-bold tabular-nums">{goal} {L("phút", "min")}</span>
          <button type="button" className={step} onClick={() => set(goal + 1)} disabled={goal >= 60} aria-label={L("Thêm 1 phút", "1 minute more")}>
            +
          </button>
        </span>
      </div>
      <Slider label={L("Tùy chỉnh", "Custom")} min={1} max={60} step={1} value={goal} onChange={set} format={(v) => L(`${v} phút`, `${v} min`)} />
    </div>
  );
}
