"use client";
import { stopNpc } from "./ttsEngine";

/*
 * Optional Cantonese listening (广州菜市场, HSK 7–9). Standard Mandarin stays the learning language;
 * these are flavour phrases the learner can play and read (Jyutping), never required to pass.
 * Played with the device's Cantonese voice (zh-HK / yue) through the Web Speech API when there is one.
 */

function cantoneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => /^yue/i.test(v.lang)) ?? voices.find((v) => /zh[-_]HK/i.test(v.lang)) ?? voices.find((v) => /cantonese|粵|粤/i.test(v.name)) ?? null;
}

/** Whether this device can say Cantonese. */
export function hasCantoneseVoice(): boolean {
  return cantoneseVoice() !== null;
}

/** Say a Cantonese phrase; resolves false when the device has no Cantonese voice. */
export function speakCantonese(text: string, rate = 0.9): Promise<boolean> {
  const voice = cantoneseVoice();
  if (!voice) return Promise.resolve(false);
  stopNpc();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = rate;
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}
