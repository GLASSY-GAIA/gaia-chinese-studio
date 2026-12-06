"use client";
import { create } from "zustand";
import { createSfxLayer, isCustomSfx, type SfxSource } from "../audio/ambient/sfx";
import { type AmbientLayer, moodPiece, MUSIC } from "../audio/ambient/layers";
import { type BgmSource, playBgm, resetBgmSource, resolveBgmSource, stopBgm, trackSlot, updateBgm } from "../audio/bgm";
import { bgmId, bgmIndex, DEFAULT_BGM_TRACKS, matchTrackFiles } from "../audio/bgm-tracks";
import { getAudioEngine, peekAudioEngine } from "../audio/engine";
import { putUserAudio, removeUserAudio } from "../audio/user-audio";
import { type AmbientMix, type BgmTrack, type CustomSfxId, DEFAULT_AMBIENT, type MusicTrackId, type SfxTrackId, type SynthTrackId } from "../types/domain";
import { useSettings } from "./settings";

/**
 * Ambient Music & Multi-SFX studio.
 *
 *   music: synth track ─┐  or  learner's BGM file slice (<audio> → gain) ─┐
 *                       └──────────────── music bus ───────────────────────┤
 *   sfx layer A ─ gain A ─┐                                                 │
 *   sfx layer B ─ gain B ─┼─ sfx bus ────────────────────────────────────── ambient (duck) ─ master
 *
 * One music source at a time; any number of SFX layers, each with its own 0–100 volume. Opening the
 * microphone ducks the whole ambient stage (AudioEngine.duck/unduck).
 */

interface AmbientState {
  mix: AmbientMix;
  /** Whether ambient playback is running (the ▶ / ❚❚ toggle). */
  playing: boolean;
  ducked: boolean;
  /** Which file the BGM slicer would play (null = none loaded). */
  bgmSource: BgmSource;
  bgmError: string | null;
  /** A list entry is playing its original stand-in piece because no file for it is loaded. */
  bgmFallback: boolean;
  /** What each running SFX layer actually plays (user file, bundled recording, synth). */
  sfxSources: Partial<Record<SfxTrackId, SfxSource>>;
  hydrate(): void;
  refreshBgmSource(): Promise<void>;
  togglePlay(): Promise<void>;
  setMusic(id: MusicTrackId | null): Promise<void>;
  setMusicVolume(v: number): void;
  setBgmMode(mode: AmbientMix["bgmMode"]): void;
  setBgmTracks(tracks: BgmTrack[] | null): void;
  uploadBgm(file: File): Promise<void>;
  /** One multi-file pick: each file becomes its own track (matched by number, then title, then order). */
  uploadBgmTracks(files: File[]): Promise<{ matched: number; ignored: number }>;
  removeBgm(): Promise<void>;
  toggleSfx(id: SfxTrackId): Promise<void>;
  setSfxVolume(id: SfxTrackId, v: number): void;
  uploadSfx(id: SfxTrackId, file: File): Promise<void>;
  resetSfx(id: SfxTrackId): Promise<void>;
  /** "+ Thêm hiệu ứng": a new layer from the learner's file (switched on at once). */
  addCustomSfx(file: File): Promise<void>;
  deleteCustomSfx(id: CustomSfxId): Promise<void>;
  duck(level?: number): void;
  unduck(): void;
  /** Number of SFX layers switched on. */
  activeSfxCount(): number;
}

export const bgmTracksOf = () => useSettings.getState().settings.bgmTracks ?? DEFAULT_BGM_TRACKS;

/** In "continue" mode a stand-in piece plays this long before moving to the next entry. */
const FALLBACK_TRACK_MS = 150_000;
let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
let musicLayer: { id: MusicTrackId; layer: AmbientLayer | null } | null = null;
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
    musicLayer?.layer?.stop(900);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    fallbackTimer = null;
    if (musicLayer && bgmIndex(musicLayer.id) !== null && bgmIndex(id) === null) stopBgm();
    musicLayer = null;
    if (!id) return;
    e.setBusVolume("music", volume / 100, 0);
    const idx = bgmIndex(id);
    if (idx === null) {
      musicLayer = { id, layer: MUSIC[id as SynthTrackId](e, e.music) };
      set({ bgmFallback: false });
      return;
    }
    // No file for this entry: play its original music-box / felt-piano stand-in.
    const fallback = () => {
      const i = Math.min(idx, bgmTracksOf().length - 1);
      musicLayer = { id, layer: moodPiece(i)(e, e.music) };
      set({ bgmFallback: true, bgmError: null });
      if (get().mix.bgmMode === "continue")
        fallbackTimer = setTimeout(() => {
          const next = bgmId((i + 1) % bgmTracksOf().length);
          const mix = { ...get().mix, music: next };
          set({ mix });
          persist(mix);
          startMusic(next, get().mix.musicVolume);
        }, FALLBACK_TRACK_MS);
    };
    if (!get().bgmSource) {
      fallback();
      return;
    }
    musicLayer = { id, layer: null };
    set({ bgmError: null, bgmFallback: false });
    playBgm({
      tracks: bgmTracksOf(),
      index: Math.min(idx, bgmTracksOf().length - 1),
      mode: get().mix.bgmMode,
      onTrackChange: (i) => {
        musicLayer = { id: bgmId(i), layer: null };
        const mix = { ...get().mix, music: bgmId(i) };
        set({ mix });
        persist(mix);
      },
    }).catch((err: Error) => {
      musicLayer = null;
      if (err.message === "NO_BGM_FILE") return fallback();
      set({ bgmError: err.message === "NO_BGM_FILE" ? "Chưa có file nhạc — bấm “📂 Tải file nhạc MP3”." : err.message });
    });
  }

  return {
    mix: DEFAULT_AMBIENT,
    playing: false,
    ducked: false,
    bgmSource: null,
    bgmError: null,
    bgmFallback: false,
    sfxSources: {},
    hydrate() {
      set({ mix: useSettings.getState().settings.ambient });
      void get().refreshBgmSource();
    },
    async refreshBgmSource() {
      set({ bgmSource: await resolveBgmSource(bgmTracksOf().length).catch(() => null) });
    },
    async togglePlay() {
      const e = getAudioEngine();
      await e.resume();
      if (get().playing) {
        startMusic(null, 0);
        stopBgm();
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
    async setMusic(id) {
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
    setMusicVolume(v) {
      const mix = { ...get().mix, musicVolume: v };
      set({ mix });
      persist(mix);
      peekAudioEngine()?.setBusVolume("music", v / 100);
    },
    setBgmMode(mode) {
      const mix = { ...get().mix, bgmMode: mode };
      set({ mix });
      persist(mix);
      updateBgm({ mode });
    },
    setBgmTracks(tracks) {
      useSettings.getState().update({ bgmTracks: tracks });
      updateBgm({ tracks: tracks ?? DEFAULT_BGM_TRACKS });
    },
    async uploadBgm(file) {
      await putUserAudio("bgm", file);
      resetBgmSource();
      await get().refreshBgmSource();
      // Restart the current slice from the new file.
      const cur = get().mix.music;
      if (get().playing && bgmIndex(cur) !== null) {
        musicLayer?.layer?.stop(600);
        musicLayer = null;
        startMusic(cur, get().mix.musicVolume);
      }
    },
    async uploadBgmTracks(files) {
      const tracks = bgmTracksOf();
      const pairs = matchTrackFiles(
        files.map((f) => f.name),
        tracks,
      );
      for (const [fi, ti] of pairs) await putUserAudio(trackSlot(ti), files[fi]);
      resetBgmSource();
      await get().refreshBgmSource();
      const cur = get().mix.music;
      if (get().playing && bgmIndex(cur) !== null) {
        musicLayer?.layer?.stop(600);
        musicLayer = null;
        startMusic(cur, get().mix.musicVolume);
      }
      return { matched: pairs.length, ignored: files.length - pairs.length };
    },
    async removeBgm() {
      if (bgmIndex(get().mix.music) !== null) {
        stopBgm();
        musicLayer = null;
        const mix = { ...get().mix, music: DEFAULT_AMBIENT.music };
        set({ mix });
        persist(mix);
        if (get().playing) startMusic(mix.music, mix.musicVolume);
      }
      await removeUserAudio("bgm");
      for (let i = 0; i < Math.max(19, bgmTracksOf().length); i++) await removeUserAudio(trackSlot(i));
      resetBgmSource();
      await get().refreshBgmSource();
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
      const name = file.name.replace(/\.[a-z0-9]+$/i, "").slice(0, 40) || "Hiệu ứng của bạn";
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
    duck(level = 0) {
      peekAudioEngine()?.duck(level, 200);
      set({ ducked: true });
    },
    unduck() {
      peekAudioEngine()?.unduck(400);
      set({ ducked: false });
    },
    activeSfxCount() {
      return Object.values(get().mix.sfx).filter((s) => s?.on).length;
    },
  };
});
