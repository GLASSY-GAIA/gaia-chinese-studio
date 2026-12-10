"use client";
import { EDITION } from "@/config/appEdition";
import { getAudioEngine } from "../audio/engine";
import { stopWordInstant } from "../audio/instantWordAudio";
import { sanitizeForTts } from "../nlp/text";
import { useSettings } from "../state/settings";
import type { UserSettings } from "../types/domain";
import { deviceDefaultVoiceOk, devicePitch, deviceRate, preparedDeviceVoice } from "./device-voice";
import { getDecodedSentence, peekDecodedSentence, prefetchSentences } from "./tts-client";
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
    const v = preparedDeviceVoice(settings.voice);
    if (v) u.voice = v;
    else if (!deviceDefaultVoiceOk()) return;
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

/** The preview sentence in each app's own language (a Chinese line read by a Vietnamese voice says nothing). */
const PREVIEW_LINES: Record<string, string> = {
  zh: "你好！今天我们一起读一个小故事吧。",
  yue: "你好！今日我哋一齊讀個小故事啦。",
  ja: "こんにちは！今日は一緒に短いお話を読みましょう。",
  ko: "안녕하세요! 오늘은 함께 짧은 이야기를 읽어 봐요.",
  en: "Hello! Today, let's read a little story together.",
  es: "¡Hola! Hoy vamos a leer juntos una pequeña historia.",
  vi: "Xin chào! Hôm nay chúng ta cùng đọc một câu chuyện nhỏ nhé.",
  de: "Hallo! Heute lesen wir zusammen eine kleine Geschichte.",
  it: "Ciao! Oggi leggiamo insieme una piccola storia.",
};
export const PREVIEW_LINE = PREVIEW_LINES[String(EDITION.target)] ?? PREVIEW_LINES.zh;

/**
 * "Nghe thử" / 🔊 Preview: the voice settings exactly as sentences will sound (speed, pitch included).
 * `override` previews another voice (the 🔊 next to each voice) without changing the setting. The
 * decoded preview is kept, so a second press starts at once.
 */
export async function previewVoice(override?: Partial<UserSettings["voice"]>): Promise<"provider" | "device"> {
  const base = useSettings.getState().settings;
  const settings = override ? { ...base, voice: { ...base.voice, ...override } } : base;
  stopSpeaking();
  const gen = generation;
  const device = () => {
    if (gen !== generation || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const v = preparedDeviceVoice(settings.voice);
    if (!v && !deviceDefaultVoiceOk()) return;
    const u = new SpeechSynthesisUtterance(PREVIEW_LINE);
    u.lang = EDITION.locale;
    u.rate = deviceRate(settings.voice.speed, settings.voice);
    u.pitch = devicePitch(settings.voice.pitch, settings.voice);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };
  if (settings.ttsEngine === "device") {
    device();
    return "device";
  }
  const e = getAudioEngine();
  const play = (buf: AudioBuffer) => {
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(e.voice);
    src.onended = () => {
      if (current === src) current = null;
    };
    current = src;
    src.start();
  };
  const req = { text: PREVIEW_LINE, voice: settings.voice };
  const hot = peekDecodedSentence(req);
  if (e.ctx.state !== "running") void e.resume().catch(() => undefined);
  if (hot) {
    play(hot.buffer);
    return "provider";
  }
  try {
    const { buffer } = await getDecodedSentence(req, e.ctx);
    if (gen !== generation) return "provider";
    await e.resume();
    play(buffer);
    return "provider";
  } catch {
    device();
    return "device";
  }
}

/** Decode the preview of every voice in idle time, so each 🔊 in the voice list answers at once. */
export function prefetchVoicePreviews(ids: string[]) {
  const { settings } = useSettings.getState();
  if (settings.ttsEngine === "device" || typeof window === "undefined") return;
  try {
    const ctx = getAudioEngine().ctx;
    prefetchSentences(
      ids.map((personality) => ({ text: PREVIEW_LINE, voice: { ...settings.voice, personality: personality as UserSettings["voice"]["personality"] } })),
      ctx,
    );
  } catch {
    /* no Web Audio */
  }
}
