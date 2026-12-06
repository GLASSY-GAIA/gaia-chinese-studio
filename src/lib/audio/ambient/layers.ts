import type { BuiltinSfxId, SynthTrackId } from "../../types/domain";
import type { AudioEngine } from "../engine";

/**
 * Procedural ambient layers — no audio files shipped, everything is
 * synthesized with Web Audio so it loops forever without seams.
 */

export interface AmbientLayer {
  stop(fadeMs?: number): void;
}

export type Factory = (e: AudioEngine, out: AudioNode) => AmbientLayer;

// ---------------------------------------------------------------- helpers
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function makeReverb(e: AudioEngine, seconds = 2.5, decay = 3): ConvolverNode {
  const ctx = e.ctx;
  const len = Math.floor(ctx.sampleRate * seconds);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  const c = ctx.createConvolver();
  c.buffer = ir;
  return c;
}

/** Layer output stage: fades in, fades out on stop, then cleans up. */
export function stage(e: AudioEngine, out: AudioNode, fadeInMs = 1500) {
  const g = e.ctx.createGain();
  g.gain.value = 0;
  g.connect(out);
  g.gain.setTargetAtTime(1, e.ctx.currentTime, fadeInMs / 1000 / 3);
  const cleanups: Array<() => void> = [];
  return {
    node: g,
    onStop(fn: () => void) {
      cleanups.push(fn);
    },
    stop(fadeMs = 1200) {
      const t = e.ctx.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.setTargetAtTime(0, t, fadeMs / 1000 / 3);
      setTimeout(() => {
        cleanups.forEach((f) => f());
        g.disconnect();
      }, fadeMs + 200);
    },
  };
}

function loopNoise(e: AudioEngine, kind: "white" | "pink" | "brown", dest: AudioNode) {
  const src = e.ctx.createBufferSource();
  src.buffer = e.noise(kind);
  src.loop = true;
  src.loopStart = Math.random();
  src.connect(dest);
  src.start(e.ctx.currentTime, Math.random() * 3);
  return src;
}

function lfo(e: AudioEngine, freq: number, depth: number, target: AudioParam) {
  const o = e.ctx.createOscillator();
  o.frequency.value = freq;
  const g = e.ctx.createGain();
  g.gain.value = depth;
  o.connect(g).connect(target);
  o.start();
  return o;
}

function filter(e: AudioEngine, type: BiquadFilterType, freq: number, q = 0.7) {
  const f = e.ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

/** Fire `fn` at random intervals (Poisson-ish) until stopped. */
function randomly(minMs: number, maxMs: number, fn: () => void) {
  let alive = true;
  let timer: ReturnType<typeof setTimeout>;
  const tick = () => {
    if (!alive) return;
    fn();
    timer = setTimeout(tick, minMs + Math.random() * (maxMs - minMs));
  };
  timer = setTimeout(tick, Math.random() * maxMs);
  return () => {
    alive = false;
    clearTimeout(timer);
  };
}

function noiseBurst(e: AudioEngine, dest: AudioNode, opts: { dur: number; gain: number; hp?: number; lp?: number; at?: number }) {
  const t = opts.at ?? e.ctx.currentTime;
  const src = e.ctx.createBufferSource();
  src.buffer = e.noise("white");
  const g = e.ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(opts.gain, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
  let node: AudioNode = src;
  if (opts.hp) node = node.connect(filter(e, "highpass", opts.hp));
  if (opts.lp) node = node.connect(filter(e, "lowpass", opts.lp));
  node.connect(g).connect(dest);
  src.start(t, Math.random() * 3, opts.dur + 0.05);
}

// ---------------------------------------------------------------- music
/*
 * All four tracks are ORIGINAL procedural compositions. "Ghibli-inspired" describes the mood only
 * (pastoral felt piano / music box, Lydian colour, gentle waltz); no film melody is quoted. Melodies
 * are generated live from chord tones with a seeded random walk, so they never repeat exactly.
 */

/** Small deterministic PRNG so each track has its own recognisable-but-varying phrasing. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function panned(e: AudioEngine, dest: AudioNode, pan: number) {
  const p = e.ctx.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  p.connect(dest);
  return p;
}

/** Felt piano: soft hammer, warm low-pass, register-dependent decay. */
function felt(e: AudioEngine, dest: AudioNode, n: number, t: number, vel = 0.5, pan = 0) {
  const f = midi(n);
  const out = panned(e, dest, pan);
  const lp = filter(e, "lowpass", 1400 + vel * 1800, 0.4);
  lp.connect(out);
  const env = e.ctx.createGain();
  const decay = Math.max(0.9, 3.2 - (n - 48) * 0.05);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.11 * vel, t + 0.008);
  env.gain.setTargetAtTime(0.045 * vel, t + 0.01, 0.18);
  env.gain.setTargetAtTime(0, t + 0.25, decay / 3);
  env.connect(lp);
  const parts: Array<[OscillatorType, number, number]> = [
    ["sine", 1, 1],
    ["triangle", 2, 0.16],
    ["sine", 3, 0.05],
  ];
  for (const [type, mult, g] of parts) {
    const o = e.ctx.createOscillator();
    o.type = type;
    o.frequency.value = f * mult;
    o.detune.value = (Math.random() - 0.5) * 4;
    const gg = e.ctx.createGain();
    gg.gain.value = g;
    o.connect(gg).connect(env);
    o.start(t);
    o.stop(t + 0.3 + decay * 1.6);
  }
}

/** Music-box tine: bright inharmonic partials with a long, delicate decay. */
function tine(e: AudioEngine, dest: AudioNode, n: number, t: number, vel = 0.5, pan = 0) {
  const f = midi(n);
  const out = panned(e, dest, pan);
  const parts: Array<[number, number, number]> = [
    [1, 1, 2.6],
    [3.01, 0.22, 0.9],
    [5.43, 0.08, 0.35],
  ];
  for (const [mult, g, decay] of parts) {
    const o = e.ctx.createOscillator();
    o.frequency.value = f * mult;
    const env = e.ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.07 * vel * g, t + 0.003);
    env.gain.setTargetAtTime(0, t + 0.004, decay / 3);
    o.connect(env).connect(out);
    o.start(t);
    o.stop(t + decay * 1.8);
  }
}

/** Rhodes-style electric piano chord with tremolo. */
function rhodes(e: AudioEngine, dest: AudioNode, chord: number[], t: number, dur: number, vel = 0.5) {
  const lp = filter(e, "lowpass", 1500, 0.5);
  const trem = e.ctx.createGain();
  trem.gain.value = 1;
  const l = e.ctx.createOscillator();
  l.frequency.value = 4.3;
  const lg = e.ctx.createGain();
  lg.gain.value = 0.18;
  l.connect(lg).connect(trem.gain);
  l.start(t);
  l.stop(t + dur + 2);
  trem.connect(lp).connect(dest);
  chord.forEach((n, i) => {
    const env = e.ctx.createGain();
    const at = t + i * 0.014;
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.05 * vel, at + 0.012);
    env.gain.setTargetAtTime(0.025 * vel, at + 0.02, 0.3);
    env.gain.setTargetAtTime(0, at + dur, 0.35);
    env.connect(trem);
    for (const [mult, g] of [
      [1, 1],
      [2, 0.18],
      [4, 0.03],
    ] as const) {
      const o = e.ctx.createOscillator();
      o.frequency.value = midi(n) * mult;
      const gg = e.ctx.createGain();
      gg.gain.value = g;
      o.connect(gg).connect(env);
      o.start(at);
      o.stop(at + dur + 1.6);
    }
  });
}

/** Koto-like pluck: triangle with a small downward pitch bend and a fast decay. */
function pluck(e: AudioEngine, dest: AudioNode, n: number, t: number, vel = 0.5, pan = 0) {
  const out = panned(e, dest, pan);
  const bp = filter(e, "bandpass", midi(n) * 2.2, 0.9);
  const o = e.ctx.createOscillator();
  o.type = "triangle";
  o.frequency.setValueAtTime(midi(n) * 1.012, t);
  o.frequency.exponentialRampToValueAtTime(midi(n), t + 0.09);
  const env = e.ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(0.12 * vel, t + 0.004);
  env.gain.setTargetAtTime(0, t + 0.005, 0.35);
  o.connect(bp).connect(env).connect(out);
  const dry = e.ctx.createGain();
  dry.gain.value = 0.35;
  o.connect(dry).connect(env);
  o.start(t);
  o.stop(t + 1.6);
}

const kick = (e: AudioEngine, dest: AudioNode, t: number, gain = 0.35) => {
  const o = e.ctx.createOscillator();
  const g = e.ctx.createGain();
  o.frequency.setValueAtTime(110, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + 0.4);
};

interface Clock {
  e: AudioEngine;
  dest: AudioNode;
  t: number;
  step: number;
  bar: number;
  chord: number[];
  stepDur: number;
}

/** Look-ahead scheduler with a mixing bus feeding dry + stereo reverb. */
function scheduler(spec: { bpm: number; stepsPerBar: number; stepsPerBeat: number; swing: number; chords: number[][]; reverb: number; pattern: (c: Clock) => void; extra?: (e: AudioEngine, out: AudioNode) => () => void }): Factory {
  return (e, out) => {
    const st = stage(e, out, 2500);
    const rev = makeReverb(e, 3.4, 2.4);
    const revGain = e.ctx.createGain();
    revGain.gain.value = spec.reverb;
    rev.connect(revGain).connect(st.node);
    const dry = e.ctx.createGain();
    dry.gain.value = 0.85;
    dry.connect(st.node);
    const bus = e.ctx.createGain();
    bus.connect(dry);
    bus.connect(rev);
    const stepDur = 60 / spec.bpm / spec.stepsPerBeat;
    let step = 0;
    let next = e.ctx.currentTime + 0.12;
    const timer = setInterval(() => {
      while (next < e.ctx.currentTime + 0.3) {
        const bar = Math.floor(step / spec.stepsPerBar);
        const s = step % spec.stepsPerBar;
        const swing = s % 2 === 1 ? spec.swing * stepDur : 0;
        spec.pattern({ e, dest: bus, t: next + swing, step: s, bar, chord: spec.chords[bar % spec.chords.length], stepDur });
        next += stepDur;
        step++;
      }
    }, 60);
    st.onStop(() => clearInterval(timer));
    const stopExtra = spec.extra?.(e, st.node);
    if (stopExtra) st.onStop(stopExtra);
    return st;
  };
}

/** Pick a melody note near `prev` from `scale` (strong beats prefer chord tones). */
function walk(r: () => number, prev: number, scale: number[], chord: number[], strong: boolean, lo: number, hi: number) {
  const pool: number[] = [];
  for (let o = -24; o <= 24; o += 12)
    for (const d of strong ? chord.map((c) => c % 12) : scale) {
      const n = (lo - (lo % 12)) + o + d;
      if (n >= lo && n <= hi) pool.push(n);
    }
  pool.sort((a, b) => Math.abs(a - prev) - Math.abs(b - prev));
  const near = pool.slice(0, 4);
  return near[Math.floor(r() * near.length)] ?? prev;
}

const F_LYDIAN = [5, 7, 9, 11, 0, 2, 4];
const D_MAJOR_PENTA = [2, 4, 6, 9, 11];
const A_IN = [9, 10, 2, 4, 5]; // Japanese "in" colour on A (A B♭ D E F)
const C_PENTA = [0, 2, 4, 7, 9];

function crackle(e: AudioEngine, out: AudioNode) {
  const g = e.ctx.createGain();
  g.gain.value = 0.5;
  g.connect(out);
  const stop = randomly(40, 260, () => noiseBurst(e, g, { dur: 0.008, gain: 0.035 * Math.random(), hp: 2500 }));
  return () => {
    stop();
    setTimeout(() => g.disconnect(), 1500);
  };
}

const lofiDrums = (c: Clock, hatGain = 0.016) => {
  const { e, dest, t, step } = c;
  if (step === 0 || step === 5) kick(e, dest, t, 0.26);
  if (step === 4) noiseBurst(e, dest, { at: t, dur: 0.16, gain: 0.045, hp: 1300, lp: 5200 });
  if (step % 2 === 0 || Math.random() < 0.25) noiseBurst(e, dest, { at: t, dur: 0.035, gain: hatGain, hp: 7000 });
};

function ghibliPiano(): Factory {
  const r = rng(7);
  let prev = 72;
  // 3/4 waltz in F Lydian: Fmaj7 · G/F · Am7 · Em7 · Dm7 · G · Cmaj7/E · Fmaj7(#11)
  const chords = [
    [41, 53, 57, 60, 64],
    [41, 55, 59, 62, 67],
    [45, 52, 55, 60, 64],
    [40, 52, 55, 59, 62],
    [38, 50, 53, 57, 60],
    [43, 50, 55, 59, 62],
    [40, 52, 55, 59, 64],
    [41, 53, 57, 59, 64],
  ];
  return scheduler({
    bpm: 80,
    stepsPerBar: 6,
    stepsPerBeat: 2,
    swing: 0.04,
    reverb: 0.45,
    chords,
    pattern: ({ e, dest, t, step, chord, bar }) => {
      // Left hand: low root, then a rolling broken chord.
      const lh = [chord[0], chord[2], chord[3], chord[4], chord[3], chord[2]];
      felt(e, dest, step === 0 ? chord[0] : lh[step], t, step === 0 ? 0.55 : 0.32, -0.25);
      // Right hand: phrase of 2 bars, rests at the end of every 4th bar to breathe.
      const resting = bar % 4 === 3 && step >= 3;
      const onBeat = step % 2 === 0;
      if (!resting && (onBeat ? r() < 0.8 : r() < 0.28)) {
        prev = walk(r, prev, F_LYDIAN, chord, onBeat, 67, 86);
        felt(e, dest, prev, t, onBeat ? 0.55 : 0.4, 0.25);
      }
    },
  });
}

function ghibliMusicBox(): Factory {
  const r = rng(23);
  let prev = 81;
  // Dmaj7 · Bm7 · Gmaj7 · A(sus4) — slow dusk tempo, music-box ostinato over a soft pad of tines.
  const chords = [
    [62, 66, 69, 73],
    [59, 62, 66, 69],
    [55, 59, 62, 66],
    [57, 62, 64, 69],
  ];
  return scheduler({
    bpm: 64,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0,
    reverb: 0.6,
    chords,
    pattern: ({ e, dest, t, step, chord, bar }) => {
      const up = [0, 1, 2, 3, 2, 1, 2, 3];
      const jitter = (r() - 0.5) * 0.012;
      tine(e, dest, chord[up[step]] + 12, t + jitter, 0.35, (step % 2 ? 0.3 : -0.3));
      if (step === 0) tine(e, dest, chord[0] - 12, t, 0.45, 0);
      if ((step === 0 || step === 4 || (step === 6 && r() < 0.4)) && !(bar % 4 === 3 && step > 2)) {
        prev = walk(r, prev, D_MAJOR_PENTA, chord, step !== 6, 74, 93);
        tine(e, dest, prev, t + 0.01, 0.7, 0.1);
      }
    },
  });
}

function rainyLofi(): Factory {
  const r = rng(41);
  let prev = 72;
  // Fmaj9 · Em7 · Dm9 · Cmaj9
  const chords = [
    [53, 57, 60, 64, 67],
    [52, 55, 59, 62],
    [50, 53, 57, 60, 64],
    [48, 52, 55, 59, 62],
  ];
  return scheduler({
    bpm: 70,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0.2,
    reverb: 0.3,
    chords,
    pattern: (c) => {
      const { e, dest, t, step, chord, stepDur } = c;
      if (step === 0) rhodes(e, dest, chord, t, stepDur * 6, 0.55);
      if (step === 6 && r() < 0.5) rhodes(e, dest, chord.slice(1), t, stepDur * 1.5, 0.35);
      if (step === 0 || step === 4) felt(e, dest, chord[0] - 12, t, step === 0 ? 0.6 : 0.4, 0);
      lofiDrums(c);
      if (r() < 0.16) {
        prev = walk(r, prev, C_PENTA, chord, step % 2 === 0, 67, 84);
        felt(e, dest, prev, t, 0.35, 0.2);
      }
    },
    extra: crackle,
  });
}

function kyotoLofi(): Factory {
  const r = rng(77);
  let prev = 69;
  // Am9 · Fmaj7 · G6 · Em7, koto-like plucks in an "in" colour, wood block accents.
  const chords = [
    [45, 55, 59, 60, 64],
    [41, 53, 57, 60, 64],
    [43, 55, 59, 62, 64],
    [40, 52, 55, 59, 62],
  ];
  return scheduler({
    bpm: 78,
    stepsPerBar: 8,
    stepsPerBeat: 2,
    swing: 0.16,
    reverb: 0.35,
    chords,
    pattern: (c) => {
      const { e, dest, t, step, chord, stepDur, bar } = c;
      if (step === 0) rhodes(e, dest, chord.slice(1), t, stepDur * 7, 0.45);
      if (step === 0 || step === 3) felt(e, dest, chord[0] - 12, t, 0.5, 0);
      lofiDrums(c, 0.012);
      if (step === 7 && r() < 0.3) {
        const o = e.ctx.createOscillator();
        const g = e.ctx.createGain();
        o.frequency.value = 820;
        g.gain.setValueAtTime(0.06, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        o.connect(g).connect(dest);
        o.start(t);
        o.stop(t + 0.08);
      }
      const phrase = bar % 2 === 0;
      if (phrase && (step % 2 === 0 ? r() < 0.55 : r() < 0.2)) {
        prev = walk(r, prev, A_IN, chord, false, 62, 81);
        pluck(e, dest, prev, t, 0.6, 0.35);
        if (r() < 0.2) pluck(e, dest, prev + 12, t + stepDur * 0.5, 0.35, 0.4);
      }
    },
  });
}

// ---------------------------------------------------------------- stand-in pieces for the 19 BGM entries
/*
 * When the learner hasn't loaded her own soundtrack files, each of the 19 list entries still plays:
 * an ORIGINAL music-box / felt-piano piece in a broadly similar mood (tempo, metre, brightness). The
 * harmony is a generic diatonic progression and the melody is a seeded random walk over the mode, so
 * nothing is transcribed or arranged from any film score.
 */
const IONIAN = [0, 2, 4, 5, 7, 9, 11];
const LYDIAN = [0, 2, 4, 6, 7, 9, 11];
const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const AEOLIAN = [0, 2, 3, 5, 7, 8, 10];
const MIXOLYDIAN = [0, 2, 4, 5, 7, 9, 10];

interface Mood {
  /** Pitch class of the tonic (0 = C). */
  key: number;
  mode: number[];
  /** Scale degrees (0-based) of the 8-bar progression. */
  prog: number[];
  bpm: number;
  meter: 3 | 4;
  voice: "felt" | "tine" | "pluck" | "duo";
  accomp: "waltz" | "arp" | "pulse" | "drone";
  /** Melody note probability on a beat. */
  density: number;
  reverb: number;
  /** Top of the melody range (MIDI). */
  hi: number;
}

export const MOODS: Mood[] = [
  { key: 2, mode: IONIAN, prog: [0, 3, 4, 0, 5, 1, 4, 4], bpm: 96, meter: 3, voice: "duo", accomp: "waltz", density: 0.7, reverb: 0.4, hi: 88 },
  { key: 9, mode: AEOLIAN, prog: [0, 5, 2, 6, 0, 3, 4, 4], bpm: 58, meter: 4, voice: "felt", accomp: "drone", density: 0.5, reverb: 0.6, hi: 81 },
  { key: 4, mode: DORIAN, prog: [0, 3, 0, 6, 0, 3, 5, 4], bpm: 72, meter: 4, voice: "tine", accomp: "arp", density: 0.45, reverb: 0.55, hi: 88 },
  { key: 3, mode: IONIAN, prog: [1, 4, 0, 5, 1, 4, 2, 5], bpm: 76, meter: 4, voice: "felt", accomp: "pulse", density: 0.55, reverb: 0.35, hi: 84 },
  { key: 5, mode: IONIAN, prog: [0, 2, 3, 4, 0, 5, 3, 4], bpm: 84, meter: 4, voice: "felt", accomp: "arp", density: 0.5, reverb: 0.45, hi: 84 },
  { key: 0, mode: IONIAN, prog: [0, 4, 0, 3, 0, 4, 1, 4], bpm: 112, meter: 4, voice: "duo", accomp: "pulse", density: 0.7, reverb: 0.3, hi: 86 },
  { key: 2, mode: AEOLIAN, prog: [0, 6, 5, 6, 0, 3, 6, 0], bpm: 66, meter: 3, voice: "felt", accomp: "waltz", density: 0.45, reverb: 0.65, hi: 86 },
  { key: 7, mode: LYDIAN, prog: [0, 1, 0, 1, 5, 4, 3, 4], bpm: 88, meter: 3, voice: "tine", accomp: "waltz", density: 0.6, reverb: 0.55, hi: 91 },
  { key: 10, mode: IONIAN, prog: [0, 3, 5, 4, 0, 3, 1, 4], bpm: 70, meter: 3, voice: "felt", accomp: "waltz", density: 0.5, reverb: 0.5, hi: 84 },
  { key: 1, mode: IONIAN, prog: [3, 4, 2, 5, 1, 4, 0, 0], bpm: 74, meter: 4, voice: "felt", accomp: "arp", density: 0.55, reverb: 0.45, hi: 85 },
  { key: 9, mode: IONIAN, prog: [0, 4, 5, 3, 0, 4, 3, 4], bpm: 100, meter: 4, voice: "pluck", accomp: "pulse", density: 0.6, reverb: 0.3, hi: 86 },
  { key: 5, mode: MIXOLYDIAN, prog: [0, 6, 3, 0, 0, 6, 4, 4], bpm: 118, meter: 4, voice: "duo", accomp: "pulse", density: 0.65, reverb: 0.3, hi: 88 },
  { key: 7, mode: IONIAN, prog: [0, 3, 4, 0, 5, 3, 1, 4], bpm: 108, meter: 4, voice: "tine", accomp: "pulse", density: 0.6, reverb: 0.35, hi: 89 },
  { key: 4, mode: AEOLIAN, prog: [0, 3, 6, 2, 5, 3, 4, 4], bpm: 62, meter: 4, voice: "pluck", accomp: "drone", density: 0.5, reverb: 0.6, hi: 83 },
  { key: 6, mode: DORIAN, prog: [0, 3, 0, 3, 5, 6, 4, 4], bpm: 80, meter: 3, voice: "tine", accomp: "arp", density: 0.5, reverb: 0.55, hi: 90 },
  { key: 8, mode: IONIAN, prog: [0, 3, 4, 0, 5, 3, 4, 0], bpm: 124, meter: 4, voice: "duo", accomp: "pulse", density: 0.7, reverb: 0.3, hi: 88 },
  { key: 11, mode: AEOLIAN, prog: [0, 0, 5, 5, 3, 3, 4, 4], bpm: 52, meter: 3, voice: "tine", accomp: "drone", density: 0.35, reverb: 0.7, hi: 86 },
  { key: 1, mode: AEOLIAN, prog: [0, 3, 6, 2, 5, 3, 4, 4], bpm: 92, meter: 3, voice: "felt", accomp: "waltz", density: 0.6, reverb: 0.45, hi: 86 },
  { key: 4, mode: IONIAN, prog: [0, 5, 3, 4, 0, 5, 1, 4], bpm: 66, meter: 4, voice: "felt", accomp: "arp", density: 0.45, reverb: 0.55, hi: 86 },
];

/** Seventh chord on scale degree `d`, bass in octave 3. */
export function degreeChord(m: Mood, d: number): number[] {
  return [0, 2, 4, 6].map((k) => {
    const i = d + k;
    return 48 + m.key + m.mode[i % 7] + 12 * Math.floor(i / 7);
  });
}

/** The original stand-in piece for BGM entry `index` (wraps around for longer lists). */
export function moodPiece(index: number): Factory {
  const m = MOODS[((index % MOODS.length) + MOODS.length) % MOODS.length];
  const r = rng(1009 + index * 37);
  const scale = m.mode.map((x) => (x + m.key) % 12);
  let prev = m.hi - 9;
  const steps = m.meter * 2;
  const lead = m.voice === "duo" ? tine : m.voice === "tine" ? tine : m.voice === "pluck" ? pluck : felt;
  const back = m.voice === "tine" ? tine : felt;
  return scheduler({
    bpm: m.bpm,
    stepsPerBar: steps,
    stepsPerBeat: 2,
    swing: m.accomp === "pulse" ? 0.08 : 0.03,
    reverb: m.reverb,
    chords: m.prog.map((d) => degreeChord(m, d)),
    pattern: ({ e, dest, t, step, chord, bar }) => {
      const bass = chord[0] - 12;
      if (m.accomp === "waltz") {
        if (step === 0) felt(e, dest, bass, t, 0.5, -0.2);
        if (step === 2 || step === 4) {
          back(e, dest, chord[1], t, 0.26, -0.3);
          back(e, dest, chord[2], t + 0.01, 0.24, -0.1);
        }
      } else if (m.accomp === "arp") {
        if (step === 0) felt(e, dest, bass, t, 0.45, -0.2);
        const order = [0, 1, 2, 3, 2, 1, 2, 3];
        back(e, dest, chord[order[step % order.length]], t, 0.24, step % 2 ? 0.25 : -0.25);
      } else if (m.accomp === "pulse") {
        if (step === 0 || step === steps / 2) felt(e, dest, bass, t, 0.45, -0.1);
        if (step % 2 === 0) chord.slice(1).forEach((n, i) => felt(e, dest, n, t + i * 0.008, 0.18, -0.2 + i * 0.2));
      } else if (step === 0) {
        felt(e, dest, bass, t, 0.4, -0.2);
        felt(e, dest, bass + 7, t + 0.02, 0.28, 0.2);
        if (bar % 2 === 1) back(e, dest, chord[3], t + 0.04, 0.2, 0.3);
      }
      const resting = bar % 4 === 3 && step >= steps / 2;
      const onBeat = step % 2 === 0;
      if (!resting && r() < (onBeat ? m.density : m.density * 0.35)) {
        prev = walk(r, prev, scale, chord, onBeat, m.hi - 19, m.hi);
        lead(e, dest, prev, t, onBeat ? 0.6 : 0.42, 0.2);
      }
    },
  });
}

export const MUSIC: Record<SynthTrackId, Factory> = {
  ghibli_piano: ghibliPiano(),
  ghibli_musicbox: ghibliMusicBox(),
  rainy_lofi: rainyLofi(),
  kyoto_lofi: kyotoLofi(),
};

// ---------------------------------------------------------------- SFX
/** Procedural layers: the built-in sounds, and the fallback when a bundled file can't load. */
export const SYNTH_SFX: Partial<Record<BuiltinSfxId, Factory>> = {
  crickets: (e, out) => {
    const st = stage(e, out, 2500);
    // Night air: very soft low room tone.
    const air = e.ctx.createGain();
    air.gain.value = 0.06;
    const alp = filter(e, "lowpass", 500);
    const asrc = loopNoise(e, "brown", alp);
    alp.connect(air).connect(st.node);
    // A few crickets, each with its own pitch, rhythm and place in the stereo field.
    const crickets = [4300, 4700, 5100].map((f0, idx) => {
      const pan = e.ctx.createStereoPanner();
      pan.pan.value = [-0.6, 0.15, 0.7][idx];
      pan.connect(st.node);
      return randomly(700 + idx * 250, 1900 + idx * 400, () => {
        const pulses = 2 + Math.floor(Math.random() * 3);
        let t = e.ctx.currentTime + Math.random() * 0.05;
        const f = f0 * (0.97 + Math.random() * 0.06);
        for (let i = 0; i < pulses; i++) {
          const o = e.ctx.createOscillator();
          o.frequency.value = f;
          const am = e.ctx.createOscillator();
          am.frequency.value = 38 + Math.random() * 10;
          const amg = e.ctx.createGain();
          amg.gain.value = 0.5;
          const g = e.ctx.createGain();
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.018, t + 0.008);
          g.gain.setValueAtTime(0.018, t + 0.045);
          g.gain.linearRampToValueAtTime(0, t + 0.06);
          am.connect(amg).connect(g.gain);
          o.connect(g).connect(pan);
          o.start(t);
          am.start(t);
          o.stop(t + 0.07);
          am.stop(t + 0.07);
          t += 0.085;
        }
      });
    });
    st.onStop(() => {
      asrc.stop();
      crickets.forEach((c) => c());
    });
    return st;
  },

  rain: (e, out) => {
    const st = stage(e, out);
    const hiss = filter(e, "lowpass", 5500);
    const hp = filter(e, "highpass", 500);
    const g = e.ctx.createGain();
    g.gain.value = 0.55;
    const s1 = loopNoise(e, "pink", hp);
    hp.connect(hiss).connect(g).connect(st.node);
    const rumbleG = e.ctx.createGain();
    rumbleG.gain.value = 0.25;
    const lp = filter(e, "lowpass", 300);
    const s2 = loopNoise(e, "brown", lp);
    lp.connect(rumbleG).connect(st.node);
    const stopDrops = randomly(30, 160, () =>
      noiseBurst(e, st.node, { dur: 0.012 + Math.random() * 0.02, gain: 0.05 + Math.random() * 0.08, hp: 2000 + Math.random() * 3000, lp: 9000 }),
    );
    st.onStop(() => {
      stopDrops();
      s1.stop();
      s2.stop();
    });
    return st;
  },

  cafe: (e, out) => {
    const st = stage(e, out);
    // murmur of voices: several band-passed noise "speakers" with syllabic amplitude modulation
    const speakers = [380, 620, 900, 1250].map((f, i) => {
      const bp = filter(e, "bandpass", f, 3);
      const g = e.ctx.createGain();
      g.gain.value = 0.12;
      const src = loopNoise(e, "pink", bp);
      bp.connect(g).connect(st.node);
      const mod = lfo(e, 3 + i * 0.7, 0.1, g.gain);
      const drift = lfo(e, 0.05 + i * 0.02, f * 0.25, bp.frequency);
      return () => {
        src.stop();
        mod.stop();
        drift.stop();
      };
    });
    const room = e.ctx.createGain();
    room.gain.value = 0.15;
    const roomLp = filter(e, "lowpass", 400);
    const roomSrc = loopNoise(e, "brown", roomLp);
    roomLp.connect(room).connect(st.node);
    const clinks = randomly(2500, 9000, () => {
      const t = e.ctx.currentTime;
      [2600, 3900, 5200].forEach((f) => {
        const o = e.ctx.createOscillator();
        o.frequency.value = f * (0.95 + Math.random() * 0.1);
        const g = e.ctx.createGain();
        g.gain.setValueAtTime(0.03, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(g).connect(st.node);
        o.start(t);
        o.stop(t + 0.55);
      });
    });
    const steam = randomly(18000, 40000, () => {
      const t = e.ctx.currentTime;
      const src = e.ctx.createBufferSource();
      src.buffer = e.noise("white");
      const hp = filter(e, "highpass", 3000);
      const g = e.ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.8);
      g.gain.setValueAtTime(0.06, t + 3);
      g.gain.linearRampToValueAtTime(0, t + 4.5);
      src.connect(hp).connect(g).connect(st.node);
      src.start(t, 0, 4.6);
    });
    st.onStop(() => {
      speakers.forEach((s) => s());
      roomSrc.stop();
      clinks();
      steam();
    });
    return st;
  },

  forest: (e, out) => {
    const st = stage(e, out);
    // Wind through leaves
    const bp = filter(e, "bandpass", 500, 0.8);
    const wg = e.ctx.createGain();
    wg.gain.value = 0.2;
    const wind = loopNoise(e, "pink", bp);
    bp.connect(wg).connect(st.node);
    const sweep = lfo(e, 0.07, 250, bp.frequency);
    const swell = lfo(e, 0.11, 0.08, wg.gain);
    // Stream: babbling band of noise with fast irregular amplitude movement + bubbles
    const sbp = filter(e, "bandpass", 2100, 0.6);
    const shp = filter(e, "highpass", 500);
    const sg = e.ctx.createGain();
    sg.gain.value = 0.18;
    const water = loopNoise(e, "white", shp);
    shp.connect(sbp).connect(sg).connect(st.node);
    const babble = [7.3, 11.1, 4.2].map((f, i) => lfo(e, f, 0.035 - i * 0.008, sg.gain));
    const bubbles = randomly(120, 900, () => {
      const t = e.ctx.currentTime;
      const o = e.ctx.createOscillator();
      const g = e.ctx.createGain();
      const f0 = 350 + Math.random() * 500;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f0 * 2.4, t + 0.05);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.018, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g).connect(st.node);
      o.start(t);
      o.stop(t + 0.07);
    });
    const birds = randomly(1400, 5200, () => {
      const t0 = e.ctx.currentTime;
      const base = 2500 + Math.random() * 2500;
      const chirps = 1 + Math.floor(Math.random() * 4);
      const pan = e.ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.6 - 0.8;
      pan.connect(st.node);
      for (let i = 0; i < chirps; i++) {
        const t = t0 + i * (0.09 + Math.random() * 0.06);
        const o = e.ctx.createOscillator();
        o.frequency.setValueAtTime(base, t);
        o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * 0.5), t + 0.04);
        o.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.08);
        const g = e.ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.03, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        o.connect(g).connect(pan);
        o.start(t);
        o.stop(t + 0.1);
      }
      setTimeout(() => pan.disconnect(), 2000);
    });
    st.onStop(() => {
      wind.stop();
      water.stop();
      sweep.stop();
      swell.stop();
      babble.forEach((b) => b.stop());
      bubbles();
      birds();
    });
    return st;
  },

  ocean: (e, out) => {
    const st = stage(e, out, 3000);
    const lp = filter(e, "lowpass", 700);
    const g = e.ctx.createGain();
    g.gain.value = 0.35;
    const src = loopNoise(e, "pink", lp);
    lp.connect(g).connect(st.node);
    // waves: slow swell of gain + filter opening
    const swell = lfo(e, 0.09, 0.3, g.gain);
    const open = lfo(e, 0.09, 600, lp.frequency);
    const deep = e.ctx.createGain();
    deep.gain.value = 0.3;
    const b = loopNoise(e, "brown", deep);
    deep.connect(st.node);
    st.onStop(() => {
      src.stop();
      swell.stop();
      open.stop();
      b.stop();
    });
    return st;
  },

  fireplace: (e, out) => {
    const st = stage(e, out);
    const lp = filter(e, "lowpass", 600);
    const g = e.ctx.createGain();
    g.gain.value = 0.4;
    const src = loopNoise(e, "brown", lp);
    lp.connect(g).connect(st.node);
    const flicker = lfo(e, 0.6, 0.1, g.gain);
    const crackle = randomly(25, 450, () => {
      const big = Math.random() < 0.08;
      noiseBurst(e, st.node, { dur: big ? 0.04 : 0.006 + Math.random() * 0.01, gain: big ? 0.25 : 0.06 + Math.random() * 0.1, hp: big ? 800 : 1500 });
    });
    st.onStop(() => {
      src.stop();
      flicker.stop();
      crackle();
    });
    return st;
  },

  pages: (e, out) => {
    const st = stage(e, out, 800);
    // Quiet room tone
    const room = e.ctx.createGain();
    room.gain.value = 0.05;
    const rlp = filter(e, "lowpass", 350);
    const rsrc = loopNoise(e, "brown", rlp);
    rlp.connect(room).connect(st.node);
    const flip = randomly(9000, 24000, () => {
      const t = e.ctx.currentTime;
      const src = e.ctx.createBufferSource();
      src.buffer = e.noise("white");
      const bp = filter(e, "bandpass", 1200, 0.9);
      bp.frequency.setValueAtTime(900, t);
      bp.frequency.exponentialRampToValueAtTime(3800, t + 0.32);
      const g = e.ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.12);
      g.gain.linearRampToValueAtTime(0.03, t + 0.3);
      g.gain.linearRampToValueAtTime(0, t + 0.42);
      src.connect(bp).connect(g).connect(st.node);
      src.start(t, Math.random() * 3, 0.45);
    });
    const typing = randomly(2500, 8000, () => {
      const n = 4 + Math.floor(Math.random() * 10);
      let t = e.ctx.currentTime;
      for (let i = 0; i < n; i++) {
        noiseBurst(e, st.node, { at: t, dur: 0.012, gain: 0.05 + Math.random() * 0.04, hp: 1800, lp: 6000 });
        const o = e.ctx.createOscillator();
        const g = e.ctx.createGain();
        o.frequency.value = 170 + Math.random() * 40;
        g.gain.setValueAtTime(0.03, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
        o.connect(g).connect(st.node);
        o.start(t);
        o.stop(t + 0.03);
        t += 0.09 + Math.random() * 0.1;
      }
    });
    st.onStop(() => {
      rsrc.stop();
      flip();
      typing();
    });
    return st;
  },
};

export const MUSIC_LABELS: Record<SynthTrackId, { vi: string; emoji: string }> = {
  ghibli_piano: { vi: "Piano đồng quê", emoji: "🎹" },
  ghibli_musicbox: { vi: "Hộp nhạc hoàng hôn", emoji: "🎐" },
  rainy_lofi: { vi: "Lofi đêm mưa", emoji: "🌧" },
  kyoto_lofi: { vi: "Lofi sân vườn", emoji: "⛩" },
};
