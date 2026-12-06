"use client";
import { getAudioEngine } from "../audio/engine";
import { sanitizeForTts } from "../nlp/text";
import { useSettings } from "../state/settings";
import { getSentenceAudio } from "./tts-client";

/** Pronounce a single word/phrase (dictionary 🔊): server zh-CN voice, device zh-CN voice as fallback. */
export async function speakWord(text: string): Promise<void> {
  const clean = sanitizeForTts(text);
  if (!clean) return;
  const { settings } = useSettings.getState();
  const device = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "zh-CN";
    u.rate = Math.min(1, settings.voice.speed);
    const v = window.speechSynthesis.getVoices().find((x) => x.lang.replace("_", "-").toLowerCase() === "zh-cn");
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
