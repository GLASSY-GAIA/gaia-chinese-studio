"use client";
import { useRecorder } from "../state/recorder";
import { useSettings } from "../state/settings";
import { getAudioEngine } from "./engine";

/**
 * Gentle micro-delight sounds, synthesized with Web Audio (no files) on the engine's `ui` bus.
 * Each sound belongs to a category the learner can mute independently (settings.sfxMute):
 *   chimes — XP earned after a speaking take
 *   garden — Gaia World: pet reactions, planting, stage-up fanfare
 *   ui     — tiny click on garden picker buttons
 * Nothing plays while the microphone is open, so sounds never leak into a recording.
 */

export type ChimeKind = "xp" | "pet" | "plant" | "milestone" | "click";

const CATEGORY: Record<ChimeKind, "chimes" | "garden" | "ui"> = {
  xp: "chimes",
  pet: "garden",
  plant: "garden",
  milestone: "garden",
  click: "ui",
};

// Notes in Hz (pentatonic, so any overlap stays consonant).
const N = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568 };

const PATTERNS: Record<ChimeKind, Array<[freq: number, at: number, dur: number, gain: number]>> = {
  xp: [
    [N.E5, 0, 0.35, 0.16],
    [N.A5, 0.08, 0.5, 0.14],
  ],
  pet: [
    [N.G5, 0, 0.12, 0.12],
    [N.C6, 0.07, 0.18, 0.1],
  ],
  plant: [
    [N.C5, 0, 0.3, 0.14],
    [N.E5, 0.1, 0.3, 0.12],
    [N.G5, 0.2, 0.5, 0.12],
  ],
  milestone: [
    [N.C5, 0, 0.4, 0.14],
    [N.E5, 0.12, 0.4, 0.13],
    [N.G5, 0.24, 0.4, 0.13],
    [N.C6, 0.36, 0.7, 0.12],
    [N.E6, 0.52, 0.9, 0.08],
    [N.G6, 0.64, 1.1, 0.05],
  ],
  click: [[N.D5, 0, 0.06, 0.06]],
};

export function isChimeMuted(kind: ChimeKind): boolean {
  return Boolean(useSettings.getState().settings.sfxMute[CATEGORY[kind]]);
}

export function playChime(kind: ChimeKind) {
  if (typeof window === "undefined" || isChimeMuted(kind)) return;
  if (useRecorder.getState().recording) return;
  try {
    const eng = getAudioEngine();
    void eng.resume();
    const ctx = eng.ctx;
    const t0 = ctx.currentTime + 0.01;
    for (const [freq, at, dur, gain] of PATTERNS[kind]) {
      // Soft bell: sine fundamental + quiet 2.76× partial, fast attack, exponential decay.
      for (const [mult, g] of [
        [1, gain],
        [2.76, gain * 0.18],
      ] as const) {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq * mult;
        env.gain.setValueAtTime(0.0001, t0 + at);
        env.gain.exponentialRampToValueAtTime(g, t0 + at + 0.012);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
        osc.connect(env).connect(eng.ui);
        osc.start(t0 + at);
        osc.stop(t0 + at + dur + 0.05);
      }
    }
  } catch {
    // Audio is a nicety; never break the UI over it.
  }
}

/**
 * Garden click sounds (garden mute applies):
 *   plant  — airy chime + a soft high-passed rustle (~180ms)
 *   animal — the companion's two-note chirp (~200ms)
 *   egg    — a crystal tap E6 → B6 (~140ms)
 */
export function playGardenSfx(kind: "plant" | "animal" | "egg", chirp?: { notes: [number, number]; wave: OscillatorType }) {
  if (typeof window === "undefined" || isChimeMuted("pet")) return;
  if (useRecorder.getState().recording) return;
  try {
    const eng = getAudioEngine();
    void eng.resume();
    const ctx = eng.ctx;
    const t0 = ctx.currentTime + 0.01;
    const tone = (freq: number, at: number, dur: number, gain: number, wave: OscillatorType = "sine") => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = wave;
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0.0001, t0 + at);
      env.gain.exponentialRampToValueAtTime(gain, t0 + at + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
      osc.connect(env).connect(eng.ui);
      osc.start(t0 + at);
      osc.stop(t0 + at + dur + 0.03);
    };
    if (kind === "egg") {
      tone(1318.5, 0, 0.07, 0.1); // E6
      tone(1975.5, 0.06, 0.08, 0.08); // B6
      tone(1975.5 * 2.76, 0.06, 0.05, 0.012);
    } else if (kind === "animal") {
      const c = chirp ?? { notes: [783.99, 1046.5] as [number, number], wave: "triangle" as OscillatorType };
      tone(c.notes[0], 0, 0.09, 0.09, c.wave);
      tone(c.notes[1], 0.085, 0.115, 0.08, c.wave);
    } else {
      tone(1568, 0, 0.18, 0.05); // G6, airy
      tone(2349.3, 0.04, 0.14, 0.025); // D7 shimmer
      // Rustle: 180ms of white noise through a high-pass, quick fade in and out.
      const len = Math.floor(ctx.sampleRate * 0.18);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 3200;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.exponentialRampToValueAtTime(0.035, t0 + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
      src.connect(hp).connect(env).connect(eng.ui);
      src.start(t0);
      src.stop(t0 + 0.2);
    }
  } catch {
    // Audio is a nicety; never break the UI over it.
  }
}
