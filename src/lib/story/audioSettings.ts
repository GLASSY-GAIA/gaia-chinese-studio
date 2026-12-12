"use client";
import { create } from "zustand";

/** 🎵 Story audio: NPC voice, music + restaurant sound, sound effects, the master switch and ducking (saved on the device). */
export interface StoryAudioSettings {
  voiceOn: boolean;
  voiceVolume: number;
  /** Scene sound: rain, traffic, the restaurant room… */
  ambienceOn: boolean;
  ambienceVolume: number;
  /** Background music (was part of the ambience switch; follows it when not saved yet). */
  musicOn: boolean;
  musicVolume: number;
  sfxOn: boolean;
  sfxVolume: number;
  /** ♪ master switch for the scene soundscape (music + ambience + prop sounds; NPC voice is separate). */
  sceneAudioOn: boolean;
  /** 人声优先自动降音: duck music and ambience while an NPC speaks or the learner records. */
  duckingOn: boolean;
  /** 美宜佳 shop assistant: female (阿欣) or male (阿杰) voice and look. */
  clerkVoice: "female" | "male";
}

export const STORY_AUDIO_KEY = "gaia_zh_studio_story_audio";

export const DEFAULT_STORY_AUDIO: StoryAudioSettings = { voiceOn: true, voiceVolume: 1, ambienceOn: true, ambienceVolume: 0.7, musicOn: true, musicVolume: 0.7, sfxOn: true, sfxVolume: 0.8, sceneAudioOn: true, duckingOn: true, clerkVoice: "female" };

export function parseStoryAudio(raw: string | null): StoryAudioSettings {
  try {
    const v = raw ? (JSON.parse(raw) as Partial<StoryAudioSettings>) : {};
    const num = (x: unknown, d: number) => (typeof x === "number" && x >= 0 && x <= 1 ? x : d);
    const bool = (x: unknown, d: boolean) => (typeof x === "boolean" ? x : d);
    const d = DEFAULT_STORY_AUDIO;
    return {
      voiceOn: bool(v.voiceOn, d.voiceOn),
      voiceVolume: num(v.voiceVolume, d.voiceVolume),
      ambienceOn: bool(v.ambienceOn, d.ambienceOn),
      ambienceVolume: num(v.ambienceVolume, d.ambienceVolume),
      musicOn: bool(v.musicOn, bool(v.ambienceOn, d.musicOn)),
      musicVolume: num(v.musicVolume, num(v.ambienceVolume, d.musicVolume)),
      sfxOn: bool(v.sfxOn, d.sfxOn),
      sfxVolume: num(v.sfxVolume, d.sfxVolume),
      sceneAudioOn: bool(v.sceneAudioOn, d.sceneAudioOn),
      duckingOn: bool(v.duckingOn, d.duckingOn),
      clerkVoice: v.clerkVoice === "male" ? "male" : "female",
    };
  } catch {
    return { ...DEFAULT_STORY_AUDIO };
  }
}

interface Store extends StoryAudioSettings {
  hydrated: boolean;
  hydrate(): void;
  set(patch: Partial<StoryAudioSettings>): void;
}

export const useStoryAudio = create<Store>((set, get) => ({
  ...DEFAULT_STORY_AUDIO,
  hydrated: false,
  hydrate() {
    if (get().hydrated || typeof window === "undefined") return;
    set({ ...parseStoryAudio(localStorage.getItem(STORY_AUDIO_KEY)), hydrated: true });
  },
  set(patch) {
    set(patch);
    const { voiceOn, voiceVolume, ambienceOn, ambienceVolume, musicOn, musicVolume, sfxOn, sfxVolume, sceneAudioOn, duckingOn, clerkVoice } = get();
    try {
      localStorage.setItem(STORY_AUDIO_KEY, JSON.stringify({ voiceOn, voiceVolume, ambienceOn, ambienceVolume, musicOn, musicVolume, sfxOn, sfxVolume, sceneAudioOn, duckingOn, clerkVoice }));
    } catch {
      /* private mode */
    }
  },
}));
