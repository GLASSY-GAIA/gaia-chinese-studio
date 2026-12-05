"use client";
import { create } from "zustand";
import { kv, KV_SETTINGS, KV_STATS } from "../storage/localdb";
import { DEFAULT_SETTINGS, DEFAULT_STATS, type UserSettings, type UserStats } from "../types/domain";

interface SettingsState {
  settings: UserSettings;
  stats: UserStats;
  hydrated: boolean;
  hydrate(): Promise<void>;
  update(patch: Partial<UserSettings>): void;
  updateVoice(patch: Partial<UserSettings["voice"]>): void;
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
const persist = (s: UserSettings) => {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => void kv.set(KV_SETTINGS, s), 250);
};

const today = () => new Date().toISOString().slice(0, 10);

export const useSettings = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  stats: DEFAULT_STATS,
  hydrated: false,
  async hydrate() {
    if (get().hydrated) return;
    const [s, st] = await Promise.all([kv.get<UserSettings>(KV_SETTINGS), kv.get<UserStats>(KV_STATS)]);
    let stats = { ...DEFAULT_STATS, ...(st ?? {}) };
    // Daily counters reset at local midnight; XP is never deducted from lifetime.
    if (stats.lastActiveDate !== today()) {
      stats = { ...stats, dailyXp: 0, dailySpeakingSeconds: 0 };
    }
    set({
      settings: { ...DEFAULT_SETTINGS, ...(s ?? {}), voice: { ...DEFAULT_SETTINGS.voice, ...(s?.voice ?? {}) } },
      stats,
      hydrated: true,
    });
  },
  update(patch) {
    const settings = { ...get().settings, ...patch };
    set({ settings });
    persist(settings);
  },
  updateVoice(patch) {
    const settings = { ...get().settings, voice: { ...get().settings.voice, ...patch } };
    set({ settings });
    persist(settings);
  },
}));
