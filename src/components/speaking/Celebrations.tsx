"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { type JingleKind, SoundEffectsEngine } from "@/lib/audio/chiptune";
import { celebrateOnce } from "@/lib/celebrations";
import { useProgress } from "@/lib/state/progress";
import { dayKey, STREAK_MILESTONES } from "@/lib/xp/rules";
import { PixelIcon } from "../ui/PixelIcon";

/*
 * Milestone celebrations, driven by the XP ledger's awards:
 *   daily goal        → banner + "+20 XP"            (daily_goal jingle)
 *   streak 1/3/5/7/14/30 → flame card + bonus XP     (streak_achieved jingle)
 *   score ≥ 90        → "Phát âm xuất sắc! 94/100 · +8 XP"
 * Every other award plays the short xp_gain blip. Daily-goal and streak cards fire once each
 * (celebratedMilestones in localStorage).
 */

type Card =
  | { id: string; kind: "daily"; xp: number }
  | { id: string; kind: "streak"; days: number; xp: number }
  | { id: string; kind: "excellent"; score: number; xp: number };

const LIFETIME_MS = { daily: 6000, streak: 6000, excellent: 3800 } as const;

export function Celebrations() {
  const [cards, setCards] = useState<Card[]>([]);

  // Subscribe to the ledger's toasts directly (state updates happen in the store callback).
  useEffect(
    () =>
      useProgress.subscribe((st, prev) => {
        const t = st.toasts[st.toasts.length - 1];
        if (!t || st.toasts === prev.toasts || prev.toasts.some((p) => p.id === t.id)) return;
        const streak = st.stats.currentStreak;
        const today = dayKey();
        const xpOf = (...src: string[]) => t.awards.filter((a) => src.includes(a.source)).reduce((s, a) => s + a.xp, 0);
        const next: Card[] = [];
        let jingle: JingleKind = "xp_gain";
        if (t.awards.some((a) => a.source === "daily_goal") && celebrateOnce(`daily:${today}`)) {
          next.push({ id: `daily-${t.id}`, kind: "daily", xp: xpOf("daily_goal") });
          jingle = "daily_goal";
        }
        const streakXp = xpOf("streak_7", "streak_milestone");
        if ((STREAK_MILESTONES as readonly number[]).includes(streak) && streakXp > 0 && celebrateOnce(`streak:${streak}:${today}`)) {
          next.push({ id: `streak-${t.id}`, kind: "streak", days: streak, xp: streakXp });
          if (jingle === "xp_gain") jingle = "streak_achieved";
        }
        const excellent = t.awards.find((a) => a.source === "score_90_100");
        if (excellent && t.score !== undefined && t.score >= 90) next.push({ id: `ex-${t.id}`, kind: "excellent", score: Math.round(t.score), xp: excellent.xp });
        SoundEffectsEngine.play(jingle);
        if (next.length) setCards((c) => [...c, ...next].slice(-4));
      }),
    [],
  );

  useEffect(() => {
    if (!cards.length) return;
    const first = cards[0];
    const timer = setTimeout(() => setCards((c) => c.filter((x) => x.id !== first.id)), LIFETIME_MS[first.kind]);
    return () => clearTimeout(timer);
  }, [cards]);

  const close = (id: string) => setCards((c) => c.filter((x) => x.id !== id));

  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-[55] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {cards.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            role="status"
            className={
              c.kind === "daily"
                ? "pointer-events-auto flex max-w-lg items-center gap-3 border-2 border-charcoal bg-sage px-4 py-3 shadow-[4px_4px_0_#37343A]"
                : c.kind === "streak"
                  ? "pointer-events-auto flex max-w-md items-center gap-3 border-2 border-charcoal bg-tile-warn px-4 py-3 shadow-[4px_4px_0_#37343A]"
                  : "pointer-events-auto flex max-w-md items-center gap-2.5 border-[1.5px] border-charcoal bg-lavender px-3 py-2 shadow-[3px_3px_0_#37343A]"
            }
          >
            {c.kind === "daily" && (
              <>
                <PixelIcon name="mic" size={32} />
                <div>
                  <p className="text-[15px] font-extrabold leading-snug">Chúc mừng! Bạn đã hoàn thành mục tiêu luyện nói hôm nay!</p>
                  <p className="mt-0.5 font-pixel text-[12px] text-rose-deep">+{c.xp} XP</p>
                </div>
              </>
            )}
            {c.kind === "streak" && (
              <>
                <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.9 }}>
                  <PixelIcon name="flame" size={32} />
                </motion.span>
                <div>
                  <p className="text-[15px] font-extrabold leading-snug">Chuỗi {c.days} ngày!</p>
                  <p className="text-xs text-charcoal/70">
                    {c.days === 1 ? "Ngày đầu tiên của chuỗi mới, giữ lửa nhé." : `${c.days} ngày liên tiếp luyện nói. Tuyệt vời!`}{" "}
                    <b className="font-pixel text-[11px] text-rose-deep">+{c.xp} XP thưởng</b>
                  </p>
                </div>
              </>
            )}
            {c.kind === "excellent" && (
              <>
                <PixelIcon name="heart" size={20} />
                <p className="text-sm font-bold">
                  Phát âm xuất sắc! <span className="font-mono">{c.score}/100</span> · <span className="font-pixel text-[11px] text-rose-deep">+{c.xp} XP</span>
                </p>
              </>
            )}
            <button type="button" onClick={() => close(c.id)} aria-label="Đóng" className="press ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md hover:bg-paper/60">
              <PixelIcon name="close" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
