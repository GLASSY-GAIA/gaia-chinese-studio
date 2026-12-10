"use client";
import { create } from "zustand";
import { speakWord, spokenFormOf } from "../services/speak-word";
import { LS } from "../storage/migrate";
import type { Token } from "../types/domain";
import { usePlayer } from "./player";
import { useVideo } from "./video";

/**
 * 🔊 Auto-play: clicking a word in ĐỌC / VIDEO / ĐÃ LƯU / LUYỆN NÓI opens it in the dictionary
 * and speaks it in the app's language (zh-CN / ja-JP / ko-KR). On by default; the toggle in the
 * dictionary header turns it off (localStorage, shared by every workspace). The headword's own 🔊
 * button always plays.
 */

/** Saved clip players (ĐÃ LƯU / LUYỆN NÓI) listen for this and pause, so the word is heard alone. */
export const WORD_AUDIO_EVENT = "gaia:word-audio";

function read(): boolean {
  try {
    return localStorage.getItem(LS.wordAutoPlay) !== "0";
  } catch {
    return true;
  }
}

interface WordAutoPlayState {
  enabled: boolean;
  hydrated: boolean;
  hydrate(): void;
  toggle(): void;
}

export const useWordAutoPlay = create<WordAutoPlayState>((set, get) => ({
  enabled: true,
  hydrated: false,
  hydrate() {
    if (!get().hydrated) set({ enabled: read(), hydrated: true });
  },
  toggle() {
    const enabled = !get().enabled;
    set({ enabled, hydrated: true });
    try {
      localStorage.setItem(LS.wordAutoPlay, enabled ? "1" : "0");
    } catch {
      /* private mode */
    }
  },
}));

/** Pause sentence read-aloud, the video room and any saved clip, then say the word. */
export function playPickedWord(token: Pick<Token, "text" | "pinyin">) {
  const st = useWordAutoPlay.getState();
  if (!st.hydrated) st.hydrate();
  if (!useWordAutoPlay.getState().enabled) return;
  const player = usePlayer.getState();
  if (player.playing) player.pause();
  const video = useVideo.getState();
  if (video.playing) video.pause();
  if (typeof window !== "undefined") window.dispatchEvent(new Event(WORD_AUDIO_EVENT));
  void speakWord(spokenFormOf(token));
}
