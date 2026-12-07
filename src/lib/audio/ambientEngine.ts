import { L } from "@/i18n/messages";
import type { SynthTrackId } from "../types/domain";
import { type AmbientLayer, type Factory, filter, lfo, loopNoise, makeReverb, noiseBurst, randomly, rng, stage } from "./ambient/layers";
import type { AudioEngine } from "./engine";

/**
 * Study-grade ambient music: 12 original, procedurally performed soundscapes (no audio files, no
 * quoted melodies) mastered to sit UNDER spoken Mandarin.
 *
 *   voices ─ bus ─ warm low-pass (1850 Hz, Q 0.65) ─┬─ dry ──────────────────────────┐
 *                                                   ├─ stereo feedback delay (0.34 s,  ├─ glue compressor ─ stage
 *                                                   │   feedback 0.28, wet 0.25)      │
 *                                                   └─ short hall reverb ─────────────┘
 *   pink / brown noise beds (rain, water, breeze, hearth) at about −32 dB ───────────────┘
 *
 * Voices are rounded: sine fundamentals with a soft 2nd harmonic (≤ 0.12), 35–60 ms attacks and
 * 1.4–2.6 s velvet decays. Harmony moves slowly (58–72 BPM, maj7 / add9 / pentatonic beds), every
 * note's velocity varies ±12%, and the music is generated continuously, so there is no loop seam
 * to click. Everything above ~2 kHz is filtered away, leaving the 2.2–5 kHz speech band clear.
 */

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
const MASTER_LP = 1850;
const NOISE_BED = 0.025; // ≈ −32 dBFS

/** ±12% human velocity variation. */
const human = (r: () => number, v: number) => v * (1 + (r() - 0.5) * 0.24);

function pan(e: AudioEngine, dest: AudioNode, p: number) {
  const n = e.ctx.createStereoPanner();
  n.pan.value = Math.max(-1, Math.min(1, p));
  n.connect(dest);
  return n;
}

interface VoiceShape {
  /** Attack in seconds (0.035–0.06). */
  attack: number;
  /** Decay to silence in seconds (1.4–2.6). */
  decay: number;
  /** Extra partials: [frequency multiple, relative gain]. The 2nd harmonic stays ≤ 0.12. */
  partials: Array<[number, number]>;
  peak: number;
  /** Small downward pitch settle (plucked strings). */
  bend?: number;
}

/** One rounded note: sine fundamental + soft partials under a gentle attack and long decay. */
function voice(e: AudioEngine, dest: AudioNode, n: number, t: number, vel: number, shape: VoiceShape, p = 0) {
  const f = midi(n);
  const out = pan(e, dest, p);
  const env = e.ctx.createGain();
  const peak = shape.peak * Math.max(0.05, Math.min(1.2, vel));
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(peak, t + shape.attack);
  env.gain.setTargetAtTime(peak * 0.55, t + shape.attack, 0.25);
  env.gain.setTargetAtTime(0, t + shape.attack + 0.2, shape.decay / 4);
  env.connect(out);
  const end = t + shape.attack + shape.decay * 1.4 + 0.3;
  for (const [mult, g] of [[1, 1] as [number, number], ...shape.partials]) {
    const o = e.ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f * mult * (shape.bend ? 1 + shape.bend : 1), t);
    if (shape.bend) o.frequency.exponentialRampToValueAtTime(f * mult, t + 0.12);
    o.detune.value = (Math.random() - 0.5) * 5;
    const gg = e.ctx.createGain();
    gg.gain.value = g;
    o.connect(gg).connect(env);
    o.start(t);
    o.stop(end);
    o.onended = () => out.disconnect();
  }
}

/** Felt piano: register-dependent decay (low notes ring longer). */
const felt = (e: AudioEngine, d: AudioNode, n: number, t: number, v: number, p = 0) =>
  voice(e, d, n, t, v, { attack: 0.04, decay: Math.max(1.4, Math.min(2.6, 2.6 - (n - 50) * 0.035)), partials: [[2, 0.1], [3, 0.025]], peak: 0.085 }, p);
/** Soft celesta / music-box tine. */
const celesta = (e: AudioEngine, d: AudioNode, n: number, t: number, v: number, p = 0) =>
  voice(e, d, n, t, v, { attack: 0.035, decay: 2.2, partials: [[2, 0.06], [4, 0.025]], peak: 0.055 }, p);
/** Muted acoustic / koto pluck. */
const pluck = (e: AudioEngine, d: AudioNode, n: number, t: number, v: number, p = 0) =>
  voice(e, d, n, t, v, { attack: 0.035, decay: 1.4, partials: [[2, 0.12], [3, 0.03]], peak: 0.07, bend: 0.008 }, p);
/** Kalimba: thumb-piano warmth with a faint inharmonic shimmer. */
const kalimba = (e: AudioEngine, d: AudioNode, n: number, t: number, v: number, p = 0) =>
  voice(e, d, n, t, v, { attack: 0.035, decay: 1.8, partials: [[2, 0.08], [5.4, 0.02]], peak: 0.07 }, p);
/** Glass chime: slow-blooming inharmonic bell. */
const chime = (e: AudioEngine, d: AudioNode, n: number, t: number, v: number, p = 0) =>
  voice(e, d, n, t, v, { attack: 0.05, decay: 2.6, partials: [[2.76, 0.05], [5.4, 0.015]], peak: 0.045 }, p);

/** Warm Rhodes chord: rolled notes, soft bell partial, slow tremolo. */
function rhodes(e: AudioEngine, dest: AudioNode, chord: number[], t: number, vel: number, r: () => number) {
  const trem = e.ctx.createGain();
  trem.gain.value = 1;
  const l = e.ctx.createOscillator();
  l.frequency.value = 3.2;
  const lg = e.ctx.createGain();
  lg.gain.value = 0.08;
  l.connect(lg).connect(trem.gain);
  l.start(t);
  l.stop(t + 6);
  trem.connect(dest);
  chord.forEach((n, i) => voice(e, trem, n, t + i * 0.018, human(r, vel), { attack: 0.05, decay: 2.4, partials: [[2, 0.12], [7, 0.006]], peak: 0.045 }, (i - chord.length / 2) * 0.12));
  setTimeout(() => trem.disconnect(), (t - e.ctx.currentTime + 7) * 1000);
}

/** Sustained pad (velvet strings / cello): detuned sine pairs with slow swells. */
function pad(e: AudioEngine, dest: AudioNode, chord: number[], t: number, dur: number, gain = 0.02, cello = false) {
  for (const n of chord) {
    const env = e.ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + Math.min(2, dur * 0.4));
    env.gain.setValueAtTime(gain, t + dur);
    env.gain.linearRampToValueAtTime(0, t + dur + 2.5);
    env.connect(dest);
    for (const det of [-6, 6]) {
      const o = e.ctx.createOscillator();
      o.frequency.value = midi(n);
      o.detune.value = det;
      if (cello) {
        const vib = e.ctx.createOscillator();
        vib.frequency.value = 4.6;
        const vg = e.ctx.createGain();
        vg.gain.value = 3;
        vib.connect(vg).connect(o.detune);
        vib.start(t);
        vib.stop(t + dur + 2.7);
      }
      o.connect(env);
      o.start(t);
      o.stop(t + dur + 2.7);
      if (cello) {
        const h = e.ctx.createOscillator();
        h.frequency.value = midi(n) * 2;
        h.detune.value = det;
        const hg = e.ctx.createGain();
        hg.gain.value = 0.12;
        h.connect(hg).connect(env);
        h.start(t);
        h.stop(t + dur + 2.7);
      }
    }
  }
}

/* ------------------------------------------------------------ noise beds */

type Bed = (e: AudioEngine, out: AudioNode) => () => void;

function bed(e: AudioEngine, out: AudioNode, kind: "pink" | "brown", chain: AudioNode[], level = NOISE_BED) {
  const g = e.ctx.createGain();
  g.gain.value = level;
  g.connect(out);
  let node: AudioNode = g;
  for (const f of [...chain].reverse()) {
    f.connect(node);
    node = f;
  }
  const src = loopNoise(e, kind, node);
  return { g, stop: () => src.stop() };
}

/** Gentle window rainfall: pink noise in the mid band + sparse soft droplets. */
const rainBed: Bed = (e, out) => {
  const b = bed(e, out, "pink", [filter(e, "highpass", 380, 0.5), filter(e, "lowpass", 2600, 0.5)]);
  const drops = randomly(90, 420, () => noiseBurst(e, out, { dur: 0.03, gain: 0.006 * Math.random(), hp: 1400, lp: 3800 }));
  return () => (b.stop(), drops());
};
/** Rain on bamboo leaves: softer bed + hollow wooden taps. */
const bambooRain: Bed = (e, out) => {
  const b = bed(e, out, "pink", [filter(e, "bandpass", 900, 0.4), filter(e, "lowpass", 2200, 0.5)], NOISE_BED * 0.9);
  const taps = randomly(500, 2600, () => noiseBurst(e, out, { dur: 0.05, gain: 0.008 * (0.4 + Math.random()), hp: 700, lp: 1500 }));
  return () => (b.stop(), taps());
};
/** Slow shoreline ripples: brown noise swelling on an 11 s wave cycle. */
const ripples: Bed = (e, out) => {
  const b = bed(e, out, "brown", [filter(e, "lowpass", 650, 0.6)], NOISE_BED * 0.8);
  const o = lfo(e, 0.09, NOISE_BED * 0.6, b.g.gain);
  return () => (b.stop(), o.stop());
};
/** Airy meadow breeze: band-passed pink noise whose centre drifts. */
const breeze: Bed = (e, out) => {
  const bp = filter(e, "bandpass", 520, 0.6);
  const b = bed(e, out, "pink", [bp, filter(e, "lowpass", 1600, 0.5)], NOISE_BED * 0.9);
  const sweep = lfo(e, 0.05, 260, bp.frequency);
  const gust = lfo(e, 0.07, NOISE_BED * 0.35, b.g.gain);
  return () => (b.stop(), sweep.stop(), gust.stop());
};
/** Faint distant birdsong: short soft glides, far away. */
const birds: Bed = (e, out) => {
  const g = e.ctx.createGain();
  g.gain.value = 0.5;
  const lp = filter(e, "lowpass", 3600, 0.5);
  g.connect(lp).connect(out);
  const stop = randomly(3500, 11000, () => {
    const t = e.ctx.currentTime;
    const base = 2300 + Math.random() * 900;
    for (let k = 0; k < 2 + Math.floor(Math.random() * 3); k++) {
      const o = e.ctx.createOscillator();
      const env = e.ctx.createGain();
      const at = t + k * 0.16;
      o.frequency.setValueAtTime(base, at);
      o.frequency.exponentialRampToValueAtTime(base * (1.15 + Math.random() * 0.2), at + 0.09);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(0.0045, at + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, at + 0.12);
      o.connect(env).connect(g);
      o.start(at);
      o.stop(at + 0.14);
    }
  });
  return () => (stop(), setTimeout(() => g.disconnect(), 1500));
};
/** Hearth warmth: low brown rumble + soft wood crackle + vinyl dust. */
const hearth: Bed = (e, out) => {
  const b = bed(e, out, "brown", [filter(e, "lowpass", 320, 0.5)], NOISE_BED * 1.1);
  const crack = randomly(120, 900, () => noiseBurst(e, out, { dur: 0.012 + Math.random() * 0.02, gain: 0.008 * Math.random(), hp: 900, lp: 3200 }));
  const dust = randomly(60, 380, () => noiseBurst(e, out, { dur: 0.006, gain: 0.004 * Math.random(), hp: 1800, lp: 4200 }));
  return () => (b.stop(), crack(), dust());
};

/* ------------------------------------------------------------ the performer */

interface Beat {
  e: AudioEngine;
  /** Music bus (warm-filtered). */
  dest: AudioNode;
  t: number;
  step: number;
  bar: number;
  chord: number[];
  stepDur: number;
  r: () => number;
}

interface TrackSpec {
  seed: number;
  bpm: number;
  stepsPerBar: number;
  stepsPerBeat: number;
  swing?: number;
  chords: number[][];
  /** Reverb send (0–1). */
  hall?: number;
  play: (b: Beat) => void;
  beds?: Bed[];
}

/** The warm master chain + look-ahead scheduler + noise beds for one track. */
function track(spec: TrackSpec): Factory {
  return (e, out): AmbientLayer => {
    const st = stage(e, out, 3000);
    const glue = e.ctx.createDynamicsCompressor();
    glue.threshold.value = -26;
    glue.knee.value = 18;
    glue.ratio.value = 2.5;
    glue.attack.value = 0.03;
    glue.release.value = 0.4;
    glue.connect(st.node);

    const bus = e.ctx.createGain();
    const warm = filter(e, "lowpass", MASTER_LP, 0.65);
    bus.connect(warm);
    const dry = e.ctx.createGain();
    dry.gain.value = 0.85;
    warm.connect(dry).connect(glue);

    // Stereo ping-pong delay: 0.34 s, feedback 0.28, wet 0.25.
    const wet = e.ctx.createGain();
    wet.gain.value = 0.25;
    const merger = e.ctx.createChannelMerger(2);
    const dl = e.ctx.createDelay(1);
    const dr = e.ctx.createDelay(1);
    dl.delayTime.value = 0.34;
    dr.delayTime.value = 0.34;
    const fl = e.ctx.createGain();
    const fr = e.ctx.createGain();
    fl.gain.value = 0.28;
    fr.gain.value = 0.28;
    const darken = filter(e, "lowpass", 1400, 0.5);
    warm.connect(darken).connect(dl);
    dl.connect(fl).connect(dr);
    dr.connect(fr).connect(dl);
    dl.connect(merger, 0, 0);
    dr.connect(merger, 0, 1);
    merger.connect(wet).connect(glue);

    const hall = makeReverb(e, 3.2, 2.6);
    const hallGain = e.ctx.createGain();
    hallGain.gain.value = spec.hall ?? 0.22;
    warm.connect(hall);
    hall.connect(hallGain).connect(glue);

    const r = rng(spec.seed);
    const stepDur = 60 / spec.bpm / spec.stepsPerBeat;
    let step = 0;
    let next = e.ctx.currentTime + 0.15;
    const timer = setInterval(() => {
      while (next < e.ctx.currentTime + 0.35) {
        const bar = Math.floor(step / spec.stepsPerBar);
        const s = step % spec.stepsPerBar;
        const sw = s % 2 === 1 ? (spec.swing ?? 0) * stepDur : 0;
        spec.play({ e, dest: bus, t: next + sw, step: s, bar, chord: spec.chords[bar % spec.chords.length], stepDur, r });
        next += stepDur;
        step++;
      }
    }, 70);
    st.onStop(() => clearInterval(timer));
    for (const b of spec.beds ?? []) st.onStop(b(e, st.node));
    st.onStop(() => setTimeout(() => (glue.disconnect(), dl.disconnect(), dr.disconnect()), 4000));
    return st;
  };
}

/** Melody walk near the previous note (strong beats land on chord tones). */
function walk(r: () => number, prev: number, scale: number[], chord: number[], strong: boolean, lo: number, hi: number) {
  const pool: number[] = [];
  for (let o = -24; o <= 24; o += 12)
    for (const d of strong ? chord.map((c) => c % 12) : scale) {
      const n = lo - (lo % 12) + o + d;
      if (n >= lo && n <= hi) pool.push(n);
    }
  pool.sort((a, b) => Math.abs(a - prev) - Math.abs(b - prev));
  const near = pool.slice(0, 4);
  return near[Math.floor(r() * near.length)] ?? prev;
}

const F_LYDIAN = [5, 7, 9, 11, 0, 2, 4];
const D_PENTA = [2, 4, 6, 9, 11];
const C_PENTA = [0, 2, 4, 7, 9];
const G_PENTA = [7, 9, 11, 2, 4];
const A_IN = [9, 10, 2, 4, 5];
const EB_PENTA = [3, 5, 7, 10, 0];

// Chord beds (maj7 / add9 / sus colours).
const FMAJ_WALTZ = [
  [41, 53, 57, 60, 64],
  [43, 55, 59, 62, 67],
  [45, 52, 55, 60, 64],
  [38, 50, 53, 57, 60],
];
const D_DUSK = [
  [50, 62, 66, 69, 73],
  [47, 59, 62, 66, 69],
  [43, 55, 59, 62, 66],
  [45, 57, 62, 64, 69],
];
const TEAHOUSE = [
  [48, 55, 59, 62, 64],
  [45, 55, 60, 64, 67],
  [41, 57, 60, 64, 67],
  [43, 53, 57, 62, 64],
];
const GARDEN = [
  [45, 55, 59, 60, 64],
  [41, 53, 57, 60, 64],
  [43, 55, 59, 62, 64],
  [40, 52, 55, 59, 62],
];
const RAINY = [
  [41, 53, 57, 60, 64, 67],
  [40, 52, 55, 59, 62],
  [38, 50, 53, 57, 60, 64],
  [36, 48, 52, 55, 59, 62],
];
const EB_STAR = [
  [39, 51, 55, 58, 62],
  [44, 56, 60, 63, 67],
  [36, 48, 55, 58, 63],
  [41, 53, 56, 60, 63],
];
const G_MEADOW = [
  [43, 55, 59, 62, 69],
  [48, 55, 59, 64, 67],
  [40, 55, 59, 62, 66],
  [36, 55, 60, 62, 64],
];
const DRONE = [
  [38, 45, 50, 57, 64],
  [41, 48, 53, 57, 64],
];

export const MUSIC: Record<SynthTrackId, Factory> = {
  // ---------- Soft keys & cozy lofi
  ghibli_piano: track({
    seed: 7,
    bpm: 66,
    stepsPerBar: 6,
    stepsPerBeat: 2,
    swing: 0.03,
    chords: FMAJ_WALTZ,
    play: ({ e, dest, t, step, chord, bar, r }) => {
      const lh = [chord[0], chord[2], chord[3], chord[4], chord[3], chord[2]];
      felt(e, dest, lh[step], t, human(r, step === 0 ? 0.55 : 0.3), -0.25);
      const rest = bar % 4 === 3 && step >= 2;
      if (!rest && step % 2 === 0 && r() < 0.7) {
        prevPiano = walk(r, prevPiano, F_LYDIAN, chord, step === 0, 67, 81);
        felt(e, dest, prevPiano, t + 0.01, human(r, 0.42), 0.25);
      }
    },
  }),
  ghibli_musicbox: track({
    seed: 23,
    bpm: 60,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: D_DUSK,
    hall: 0.3,
    play: ({ e, dest, t, step, chord, stepDur, r }) => {
      if (step === 0) pad(e, dest, chord.slice(0, 4).map((n) => n - 12), t, stepDur * 8, 0.012);
      const up = [1, 2, 3, 4, 3, 2, 3, 4];
      if (step % 2 === 0 || r() < 0.4) celesta(e, dest, chord[up[step]] + 12, t, human(r, 0.32), step % 2 ? 0.3 : -0.3);
      if (step === 0 || (step === 4 && r() < 0.6)) {
        prevBox = walk(r, prevBox, D_PENTA, chord, step === 0, 74, 88);
        celesta(e, dest, prevBox, t + 0.02, human(r, 0.5), 0.1);
      }
    },
  }),
  teahouse_rhodes: track({
    seed: 31,
    bpm: 62,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0.12,
    chords: TEAHOUSE,
    play: ({ e, dest, t, step, chord, r }) => {
      if (step === 0) rhodes(e, dest, chord.slice(1), t, 0.55, r);
      if (step === 5 && r() < 0.45) rhodes(e, dest, chord.slice(2), t, 0.32, r);
      if (step === 0 || step === 4) felt(e, dest, chord[0] - (step === 0 ? 0 : -7), t, human(r, 0.38), 0);
      if (step % 2 === 0 && r() < 0.22) {
        prevTea = walk(r, prevTea, C_PENTA, chord, false, 67, 79);
        felt(e, dest, prevTea, t, human(r, 0.3), 0.3);
      }
    },
  }),
  kyoto_lofi: track({
    seed: 77,
    bpm: 70,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0.18,
    chords: GARDEN,
    play: ({ e, dest, t, step, chord, bar, r }) => {
      if (step === 0) rhodes(e, dest, chord.slice(1), t, 0.38, r);
      if (step === 0 || step === 3) felt(e, dest, chord[0], t, human(r, 0.34), 0);
      // Dusty brush on the backbeat, very low and dark.
      if (step === 4) noiseBurst(e, dest, { at: t, dur: 0.12, gain: 0.012, hp: 600, lp: 1800 });
      if (bar % 2 === 0 && (step % 2 === 0 ? r() < 0.5 : r() < 0.15)) {
        prevGarden = walk(r, prevGarden, G_PENTA, chord, false, 62, 77);
        pluck(e, dest, prevGarden, t, human(r, 0.45), 0.3);
      }
    },
  }),
  // ---------- Rain & nature
  rainy_lofi: track({
    seed: 41,
    bpm: 60,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: RAINY,
    hall: 0.32,
    beds: [rainBed],
    play: ({ e, dest, t, step, chord, r }) => {
      if (step === 0) [chord[0], chord[2], chord[3]].forEach((n, i) => felt(e, dest, n, t + i * 0.05, human(r, 0.3), -0.2 + i * 0.15));
      if (step === 4 && r() < 0.6) felt(e, dest, chord[4] ?? chord[3], t, human(r, 0.26), 0.25);
      if (step % 2 === 0 && r() < 0.15) {
        prevRain = walk(r, prevRain, C_PENTA, chord, false, 67, 79);
        felt(e, dest, prevRain, t, human(r, 0.24), 0.35);
      }
    },
  }),
  kyoto_rain: track({
    seed: 53,
    bpm: 58,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: GARDEN,
    hall: 0.3,
    beds: [bambooRain],
    play: ({ e, dest, t, step, chord, stepDur, bar, r }) => {
      if (step === 0 && bar % 2 === 0) pad(e, dest, [chord[0], chord[0] + 7], t, stepDur * 14, 0.012);
      if ((step === 0 || step === 3 || step === 6) && r() < 0.5) {
        prevKoto = walk(r, prevKoto, A_IN, chord, false, 62, 79);
        pluck(e, dest, prevKoto, t, human(r, 0.4), 0.35 - r() * 0.7);
      }
    },
  }),
  lakeside_dusk: track({
    seed: 61,
    bpm: 58,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: D_DUSK,
    hall: 0.28,
    beds: [ripples],
    play: ({ e, dest, t, step, chord, stepDur, bar, r }) => {
      if (step === 0 && bar % 2 === 0) pad(e, dest, [chord[0] - 12, chord[1] - 12, chord[2] - 12], t, stepDur * 15, 0.016, true);
      if (step === 4 && r() < 0.35) felt(e, dest, chord[3], t, human(r, 0.22), 0.2);
    },
  }),
  morning_meadow: track({
    seed: 67,
    bpm: 64,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: G_MEADOW,
    hall: 0.3,
    beds: [breeze, birds],
    play: ({ e, dest, t, step, chord, stepDur, r }) => {
      if (step === 0) pad(e, dest, chord.slice(1, 4), t, stepDur * 8, 0.011);
      if ((step === 0 || step === 5) && r() < 0.55) {
        prevMeadow = walk(r, prevMeadow, G_PENTA, chord, step === 0, 67, 81);
        felt(e, dest, prevMeadow, t, human(r, 0.3), 0.15);
      }
    },
  }),
  fireplace_vinyl: track({
    seed: 71,
    bpm: 64,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0.1,
    chords: TEAHOUSE,
    beds: [hearth],
    play: ({ e, dest, t, step, chord, r }) => {
      if (step === 0) rhodes(e, dest, chord.slice(1), t, 0.48, r);
      if (step === 0 || step === 4) felt(e, dest, chord[0], t, human(r, 0.32), 0);
      if (step === 6 && r() < 0.3) rhodes(e, dest, chord.slice(3), t, 0.26, r);
    },
  }),
  // ---------- Zen & deep focus
  starlight_kalimba: track({
    seed: 83,
    bpm: 68,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: EB_STAR,
    hall: 0.3,
    play: ({ e, dest, t, step, chord, stepDur, r }) => {
      if (step === 0) pad(e, dest, [chord[0] - 12, chord[0], chord[2]], t, stepDur * 8, 0.014);
      const figure = [0, 2, 1, 3, 2, 4, 3, 2];
      if (step % 2 === 0 || r() < 0.35) {
        const n = 63 + EB_PENTA[(figure[step] + Math.floor(r() * 2)) % EB_PENTA.length] - 3;
        kalimba(e, dest, n + (step >= 4 ? 12 : 0), t, human(r, 0.4), step % 2 ? 0.35 : -0.35);
      }
    },
  }),
  wind_chimes: track({
    seed: 89,
    bpm: 60,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    chords: DRONE,
    hall: 0.4,
    play: ({ e, dest, t, step, chord, stepDur, bar, r }) => {
      if (step === 0 && bar % 2 === 0) pad(e, dest, chord.slice(0, 3), t, stepDur * 15, 0.015);
      if (r() < 0.16) chime(e, dest, 74 + D_PENTA[Math.floor(r() * D_PENTA.length)] - 2 + (r() < 0.3 ? 12 : 0), t + r() * stepDur * 0.5, human(r, 0.45), r() * 1.4 - 0.7);
    },
  }),
  quiet_library: track({
    seed: 97,
    bpm: 58,
    stepsPerBar: 16,
    stepsPerBeat: 2,
    chords: DRONE,
    hall: 0.35,
    play: ({ e, dest, t, step, chord, stepDur }) => {
      if (step === 0) pad(e, dest, chord, t, stepDur * 15, 0.013);
    },
  }),
};

// Melody memory per track (kept between notes so lines move stepwise).
let prevPiano = 72;
let prevBox = 81;
let prevTea = 72;
let prevGarden = 69;
let prevRain = 72;
let prevKoto = 69;
let prevMeadow = 74;

export type MusicGroup = "keys" | "nature" | "zen";

export const MUSIC_GROUPS: Array<{ id: MusicGroup; label: () => string; tracks: SynthTrackId[] }> = [
  { id: "keys", label: () => L("Phím đàn & Lofi êm dịu", "Soft Keys & Cozy Lofi"), tracks: ["ghibli_piano", "ghibli_musicbox", "teahouse_rhodes", "kyoto_lofi"] },
  { id: "nature", label: () => L("Mưa & Thiên nhiên", "Rain & Nature Soundscapes"), tracks: ["rainy_lofi", "kyoto_rain", "lakeside_dusk", "morning_meadow", "fireplace_vinyl"] },
  { id: "zen", label: () => L("Thiền & Tập trung sâu", "Zen & Deep Focus"), tracks: ["starlight_kalimba", "wind_chimes", "quiet_library"] },
];

/** Localized titles (read at render time, so a workspace switch relabels them). */
export const MUSIC_LABELS: Record<SynthTrackId, { label: () => string; emoji: string }> = {
  ghibli_piano: { label: () => L("Piano đồng quê", "Countryside Felt Piano"), emoji: "🎹" },
  ghibli_musicbox: { label: () => L("Hộp nhạc hoàng hôn", "Sunset Music Box"), emoji: "🎐" },
  teahouse_rhodes: { label: () => L("Trà quán Rhodes ấm áp", "Warm Teahouse Rhodes"), emoji: "🍵" },
  kyoto_lofi: { label: () => L("Lofi sân vườn", "Garden Breeze Lofi"), emoji: "🌿" },
  rainy_lofi: { label: () => L("Lofi đêm mưa", "Rainy Night Window"), emoji: "🌧" },
  kyoto_rain: { label: () => L("Mưa rừng trúc Kyoto", "Kyoto Bamboo Rain"), emoji: "🎋" },
  lakeside_dusk: { label: () => L("Sóng hồ hoàng hôn", "Lakeside Dusk Ripples"), emoji: "🌅" },
  morning_meadow: { label: () => L("Gió sớm đồng cỏ", "Morning Meadow Breeze"), emoji: "🌾" },
  fireplace_vinyl: { label: () => L("Lò sưởi & Đĩa than", "Cozy Fireplace & Vinyl"), emoji: "🔥" },
  starlight_kalimba: { label: () => L("Kalimba đêm sao", "Starlight Kalimba"), emoji: "✨" },
  wind_chimes: { label: () => L("Chuông gió ngân nga", "Celestial Wind Chimes"), emoji: "🎐" },
  quiet_library: { label: () => L("Thư viện tĩnh lặng", "Quiet Library Drift"), emoji: "📚" },
};
