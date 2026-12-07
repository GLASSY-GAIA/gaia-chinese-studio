import { L } from "@/i18n/messages";
import type { BuiltinSfxId } from "../../types/domain";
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

export function makeReverb(e: AudioEngine, seconds = 2.5, decay = 3): ConvolverNode {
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

export function loopNoise(e: AudioEngine, kind: "white" | "pink" | "brown", dest: AudioNode) {
  const src = e.ctx.createBufferSource();
  src.buffer = e.noise(kind);
  src.loop = true;
  src.loopStart = Math.random();
  src.connect(dest);
  src.start(e.ctx.currentTime, Math.random() * 3);
  return src;
}

export function lfo(e: AudioEngine, freq: number, depth: number, target: AudioParam) {
  const o = e.ctx.createOscillator();
  o.frequency.value = freq;
  const g = e.ctx.createGain();
  g.gain.value = depth;
  o.connect(g).connect(target);
  o.start();
  return o;
}

export function filter(e: AudioEngine, type: BiquadFilterType, freq: number, q = 0.7) {
  const f = e.ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

/** Fire `fn` at random intervals (Poisson-ish) until stopped. */
export function randomly(minMs: number, maxMs: number, fn: () => void) {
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

export function noiseBurst(e: AudioEngine, dest: AudioNode, opts: { dur: number; gain: number; hp?: number; lp?: number; at?: number }) {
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
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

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
