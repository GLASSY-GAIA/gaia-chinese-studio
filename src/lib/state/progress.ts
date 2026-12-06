"use client";
import { create } from "zustand";
import { DEFAULT_STATS, type UserStats } from "../types/domain";
import { loadStats, statsForToday } from "../xp/local-ledger";
import type { XpAward } from "../xp/rules";
import { recordWeek } from "../garden/weekly";

/**
 * Learner progress shown in the HUD: XP, speaking minutes, streak. Written only by the XP ledger
 * (local or server); components never add XP themselves.
 */

export interface XpToast {
  id: number;
  awards: XpAward[];
  total: number;
  /** Overall score of the take that earned it (for "Phát âm xuất sắc!"). */
  score?: number;
}

interface ProgressState {
  stats: UserStats;
  hydrated: boolean;
  toasts: XpToast[];
  hydrate(): Promise<void>;
  /** Replace stats with what the ledger reports and celebrate the awards. */
  apply(stats: UserStats, awards: XpAward[], meta?: { score?: number }): void;
  dismiss(id: number): void;
}

let toastSeq = 0;

export const useProgress = create<ProgressState>((set, get) => ({
  stats: DEFAULT_STATS,
  hydrated: false,
  toasts: [],
  async hydrate() {
    if (get().hydrated) return;
    set({ stats: statsForToday(await loadStats()), hydrated: true });
  },
  apply(stats, awards, meta) {
    const total = awards.reduce((s, a) => s + a.xp, 0);
    set((st) => ({
      stats,
      toasts: total > 0 ? [...st.toasts.slice(-2), { id: ++toastSeq, awards, total, score: meta?.score }] : st.toasts,
    }));
    if (awards.length) recordWeek(stats, awards);
  },
  dismiss(id) {
    set((st) => ({ toasts: st.toasts.filter((t) => t.id !== id) }));
  },
}));
