"use client";
import { create } from "zustand";
import { MUSIC, SFX, type AmbientLayer } from "../audio/ambient/layers";
import { getAudioEngine } from "../audio/engine";
import type { AmbientPreset, MusicTrackId, SfxTrackId } from "../types/domain";

/**
 * Dual-channel ambient studio state. Channel 1 = music, channel 2 = SFX,
 * each with an independent 0–100 volume. Ducking is driven by the recorder.
 */

interface AmbientState {
  music: MusicTrackId | null;
  sfx: SfxTrackId | null;
  musicVolume: number;
  sfxVolume: number;
  ducked: boolean;
  setMusic(id: MusicTrackId | null): Promise<void>;
  setSfx(id: SfxTrackId | null): Promise<void>;
  setMusicVolume(v: number): void;
  setSfxVolume(v: number): void;
  applyPreset(p: AmbientPreset): Promise<void>;
  duck(level: number): void;
  unduck(): void;
}

let musicLayer: AmbientLayer | null = null;
let sfxLayer: AmbientLayer | null = null;

export const useAmbient = create<AmbientState>((set, get) => ({
  music: null,
  sfx: null,
  musicVolume: 45,
  sfxVolume: 55,
  ducked: false,
  async setMusic(id) {
    const e = getAudioEngine();
    await e.resume();
    musicLayer?.stop();
    musicLayer = null;
    if (id) {
      e.setBusVolume("music", get().musicVolume / 100, 0);
      musicLayer = MUSIC[id](e, e.music);
    }
    set({ music: id });
  },
  async setSfx(id) {
    const e = getAudioEngine();
    await e.resume();
    sfxLayer?.stop();
    sfxLayer = null;
    if (id) {
      e.setBusVolume("sfx", get().sfxVolume / 100, 0);
      sfxLayer = SFX[id](e, e.sfx);
    }
    set({ sfx: id });
  },
  setMusicVolume(v) {
    set({ musicVolume: v });
    getAudioEngine().setBusVolume("music", v / 100);
  },
  setSfxVolume(v) {
    set({ sfxVolume: v });
    getAudioEngine().setBusVolume("sfx", v / 100);
  },
  async applyPreset(p) {
    set({ musicVolume: p.musicVolume, sfxVolume: p.sfxVolume });
    if (p.music !== get().music) await get().setMusic(p.music);
    else getAudioEngine().setBusVolume("music", p.musicVolume / 100);
    if (p.sfx !== get().sfx) await get().setSfx(p.sfx);
    else getAudioEngine().setBusVolume("sfx", p.sfxVolume / 100);
  },
  duck(level) {
    getAudioEngine().duck(level);
    set({ ducked: true });
  },
  unduck() {
    getAudioEngine().unduck();
    set({ ducked: false });
  },
}));
