"use client";
import { EDITION } from "@/config/appEdition";
import { getAudioEngine } from "../audio/engine";
import { stopWordInstant } from "../audio/instantWordAudio";
import { sanitizeForTts } from "../nlp/text";
import { useSettings } from "../state/settings";
import type { UserSettings } from "../types/domain";
import { devicePitch, deviceRate, deviceVoiceFor } from "./device-voice";
import { getSentenceAudio } from "./tts-client";
import { loadWordAudio, wordAudioHot, wordAudioKey } from "./word-audio";

let current: AudioBufferSourceNode | null = null;
let generation = 0;

/** Stop whatever speakWord is playing (or about to play): cards never talk over each other. */
export function stopSpeaking() {
  generation++;
  stopWordInstant();
  try {
    current?.stop();
  } catch {
    /* already stopped */
  }
  current = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** Pronounce a single word/phrase (dictionary 🔊): server voice (word cache), device voice as fallback. */
export async function speakWord(text: string, override?: Partial<UserSettings["voice"]>): Promise<void> {
  const clean = sanitizeForTts(text);
  if (!clean) return;
  stopSpeaking();
  const gen = generation;
  const base = useSettings.getState().settings;
  const settings = override ? { ...base, voice: { ...base.voice, ...override } } : base;
  const device = () => {
    if (gen !== generation || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = EDITION.locale;
    u.rate = Math.min(1, deviceRate(settings.voice.speed, settings.voice));
    u.pitch = devicePitch(settings.voice.pitch, settings.voice);
    const v = deviceVoiceFor(settings.voice);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };
  if (settings.ttsEngine === "device") return device();
  const voice = { ...settings.voice, speed: Math.min(1, settings.voice.speed) };
  const e = getAudioEngine();
  const play = (buf: AudioBuffer) => {
    if (gen !== generation) return;
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(e.voice);
    src.onended = () => {
      if (current === src) current = null;
    };
    current = src;
    src.start();
  };
  // Cached word: start in this same task (no await before start()) so a repeat click is instant.
  const hot = wordAudioHot(wordAudioKey(clean, voice));
  if (hot && e.ctx.state === "running") return play(hot);
  try {
    await e.resume();
    play(hot ?? (await loadWordAudio(clean, voice, e.ctx)));
  } catch {
    if (gen === generation) device();
  }
}

/**
 * The text to pronounce for a clicked word. Japanese: a lone kanji is read by its contextual
 * reading (側 in 向こう側 is がわ, not そば), since a voice reading the bare character guesses.
 */
export function spokenFormOf(token: { text: string; pinyin: string[] }): string {
  if (EDITION.target === "ja" && [...token.text].length === 1 && /\p{Script=Han}/u.test(token.text) && token.pinyin[0]) return token.pinyin[0];
  return token.text;
}

export const PREVIEW_LINE = "你好！今天我们一起读一个小故事吧。";

/** "Nghe thử": the current voice settings exactly as sentences will sound (speed, pitch included). */
export async function previewVoice(): Promise<"provider" | "device"> {
  const { settings } = useSettings.getState();
  stopSpeaking();
  const gen = generation;
  const device = () => {
    if (gen !== generation || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(PREVIEW_LINE);
    u.lang = EDITION.locale;
    u.rate = deviceRate(settings.voice.speed, settings.voice);
    u.pitch = devicePitch(settings.voice.pitch, settings.voice);
    const v = deviceVoiceFor(settings.voice);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };
  if (settings.ttsEngine === "device") {
    device();
    return "device";
  }
  try {
    const audio = await getSentenceAudio({ text: PREVIEW_LINE, voice: settings.voice });
    const e = getAudioEngine();
    await e.resume();
    const buf = await e.ctx.decodeAudioData(await audio.blob.arrayBuffer());
    if (gen !== generation) return "provider";
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(e.voice);
    src.onended = () => {
      if (current === src) current = null;
    };
    current = src;
    src.start();
    return "provider";
  } catch {
    device();
    return "device";
  }
}
