"use client";
import { EDITION } from "@/config/appEdition";
import { NPC_WORD } from "@/data/story/scenes";
import { getAudioEngine } from "@/lib/audio/engine";
import { getSentenceAudio } from "@/lib/services/tts-client";
import { stopSpeaking } from "@/lib/services/speak-word";
import { useSettings } from "@/lib/state/settings";
import type { NpcId } from "@/types/story";

/*
 * NPC voices: each character speaks with its own zh-CN neural persona through /api/tts (cached in
 * IndexedDB like every sentence), at the level's rate (HSK 6–9 speak a touch faster, 1.05×).
 * Falls back to the device's zh-CN voice when the server can't answer.
 */

let current: AudioBufferSourceNode | null = null;
let gen = 0;

export function stopNpc() {
  gen++;
  try {
    current?.stop();
  } catch {
    /* already stopped */
  }
  current = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** Speak an NPC line; resolves when it has finished (or failed). */
export async function speakNpcLine(text: string, npc: NpcId, rate = 1): Promise<void> {
  stopNpc();
  stopSpeaking();
  const my = ++gen;
  const settings = useSettings.getState().settings;
  const voice = { ...settings.voice, personality: NPC_WORD[npc].voice, speed: Math.max(0.5, Math.min(1.5, settings.voice.speed * rate)) };
  const device = () =>
    new Promise<void>((resolve) => {
      if (my !== gen || typeof window === "undefined" || !("speechSynthesis" in window)) return resolve();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = EDITION.locale;
      u.rate = voice.speed;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });
  if (settings.ttsEngine === "device") return device();
  try {
    const audio = await getSentenceAudio({ text, voice });
    if (my !== gen) return;
    const e = getAudioEngine();
    await e.resume();
    const buf = await e.ctx.decodeAudioData(await audio.blob.arrayBuffer());
    if (my !== gen) return;
    await new Promise<void>((resolve) => {
      const src = e.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(e.voice);
      src.onended = () => {
        if (current === src) current = null;
        resolve();
      };
      current = src;
      src.start();
    });
  } catch {
    await device();
  }
}
