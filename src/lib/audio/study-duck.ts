"use client";
import { useAmbient } from "../state/ambient";
import { usePlayer } from "../state/player";
import { peekAudioEngine } from "./engine";

/**
 * Watches for Mandarin being spoken (sentence / passage playback, word audio on the voice bus,
 * the device's speech synthesis) and ducks the ambient music while it lasts. A short hangover
 * keeps the music down between sentences of one passage instead of pumping up and down.
 */
const POLL_MS = 120;
const HANGOVER_MS = 700;

let installed = false;
export function installStudyDucking(): () => void {
  if (installed || typeof window === "undefined") return () => {};
  installed = true;
  let lastVoice = 0;
  const timer = setInterval(() => {
    const e = peekAudioEngine();
    const speaking =
      usePlayer.getState().playing ||
      ("speechSynthesis" in window && window.speechSynthesis.speaking) ||
      (e != null && e.ctx.state === "running" && e.voiceLevel() > 0.004);
    const now = performance.now();
    if (speaking) lastVoice = now;
    useAmbient.getState().setDuckReason("voice", speaking || now - lastVoice < HANGOVER_MS);
  }, POLL_MS);
  return () => {
    installed = false;
    clearInterval(timer);
  };
}
