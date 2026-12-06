"use client";
import { create } from "zustand";
import { type AmbientLayer, MUSIC, SFX } from "../audio/ambient/layers";
import { getAudioEngine, peekAudioEngine } from "../audio/engine";
import { type AmbientMix, DEFAULT_AMBIENT, type MusicTrackId, type SfxTrackId } from "../types/domain";
import { useSettings } from "./settings";

/**
 * Ambient Music & Multi-SFX studio.
 *
 *   music layer ─ music bus ─┐
 *   sfx layer A ─ gain A ─┐  │
 *   sfx layer B ─ gain B ─┼─ sfx bus ─┼─ ambient (duck stage) ─ master
 *   …                     ┘           ┘
 *
 * One music track at a time; any number of SFX layers simultaneously, each with its own GainNode
 * and 0–100 volume. Opening the microphone ducks the whole ambient stage to 0 in 200 ms and
 * restores it in 400 ms (see AudioEngine.duck/unduck), leaving per-channel levels untouched.
 */

interface AmbientState {
  mix: AmbientMix;
  /** Whether ambient playback is running (the ▶ / ❚❚ toggle). */
  playing: boolean;
  ducked: boolean;
  hydrate(): void;
  togglePlay(): Promise<void>;
  setMusic(id: MusicTrackId | null): Promise<void>;
  setMusicVolume(v: number): void;
  toggleSfx(id: SfxTrackId): Promise<void>;
  setSfxVolume(id: SfxTrackId, v: number): void;
  duck(level?: number): void;
  unduck(): void;
  /** Number of SFX layers switched on. */
  activeSfxCount(): number;
}

let musicLayer: { id: MusicTrackId; layer: AmbientLayer } | null = null;
const sfxLayers = new Map<SfxTrackId, { layer: AmbientLayer; gain: GainNode }>();

const curve = (v: number) => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.6);

function persist(mix: AmbientMix) {
  useSettings.getState().update({ ambient: mix });
}

function startSfx(id: SfxTrackId, volume: number) {
  const e = getAudioEngine();
  if (sfxLayers.has(id)) return;
  const gain = e.ctx.createGain();
  gain.gain.value = curve(volume);
  gain.connect(e.sfx);
  sfxLayers.set(id, { layer: SFX[id](e, gain), gain });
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
  if (!id) return;
  e.setBusVolume("music", volume / 100, 0);
  musicLayer = { id, layer: MUSIC[id](e, e.music) };
}

export const useAmbient = create<AmbientState>((set, get) => ({
  mix: DEFAULT_AMBIENT,
  playing: false,
  ducked: false,
  hydrate() {
    set({ mix: useSettings.getState().settings.ambient });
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
    const music = mix.music ?? (Object.values(mix.sfx).some((s) => s.on) ? null : DEFAULT_AMBIENT.music);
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
  async toggleSfx(id) {
    const cur = get().mix.sfx[id];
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
    } else startSfx(id, mix.sfx[id].volume);
  },
  setSfxVolume(id, v) {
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
  duck(level = 0) {
    peekAudioEngine()?.duck(level, 200);
    set({ ducked: true });
  },
  unduck() {
    peekAudioEngine()?.unduck(400);
    set({ ducked: false });
  },
  activeSfxCount() {
    return Object.values(get().mix.sfx).filter((s) => s.on).length;
  },
}));
