"use client";
import { getAudioEngine } from "../audio/engine";
import { sanitizeForTts } from "../nlp/text";
import { useSettings } from "../state/settings";
import type { UserSettings } from "../types/domain";
import { devicePitch, deviceRate, deviceVoiceFor } from "./device-voice";
import { getSentenceAudio } from "./tts-client";

/** Pronounce a single word/phrase (dictionary 🔊): server zh-CN voice, device zh-CN voice as fallback. */
export async function speakWord(text: string, override?: Partial<UserSettings["voice"]>): Promise<void> {
  const clean = sanitizeForTts(text);
  if (!clean) return;
  const base = useSettings.getState().settings;
  const settings = override ? { ...base, voice: { ...base.voice, ...override } } : base;
  const device = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "zh-CN";
    u.rate = Math.min(1, deviceRate(settings.voice.speed, settings.voice));
    u.pitch = devicePitch(settings.voice.pitch, settings.voice);
    const v = deviceVoiceFor(settings.voice);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };
  if (settings.ttsEngine === "device") return device();
  try {
    const audio = await getSentenceAudio({ text: clean, voice: { ...settings.voice, speed: Math.min(1, settings.voice.speed) } });
    const e = getAudioEngine();
    await e.resume();
    const buf = await e.ctx.decodeAudioData(await audio.blob.arrayBuffer());
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(e.voice);
    src.start();
  } catch {
    device();
  }
}

export const PREVIEW_LINE = "你好！今天我们一起读一个小故事吧。";

/** "Nghe thử": the current voice settings exactly as sentences will sound (speed, pitch included). */
export async function previewVoice(): Promise<"provider" | "device"> {
  const { settings } = useSettings.getState();
  const device = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(PREVIEW_LINE);
    u.lang = "zh-CN";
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
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(e.voice);
    src.start();
    return "provider";
  } catch {
    device();
    return "device";
  }
}
