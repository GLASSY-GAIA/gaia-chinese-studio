"use client";
import { create } from "zustand";
import { playWordInstant, prefetchWords, primeWordAudio } from "../audio/instantWordAudio";
import { spokenFormOf } from "../services/speak-word";
import { LS } from "../storage/migrate";
import type { ContentSentence, Token } from "../types/domain";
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

/** Pause sentence read-aloud, the video room and any saved clip, then say the word (instant word audio). */
export function playPickedWord(token: Pick<Token, "text" | "pinyin">) {
  const st = useWordAutoPlay.getState();
  if (!st.hydrated) st.hydrate();
  if (!useWordAutoPlay.getState().enabled) return;
  const player = usePlayer.getState();
  if (player.playing) player.pause();
  const video = useVideo.getState();
  if (video.playing) video.pause();
  if (typeof window !== "undefined") window.dispatchEvent(new Event(WORD_AUDIO_EVENT));
  playWordInstant(spokenFormOf(token));
}

/** The clickable words of sentences[from…], in reading order, as they would be spoken. */
export function wordsInView(sentences: ContentSentence[], from: number, max = 20): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (let i = Math.max(0, from); i < sentences.length && out.length < max; i++) {
    for (const t of sentences[i].tokens) {
      if (!/\p{L}/u.test(t.text)) continue;
      const w = spokenFormOf(t);
      if (seen.has(w)) continue;
      seen.add(w);
      out.push(w);
      if (out.length >= max) break;
    }
  }
  return out;
}

/**
 * Keep the word cache warm for what is on screen: when a READ passage opens or moves on, and when
 * the VIDEO subtitle line advances, the next ~20 words are fetched and decoded in idle time.
 * Returns the unsubscribe function.
 */
export function startWordPrefetch(): () => void {
  primeWordAudio();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let last = "";
  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      const st = useWordAutoPlay.getState();
      if (!st.hydrated) st.hydrate();
      if (!useWordAutoPlay.getState().enabled) return;
      const onVideo = typeof window !== "undefined" && window.location.pathname.startsWith("/video");
      const src = onVideo ? useVideo.getState() : usePlayer.getState();
      if (!src.content || !src.sentences.length) return;
      const from = Math.max(0, src.active);
      const sig = `${src.content.id}:${from}:${src.sentences.length > from + 3 ? "f" : src.sentences.length}`;
      if (sig === last) return;
      last = sig;
      prefetchWords(wordsInView(src.sentences, from));
    }, 400);
  };
  const offPlayer = usePlayer.subscribe((s, p) => {
    if (s.content !== p.content || s.active !== p.active || s.sentences !== p.sentences) schedule();
  });
  const offVideo = useVideo.subscribe((s, p) => {
    if (s.content !== p.content || s.active !== p.active || s.sentences !== p.sentences) schedule();
  });
  schedule();
  return () => {
    if (timer) clearTimeout(timer);
    offPlayer();
    offVideo();
  };
}
