"use client";
import { create } from "zustand";
import { clampSpeed, normalizePersonality } from "../providers/tts/types";
import { kv, KV_SETTINGS } from "../storage/localdb";
import { LS } from "../storage/migrate";
import { markDirty } from "../sync/hooks";
import { BUILTIN_SOUNDTRACKS } from "../audio/bgm-catalog";
import { type AmbientMix, type BuiltinSfxId, DEFAULT_AMBIENT, DEFAULT_SETTINGS, BUILTIN_MUSIC_IDS, type UserSettings } from "../types/domain";

function mergeAmbient(a: Partial<AmbientMix> | undefined): AmbientMix {
  const music =
    // Old synth soundscapes are gone: they fall back to the default (Ghibli piano).
    a?.music && ((BUILTIN_MUSIC_IDS as readonly string[]).includes(a.music) || /^(yt|mp3):/.test(a.music))
      ? a.music
      : a?.music === null
        ? null
        : DEFAULT_AMBIENT.music;
  const sfx: AmbientMix["sfx"] = { ...DEFAULT_AMBIENT.sfx };
  for (const k of Object.keys(sfx) as BuiltinSfxId[]) if (a?.sfx?.[k]) sfx[k] = { ...sfx[k], ...a.sfx[k] };
  const custom = Array.isArray(a?.custom) ? a.custom.filter((c) => typeof c?.id === "string" && c.id.startsWith("u:")) : [];
  for (const c of custom) sfx[c.id] = { on: false, volume: 60, ...a?.sfx?.[c.id] };
  const ytTrack = typeof a?.ytTrack === "number" && a.ytTrack >= 0 && a.ytTrack < (BUILTIN_SOUNDTRACKS.find((s) => s.id === music)?.chapters.length ?? 200) ? Math.floor(a.ytTrack) : 0;
  return { music, musicVolume: a?.musicVolume ?? DEFAULT_AMBIENT.musicVolume, sfx, custom, ytTrack };
}

interface SettingsState {
  settings: UserSettings;
  hydrated: boolean;
  hydrate(): Promise<void>;
  update(patch: Partial<UserSettings>): void;
  updateVoice(patch: Partial<UserSettings["voice"]>): void;
  /** Apply settings pulled from the cloud (keeps their timestamp). */
  replaceFromCloud(stored: Partial<UserSettings>, at: string): void;
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
/** One universal settings record: localStorage (instant on boot) + IndexedDB, stamped for cloud sync. */
const persist = (s: UserSettings, at = new Date().toISOString()) => {
  try {
    localStorage.setItem(LS.settings, JSON.stringify({ settings: s, updatedAt: at }));
  } catch {
    /* private mode / quota */
  }
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => void kv.set(KV_SETTINGS, s), 250);
};

function readLocalMirror(): { settings: Partial<UserSettings>; updatedAt: string } | null {
  try {
    return JSON.parse(localStorage.getItem(LS.settings) ?? "null");
  } catch {
    return null;
  }
}

/** When settings last changed on this device (ISO), for last-writer-wins cloud sync. */
export function settingsUpdatedAt(): string | null {
  return typeof localStorage === "undefined" ? null : (readLocalMirror()?.updatedAt ?? null);
}

/** Merge stored settings over defaults (nested objects too) so new fields appear for old users. */
export function mergeSettings(stored: Partial<UserSettings> | undefined): UserSettings {
  const rev = stored?.settingsRev ?? 1;
  // rev 4 type scale: an untouched old default size (21px) / rhythm (1.45, 1.3 or the loose 1.9) becomes
  // the new 18px / 1.55; sizes the learner picked stay, clamped to the 15–24px slider.
  const oldLine = stored?.readingLineHeight === undefined || (rev < 4 && (stored.readingLineHeight >= 1.85 || stored.readingLineHeight === 1.3 || stored.readingLineHeight === 1.45));
  const legacy = oldLine ? { readingLineHeight: DEFAULT_SETTINGS.readingLineHeight } : {};
  const oldSize = stored?.readingFontSize === undefined || (rev < 4 && stored.readingFontSize === 21);
  const size = { readingFontSize: oldSize ? DEFAULT_SETTINGS.readingFontSize : Math.min(24, Math.max(15, stored?.readingFontSize ?? DEFAULT_SETTINGS.readingFontSize)) };
  // rev 2 → 3: an untouched old default goal (20 min in rev 1, 2 min in rev 2) becomes the 5-minute default.
  const oldDefault = (rev < 2 && stored?.dailySpeakingGoalMin === 20) || (rev === 2 && stored?.dailySpeakingGoalMin === 2);
  const goal = stored && oldDefault ? { dailySpeakingGoalMin: DEFAULT_SETTINGS.dailySpeakingGoalMin } : {};
  // rev 5: the sentence pause defaults to 0s (seamless reading); an untouched old 600ms / 200ms default moves too.
  const oldPause = stored?.sentencePauseMs === undefined || (rev < 5 && (stored.sentencePauseMs === 600 || stored.sentencePauseMs === 200));
  const pause = { sentencePauseMs: oldPause ? DEFAULT_SETTINGS.sentencePauseMs : Math.min(2000, Math.max(0, stored?.sentencePauseMs ?? 0)) };
  const num = (v: unknown, d: number, lo: number, hi: number) => (typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
  const gaps = {
    pinyinGapPx: num(stored?.pinyinGapPx, DEFAULT_SETTINGS.pinyinGapPx, 0, 8),
    translationGapPx: num(stored?.translationGapPx, DEFAULT_SETTINGS.translationGapPx, 0, 16),
  };
  return {
    ...DEFAULT_SETTINGS,
    ...(stored ?? {}),
    ...legacy,
    ...pause,
    ...gaps,
    ...size,
    ...goal,
    settingsRev: DEFAULT_SETTINGS.settingsRev,
    voice: {
      ...DEFAULT_SETTINGS.voice,
      ...(stored?.voice ?? {}),
      personality: normalizePersonality(stored?.voice?.personality),
      speed: clampSpeed(stored?.voice?.speed ?? DEFAULT_SETTINGS.voice.speed),
    },
    assessmentWeights: { ...DEFAULT_SETTINGS.assessmentWeights, ...(stored?.assessmentWeights ?? {}) },
    sfxMute: { ...DEFAULT_SETTINGS.sfxMute, ...(stored?.sfxMute ?? {}) },
    videoLayers: { ...DEFAULT_SETTINGS.videoLayers, ...(stored?.videoLayers ?? {}) },
    ambient: mergeAmbient(stored?.ambient),
  };
}

/** Learner preferences. Progress (XP, streak, speaking time) lives in ./progress. */
export const useSettings = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  hydrated: false,
  async hydrate() {
    if (get().hydrated) return;
    const mirror = typeof localStorage === "undefined" ? null : readLocalMirror();
    set({ settings: mergeSettings(mirror?.settings ?? (await kv.get<Partial<UserSettings>>(KV_SETTINGS))), hydrated: true });
  },
  replaceFromCloud(stored, at) {
    const settings = mergeSettings(stored);
    set({ settings, hydrated: true });
    persist(settings, at);
  },
  update(patch) {
    const settings = { ...get().settings, ...patch };
    set({ settings });
    persist(settings);
    markDirty({ kind: "settings" });
  },
  updateVoice(patch) {
    const settings = { ...get().settings, voice: { ...get().settings.voice, ...patch } };
    set({ settings });
    persist(settings);
    markDirty({ kind: "settings" });
  },
}));

/**
 * THE Pinyin switch. Đọc & Giọng đọc, VIDEO, ĐÃ LƯU and LUYỆN NÓI all read and write this one
 * setting: on = ruby pinyin above every line ("always"), off = hidden. ("Khi rê chuột" stays
 * available in the reading settings and counts as off here.)
 */
export function usePinyinToggle(): [boolean, (on: boolean) => void] {
  const on = useSettings((s) => s.settings.pinyinMode === "always");
  const update = useSettings((s) => s.update);
  const layers = useSettings((s) => s.settings.videoLayers);
  return [on, (v: boolean) => update({ pinyinMode: v ? "always" : "hidden", videoLayers: { ...layers, pinyin: v } })];
}
