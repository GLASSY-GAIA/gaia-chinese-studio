"use client";
import { useRecorder } from "../state/recorder";
import { useSettings } from "../state/settings";
import { getAudioEngine } from "./engine";

/**
 * SoundEffectsEngine: short 8-bit celebration jingles (triangle waves, square-ish envelope) on the
 * engine's `ui` bus. Respects the learner's sound toggles (settings.sfxMute) and stays silent while
 * the microphone is open.
 */
export type JingleKind = "xp_gain" | "stage_up" | "streak_achieved" | "daily_goal";

const NOTE: Record<string, number> = {
  G4: 392.0,
  C5: 523.25,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  C6: 1046.5,
  E6: 1318.51,
  F6: 1396.91,
  G6: 1567.98,
};

export const JINGLES: Record<JingleKind, { notes: string[]; step: number; mute: "chimes" | "garden" }> = {
  xp_gain: { notes: ["C6", "E6", "G6"], step: 0.08, mute: "chimes" },
  stage_up: { notes: ["C5", "E5", "G5", "C6"], step: 0.11, mute: "garden" },
  streak_achieved: { notes: ["G4", "C5", "E5", "G5", "E5", "G5"], step: 0.1, mute: "chimes" },
  daily_goal: { notes: ["F5", "A5", "C6", "F6"], step: 0.12, mute: "chimes" },
};

export class SoundEffectsEngine {
  static muted(kind: JingleKind): boolean {
    return Boolean(useSettings.getState().settings.sfxMute[JINGLES[kind].mute]);
  }

  static play(kind: JingleKind) {
    if (typeof window === "undefined" || SoundEffectsEngine.muted(kind)) return;
    if (useRecorder.getState().recording) return;
    try {
      const eng = getAudioEngine();
      void eng.resume();
      const ctx = eng.ctx;
      const { notes, step } = JINGLES[kind];
      const t0 = ctx.currentTime + 0.02;
      notes.forEach((n, i) => {
        const at = t0 + i * step;
        const last = i === notes.length - 1;
        const dur = last ? step * 2.6 : step * 0.92;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(NOTE[n], at);
        env.gain.setValueAtTime(0, at);
        env.gain.linearRampToValueAtTime(0.2, at + 0.005);
        env.gain.setValueAtTime(0.2, at + dur * 0.6);
        env.gain.linearRampToValueAtTime(0, at + dur);
        osc.connect(env).connect(eng.ui);
        osc.start(at);
        osc.stop(at + dur + 0.02);
      });
    } catch {
      // Audio is a nicety; never break the UI over it.
    }
  }
}
