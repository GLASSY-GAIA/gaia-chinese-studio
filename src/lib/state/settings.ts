"use client";
import { create } from "zustand";
import { kv, KV_SETTINGS } from "../storage/localdb";
import { DEFAULT_SETTINGS, type UserSettings } from "../types/domain";

interface SettingsState {
  settings: UserSettings;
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

/** Merge stored settings over defaults (nested objects too) so new fields appear for old users. */
export function mergeSettings(stored: Partial<UserSettings> | undefined): UserSettings {
  return {
    ...DEFAULT_SETTINGS,
    ...(stored ?? {}),
    voice: { ...DEFAULT_SETTINGS.voice, ...(stored?.voice ?? {}) },
    assessmentWeights: { ...DEFAULT_SETTINGS.assessmentWeights, ...(stored?.assessmentWeights ?? {}) },
    sfxMute: { ...DEFAULT_SETTINGS.sfxMute, ...(stored?.sfxMute ?? {}) },
  };
}

/** Learner preferences. Progress (XP, streak, speaking time) lives in ./progress. */
export const useSettings = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  hydrated: false,
  async hydrate() {
    if (get().hydrated) return;
    set({ settings: mergeSettings(await kv.get<Partial<UserSettings>>(KV_SETTINGS)), hydrated: true });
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
