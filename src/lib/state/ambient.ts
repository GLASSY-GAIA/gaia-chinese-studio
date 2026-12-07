"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { createSfxLayer, isCustomSfx, type SfxSource } from "../audio/ambient/sfx";
import type { AmbientLayer } from "../audio/ambient/layers";
import { MUSIC } from "../audio/ambientEngine";
import { GHIBLI_MUSIC_ID } from "../audio/ghibli-bgm";
import { getAudioEngine, peekAudioEngine } from "../audio/engine";
import { putUserAudio, removeUserAudio } from "../audio/user-audio";
import { type AmbientMix, type CustomSfxId, DEFAULT_AMBIENT, type MusicTrackId, type SfxTrackId } from "../types/domain";
import { useSettings } from "./settings";

/**
 * Ambient Music & Multi-SFX studio.
 *
 *   music: one of the 12 built-in soundscapes ─ music bus ─┐
 *   sfx layer A ─ gain A ─┐                                │
 *   sfx layer B ─ gain B ─┼─ sfx bus ───────────────────── ambient (duck) ─ master
 *
 * One music track at a time; any number of SFX layers, each with its own 0–100 volume. Opening the
 * microphone ducks the whole ambient stage (AudioEngine.duck/unduck).
 */

interface AmbientState {
  mix: AmbientMix;
  /** Whether ambient playback is running (the ▶ / ❚❚ toggle). */
  playing: boolean;
  ducked: boolean;
  /** What each running SFX layer actually plays (user file, bundled recording, synth). */
  sfxSources: Partial<Record<SfxTrackId, SfxSource>>;
  hydrate(): void;
  togglePlay(): Promise<void>;
  setMusic(id: MusicTrackId | null): Promise<void>;
  setMusicVolume(v: number): void;
  /** "ghibli_yt": jump to piece `i` (0–18); remembered for next time. */
  setYtTrack(i: number): Promise<void>;
  toggleSfx(id: SfxTrackId): Promise<void>;
  setSfxVolume(id: SfxTrackId, v: number): void;
  uploadSfx(id: SfxTrackId, file: File): Promise<void>;
  resetSfx(id: SfxTrackId): Promise<void>;
  /** "+ Thêm hiệu ứng": a new layer from the learner's file (switched on at once). */
  addCustomSfx(file: File): Promise<void>;
  deleteCustomSfx(id: CustomSfxId): Promise<void>;
  duck(level?: number): void;
  unduck(): void;
  /** Bumped on every explicit piece choice, so the YouTube player seeks even to the same piece. */
  ytSeek?: number;
  noteYtTrack(i: number): void;
  /** Why the music is ducked right now (mic recording, TTS speaking); any reason → 25%. */
  setDuckReason(reason: "mic" | "voice", on: boolean): void;
  /** Number of SFX layers switched on. */
  activeSfxCount(): number;
}

/** Only the built-in tracks exist; anything else stored by an older version maps to the default. */
export const isMusicTrack = (id: unknown): id is MusicTrackId => typeof id === "string" && (id in MUSIC || id === GHIBLI_MUSIC_ID);
const cleanMusic = (id: unknown): MusicTrackId | null => (id == null ? null : isMusicTrack(id) ? id : DEFAULT_AMBIENT.music);

/** Music and effects glide to 25% of the learner's own volume while Mandarin is spoken or recorded. */
export const DUCK_LEVEL = 0.25;
const duckReasons = new Set<"mic" | "voice">();

let musicLayer: { id: MusicTrackId; layer: AmbientLayer } | null = null;
const sfxLayers = new Map<SfxTrackId, { layer: AmbientLayer; gain: GainNode }>();

const curve = (v: number) => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.6);

function persist(mix: AmbientMix) {
  useSettings.getState().update({ ambient: mix });
}

export const useAmbient = create<AmbientState>((set, get) => {
  function startSfx(id: SfxTrackId, volume: number) {
    const e = getAudioEngine();
    if (sfxLayers.has(id)) return;
    const gain = e.ctx.createGain();
    gain.gain.value = curve(volume);
    gain.connect(e.sfx);
    const layer = createSfxLayer(e, gain, id, (src) => set({ sfxSources: { ...get().sfxSources, [id]: src } }));
    sfxLayers.set(id, { layer, gain });
  }
  function stopSfx(id: SfxTrackId) {
    const cur = sfxLayers.get(id);
    if (!cur) return;
    sfxLayers.delete(id);
    cur.layer.stop(600);
    setTimeout(() => cur.gain.disconnect(), 900);
  }
  function startMusic(id: MusicTrackId | null, volume: number) {
    const e = getAudioEngine();
    if (musicLayer?.id === id) return;
    musicLayer?.layer.stop(900);
    musicLayer = null;
    // The YouTube collection plays in its own player (components/shell/YouTubeBgm), driven by this store's state.
    if (!id || id === GHIBLI_MUSIC_ID) return;
    e.setBusVolume("music", volume / 100, 0);
    musicLayer = { id, layer: MUSIC[id](e, e.music) };
  }

  return {
    mix: DEFAULT_AMBIENT,
    playing: false,
    ducked: false,
    sfxSources: {},
    hydrate() {
      const stored = useSettings.getState().settings.ambient;
      const music = cleanMusic(stored.music);
      const mix = music === stored.music ? stored : { ...stored, music };
      set({ mix });
      if (mix !== stored) {
        persist(mix);
        // Background-music files from the removed BGM list: free the browser storage once.
        void (async () => {
          for (const slot of ["bgm", ...Array.from({ length: 19 }, (_, i) => `bgm:t:${i}`)]) await removeUserAudio(slot).catch(() => {});
        })();
      }
    },
    async togglePlay() {
      const e = getAudioEngine();
      await e.resume();
      if (get().playing) {
        startMusic(null, 0);
        for (const id of [...sfxLayers.keys()]) stopSfx(id);
        set({ playing: false });
        return;
      }
      const { mix } = get();
      // Nothing selected yet: start the default pastoral piano so ▶ always makes sound.
      const music = mix.music ?? (Object.values(mix.sfx).some((s) => s?.on) ? null : DEFAULT_AMBIENT.music);
      if (music !== mix.music) {
        const next = { ...mix, music };
        set({ mix: next });
        persist(next);
      }
      startMusic(music, mix.musicVolume);
      for (const [id, s] of Object.entries(mix.sfx) as Array<[SfxTrackId, { on: boolean; volume: number }]>) if (s.on) startSfx(id, s.volume);
      set({ playing: true });
    },
    async setMusic(raw) {
      const id = cleanMusic(raw);
      const mix = { ...get().mix, music: id };
      set({ mix });
      persist(mix);
      if (!get().playing && id) {
        await get().togglePlay();
        return;
      }
      if (get().playing) {
        await getAudioEngine().resume();
        startMusic(id, mix.musicVolume);
      }
    },
    async setYtTrack(i) {
      const mix = { ...get().mix, music: GHIBLI_MUSIC_ID, ytTrack: Math.max(0, Math.min(18, i)) } as AmbientMix;
      set({ mix, ytSeek: (get().ytSeek ?? 0) + 1 });
      persist(mix);
      if (!get().playing) await get().togglePlay();
    },
    /** The YouTube player reports the piece it reached by itself (no seek). */
    noteYtTrack(i) {
      if (get().mix.ytTrack === i) return;
      const mix = { ...get().mix, ytTrack: i };
      set({ mix });
      persist(mix);
    },
    setMusicVolume(v) {
      const mix = { ...get().mix, musicVolume: v };
      set({ mix });
      persist(mix);
      peekAudioEngine()?.setBusVolume("music", v / 100);
    },
    async toggleSfx(id) {
      const cur = get().mix.sfx[id];
      if (!cur) return;
      const mix = { ...get().mix, sfx: { ...get().mix.sfx, [id]: { ...cur, on: !cur.on } } };
      set({ mix });
      persist(mix);
      if (cur.on) {
        stopSfx(id);
        return;
      }
      await getAudioEngine().resume();
      if (!get().playing) {
        // Turning on an effect starts the studio (music stays as chosen).
        for (const [k, s] of Object.entries(mix.sfx) as Array<[SfxTrackId, { on: boolean; volume: number }]>) if (s.on) startSfx(k, s.volume);
        startMusic(mix.music, mix.musicVolume);
        set({ playing: true });
      } else startSfx(id, (mix.sfx as Partial<Record<SfxTrackId, { volume: number }>>)[id]?.volume ?? 60);
    },
    setSfxVolume(id, v) {
      if (!get().mix.sfx[id]) return;
      const mix = { ...get().mix, sfx: { ...get().mix.sfx, [id]: { ...get().mix.sfx[id], volume: v } } };
      set({ mix });
      persist(mix);
      const ch = sfxLayers.get(id);
      const e = peekAudioEngine();
      if (ch && e) {
        const now = e.ctx.currentTime;
        ch.gain.gain.cancelScheduledValues(now);
        ch.gain.gain.setValueAtTime(ch.gain.gain.value, now);
        ch.gain.gain.linearRampToValueAtTime(curve(v), now + 0.1);
      }
    },
    async uploadSfx(id, file) {
      await putUserAudio(`sfx:${id}`, file);
      if (sfxLayers.has(id)) {
        stopSfx(id);
        startSfx(id, get().mix.sfx[id]?.volume ?? 60);
      } else if (!get().mix.sfx[id]?.on) await get().toggleSfx(id);
    },
    async resetSfx(id) {
      await removeUserAudio(`sfx:${id}`);
      if (sfxLayers.has(id)) {
        stopSfx(id);
        if (!isCustomSfx(id)) startSfx(id, get().mix.sfx[id]?.volume ?? 50);
        else await get().toggleSfx(id);
      }
      set({ sfxSources: { ...get().sfxSources, [id]: undefined } });
    },
    async addCustomSfx(file) {
      const id: CustomSfxId = `u:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      await putUserAudio(`sfx:${id}`, file);
      const name = file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 40) || L("Hiệu ứng của bạn", "Your sound");
      const mix: AmbientMix = { ...get().mix, custom: [...get().mix.custom, { id, name }], sfx: { ...get().mix.sfx, [id]: { on: false, volume: 60 } } };
      set({ mix });
      persist(mix);
      await get().toggleSfx(id);
    },
    async deleteCustomSfx(id) {
      stopSfx(id);
      await removeUserAudio(`sfx:${id}`);
      const sfx = { ...get().mix.sfx };
      delete sfx[id];
      const mix: AmbientMix = { ...get().mix, custom: get().mix.custom.filter((c) => c.id !== id), sfx };
      const sources = { ...get().sfxSources };
      delete sources[id];
      set({ mix, sfxSources: sources });
      persist(mix);
    },
    duck(level = DUCK_LEVEL) {
      peekAudioEngine()?.duck(level, 220);
      set({ ducked: true });
    },
    unduck() {
      peekAudioEngine()?.unduck(550);
      set({ ducked: false });
    },
    setDuckReason(reason, on) {
      if (on) duckReasons.add(reason);
      else duckReasons.delete(reason);
      if (duckReasons.size && !get().ducked) get().duck();
      else if (!duckReasons.size && get().ducked) get().unduck();
    },
    activeSfxCount() {
      return Object.values(get().mix.sfx).filter((s) => s?.on).length;
    },
  };
});
