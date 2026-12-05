import type { MusicTrackId, SfxTrackId } from "../../types/domain";
import type { AudioEngine } from "../engine";

/**
 * Procedural ambient layers — no audio files shipped, everything is
 * synthesized with Web Audio so it loops forever without seams.
 */

export interface AmbientLayer {
  stop(fadeMs?: number): void;
}

type Factory = (e: AudioEngine, out: AudioNode) => AmbientLayer;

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
function stage(e: AudioEngine, out: AudioNode, fadeInMs = 1500) {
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
interface Voice {
  type: OscillatorType;
  detune?: number;
  gain: number;
}

function note(
  e: AudioEngine,
  dest: AudioNode,
  freq: number,
  t: number,
  dur: number,
  opts: { voices: Voice[]; attack: number; release: number; lp?: number; gain: number },
) {
  const env = e.ctx.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(opts.gain, t + opts.attack);
  env.gain.setTargetAtTime(0, t + Math.max(opts.attack, dur), opts.release / 3);
  let out: AudioNode = env;
  if (opts.lp) {
    const f = filter(e, "lowpass", opts.lp);
    env.connect(f);
    out = f;
  }
  out.connect(dest);
  for (const v of opts.voices) {
    const o = e.ctx.createOscillator();
    o.type = v.type;
    o.frequency.value = freq;
    o.detune.value = v.detune ?? 0;
    const g = e.ctx.createGain();
    g.gain.value = v.gain;
    o.connect(g).connect(env);
    o.start(t);
    o.stop(t + dur + opts.release * 2 + 0.1);
  }
}

interface MusicSpec {
  bpm: number;
  swing: number;
  chords: number[][]; // midi notes, one chord per bar
  bass?: number[]; // root per bar
  pattern: (ctx: { e: AudioEngine; dest: AudioNode; rev: AudioNode; t: number; step: number; bar: number; chord: number[]; beat: number }) => void;
}

function sequencer(spec: MusicSpec): Factory {
  return (e, out) => {
    const st = stage(e, out, 2500);
    const rev = makeReverb(e, 3, 2.5);
    const revGain = e.ctx.createGain();
    revGain.gain.value = 0.35;
    rev.connect(revGain).connect(st.node);
    const dry = e.ctx.createGain();
    dry.gain.value = 0.8;
    dry.connect(st.node);
    const bus = e.ctx.createGain();
    bus.connect(dry);
    bus.connect(rev);

    const stepDur = 60 / spec.bpm / 2; // 8th notes
    let step = 0;
    let nextTime = e.ctx.currentTime + 0.1;
    const timer = setInterval(() => {
      while (nextTime < e.ctx.currentTime + 0.25) {
        const bar = Math.floor(step / 8);
        const chord = spec.chords[bar % spec.chords.length];
        const swing = step % 2 === 1 ? spec.swing * stepDur : 0;
        spec.pattern({ e, dest: bus, rev, t: nextTime + swing, step: step % 8, bar, chord, beat: stepDur * 2 });
        nextTime += stepDur;
        step++;
      }
    }, 50);
    st.onStop(() => clearInterval(timer));
    return st;
  };
}

const keys = (e: AudioEngine, dest: AudioNode, chord: number[], t: number, dur: number, gain = 0.05, lp = 1800) =>
  chord.forEach((n, i) =>
    note(e, dest, midi(n), t + i * 0.012, dur, {
      voices: [{ type: "sine", gain: 1 }, { type: "triangle", detune: 6, gain: 0.35 }],
      attack: 0.01,
      release: 0.9,
      lp,
      gain,
    }),
  );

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

const PENTA = [0, 2, 4, 7, 9];

export const MUSIC: Record<MusicTrackId, Factory> = {
  rainy_lofi: (e, out) => {
    const inner = sequencer({
      bpm: 72,
      swing: 0.18,
      chords: [
        [53, 57, 60, 64], // Fmaj7
        [52, 55, 59, 62], // Em7
        [50, 53, 57, 60], // Dm7
        [48, 52, 55, 59], // Cmaj7
      ],
      pattern: ({ e, dest, t, step, chord, beat }) => {
        if (step === 0) keys(e, dest, chord, t, beat * 3.5, 0.045, 1400);
        if (step === 5 && Math.random() < 0.5) keys(e, dest, chord.slice(1), t, beat, 0.03, 1400);
        if (step === 0 || step === 5) kick(e, dest, t, 0.28);
        if (step === 2 || step === 6) noiseBurst(e, dest, { at: t, dur: 0.18, gain: 0.05, hp: 1200, lp: 5000 });
        if (step % 2 === 1) noiseBurst(e, dest, { at: t, dur: 0.04, gain: 0.018, hp: 7000 });
        if (Math.random() < 0.18) {
          const n = 72 + PENTA[Math.floor(Math.random() * 5)] + (Math.random() < 0.3 ? 12 : 0) - 7;
          note(e, dest, midi(n), t, beat * 0.9, { voices: [{ type: "sine", gain: 1 }], attack: 0.01, release: 0.6, gain: 0.035 });
        }
      },
    })(e, out);
    // vinyl crackle
    const crackleOut = e.ctx.createGain();
    crackleOut.gain.value = 0.6;
    crackleOut.connect(out);
    const stopCrackle = randomly(40, 260, () => noiseBurst(e, crackleOut, { dur: 0.008, gain: 0.04 * Math.random(), hp: 2500 }));
    return {
      stop(ms) {
        stopCrackle();
        setTimeout(() => crackleOut.disconnect(), (ms ?? 1200) + 200);
        inner.stop(ms);
      },
    };
  },

  sunny_morning: sequencer({
    bpm: 96,
    swing: 0.05,
    chords: [
      [60, 64, 67, 72], // C
      [55, 59, 62, 67], // G
      [57, 60, 64, 69], // Am
      [53, 57, 60, 65], // F
    ],
    pattern: ({ e, dest, t, step, chord, beat }) => {
      const n = chord[[0, 1, 2, 3, 2, 1, 2, 3][step]] + 12;
      note(e, dest, midi(n), t, beat * 0.4, {
        voices: [{ type: "triangle", gain: 1 }, { type: "sine", detune: 1200, gain: 0.2 }],
        attack: 0.005,
        release: 0.35,
        gain: 0.05,
        lp: 3500,
      });
      if (step === 0) note(e, dest, midi(chord[0] - 12), t, beat * 3.5, { voices: [{ type: "sine", gain: 1 }], attack: 0.02, release: 0.5, gain: 0.08 });
      if (step % 2 === 1) noiseBurst(e, dest, { at: t, dur: 0.05, gain: 0.02, hp: 5000 });
    },
  }),

  coffee_shop: sequencer({
    bpm: 84,
    swing: 0.3,
    chords: [
      [50, 53, 57, 60, 64], // Dm9
      [43, 53, 57, 59, 64], // G13
      [48, 52, 55, 59, 62], // Cmaj9
      [45, 55, 58, 61, 64], // A7b9-ish
    ],
    pattern: ({ e, dest, t, step, chord, beat }) => {
      if (step === 0 || (step === 5 && Math.random() < 0.6)) keys(e, dest, chord.slice(1), t, beat * 1.6, 0.035, 2200);
      if (step % 2 === 0) {
        // walking bass
        const root = chord[0] - 12;
        const walk = [0, 3, 7, 5][step / 2];
        note(e, dest, midi(root + walk), t, beat * 0.9, { voices: [{ type: "sine", gain: 1 }, { type: "triangle", gain: 0.2 }], attack: 0.01, release: 0.2, gain: 0.12, lp: 900 });
      }
      noiseBurst(e, dest, { at: t, dur: step % 2 ? 0.08 : 0.15, gain: 0.012, hp: 3000, lp: 9000 }); // brushes
    },
  }),

  forest_dreams: sequencer({
    bpm: 56,
    swing: 0,
    chords: [
      [57, 60, 64, 69], // Am
      [53, 57, 60, 65], // F
      [48, 55, 60, 64], // C
      [55, 59, 62, 67], // G
    ],
    pattern: ({ e, dest, t, step, chord, beat }) => {
      if (step === 0)
        chord.forEach((n) =>
          note(e, dest, midi(n), t, beat * 4, {
            voices: [{ type: "sawtooth", detune: -7, gain: 0.5 }, { type: "sawtooth", detune: 7, gain: 0.5 }],
            attack: 1.2,
            release: 2,
            lp: 900,
            gain: 0.018,
          }),
        );
      if (Math.random() < 0.3) {
        const n = 81 + PENTA[Math.floor(Math.random() * 5)] - 12 * (Math.random() < 0.5 ? 1 : 0);
        note(e, dest, midi(n), t, 0.1, { voices: [{ type: "sine", gain: 1 }, { type: "sine", detune: 1902, gain: 0.15 }], attack: 0.003, release: 1.6, gain: 0.03 });
      }
    },
  }),
};

// ---------------------------------------------------------------- SFX
export const SFX: Record<SfxTrackId, Factory> = {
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
    const bp = filter(e, "bandpass", 500, 0.8);
    const wg = e.ctx.createGain();
    wg.gain.value = 0.25;
    const wind = loopNoise(e, "pink", bp);
    bp.connect(wg).connect(st.node);
    const sweep = lfo(e, 0.07, 250, bp.frequency);
    const swell = lfo(e, 0.11, 0.1, wg.gain);
    const birds = randomly(900, 4200, () => {
      const t0 = e.ctx.currentTime;
      const base = 2500 + Math.random() * 2500;
      const chirps = 1 + Math.floor(Math.random() * 4);
      const pan = e.ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.6 - 0.8;
      pan.connect(st.node);
      for (let i = 0; i < chirps; i++) {
        const t = t0 + i * (0.09 + Math.random() * 0.06);
        const o = e.ctx.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(base, t);
        o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * 0.5), t + 0.04);
        o.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.08);
        const g = e.ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        o.connect(g).connect(pan);
        o.start(t);
        o.stop(t + 0.1);
      }
      setTimeout(() => pan.disconnect(), 2000);
    });
    st.onStop(() => {
      wind.stop();
      sweep.stop();
      swell.stop();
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

  wind: (e, out) => {
    const st = stage(e, out, 2500);
    const bp = filter(e, "bandpass", 450, 1.4);
    const g = e.ctx.createGain();
    g.gain.value = 0.35;
    const src = loopNoise(e, "pink", bp);
    bp.connect(g).connect(st.node);
    const a = lfo(e, 0.05, 220, bp.frequency);
    const b = lfo(e, 0.13, 90, bp.frequency);
    const c = lfo(e, 0.08, 0.2, g.gain);
    st.onStop(() => {
      src.stop();
      a.stop();
      b.stop();
      c.stop();
    });
    return st;
  },
};

export const MUSIC_LABELS: Record<MusicTrackId, { vi: string; en: string; emoji: string }> = {
  rainy_lofi: { vi: "Lofi ngày mưa", en: "Rainy Lofi", emoji: "🌧️" },
  sunny_morning: { vi: "Sáng nắng", en: "Sunny Morning", emoji: "🌤️" },
  coffee_shop: { vi: "Quán cà phê", en: "Coffee Shop", emoji: "☕" },
  forest_dreams: { vi: "Giấc mơ rừng", en: "Forest Dreams", emoji: "🌲" },
};

export const SFX_LABELS: Record<SfxTrackId, { vi: string; en: string; emoji: string }> = {
  rain: { vi: "Mưa rơi", en: "Rain falling", emoji: "💧" },
  cafe: { vi: "Máy pha cà phê & tiếng trò chuyện", en: "Coffee machine & café chatter", emoji: "🫖" },
  forest: { vi: "Chim rừng & gió", en: "Forest birds & wind", emoji: "🐦" },
  ocean: { vi: "Sóng biển", en: "Ocean waves", emoji: "🌊" },
  fireplace: { vi: "Lửa lò sưởi", en: "Fireplace crackling", emoji: "🔥" },
  wind: { vi: "Gió nhẹ", en: "Gentle wind", emoji: "🍃" },
};
