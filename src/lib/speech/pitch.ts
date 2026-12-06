import type { Tone } from "./phonetics";

/**
 * Acoustic tone evaluation for Mandarin.
 *
 * Azure (and most commercial scorers) return one accuracy number per syllable for zh-CN and never say
 * WHICH tone the learner produced. To give Vietnamese learners "you said tone 4, not tone 2", we track
 * the fundamental frequency (F0) ourselves and classify each syllable's contour:
 *
 *   PCM ─► YIN F0 track (10 ms hop) ─► semitones vs. the speaker's own range ─► contour features
 *       ─► tone 1 (high level) · 2 (rising) · 3 (low / dipping) · 4 (falling) · null (not sure)
 *
 * Deliberately conservative: it returns null whenever the evidence is weak (short, creaky or unvoiced
 * syllables, flat-but-mid contours), because telling a learner they used the wrong tone when they
 * didn't is worse than saying nothing.
 */

export const PITCH_HOP_MS = 10;
const MIN_F0 = 70;
const MAX_F0 = 450;
const YIN_THRESHOLD = 0.15;

/** F0 in Hz per 10 ms frame, 0 where unvoiced. */
export function trackPitch(samples: Float32Array, sampleRate: number): Float32Array {
  const hop = Math.round((sampleRate * PITCH_HOP_MS) / 1000);
  const maxLag = Math.floor(sampleRate / MIN_F0);
  const minLag = Math.floor(sampleRate / MAX_F0);
  const win = maxLag + 1; // integration window ≈ one longest period
  const frames = Math.max(0, Math.floor((samples.length - win - maxLag) / hop) + 1);
  const out = new Float32Array(frames);
  const d = new Float32Array(maxLag + 1);

  // Energy gate: frames far below the take's loud frames are treated as unvoiced.
  let peak = 0;
  for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
  const gate = Math.max(0.01, peak * 0.06);

  for (let f = 0; f < frames; f++) {
    const start = f * hop;
    let rms = 0;
    for (let i = 0; i < win; i++) rms += samples[start + i] * samples[start + i];
    rms = Math.sqrt(rms / win);
    if (rms < gate) continue;

    // YIN difference function + cumulative mean normalisation.
    for (let tau = 1; tau <= maxLag; tau++) {
      let s = 0;
      for (let i = 0; i < win; i++) {
        const diff = samples[start + i] - samples[start + i + tau];
        s += diff * diff;
      }
      d[tau] = s;
    }
    let running = 0;
    let best = -1;
    d[0] = 1;
    for (let tau = 1; tau <= maxLag; tau++) {
      running += d[tau];
      d[tau] = running > 0 ? (d[tau] * tau) / running : 1;
    }
    for (let tau = minLag; tau <= maxLag; tau++) {
      if (d[tau] < YIN_THRESHOLD) {
        while (tau + 1 <= maxLag && d[tau + 1] < d[tau]) tau++;
        best = tau;
        break;
      }
    }
    if (best < 0) continue;
    // Parabolic interpolation around the minimum.
    const a = d[best - 1] ?? d[best];
    const b = d[best];
    const c = d[best + 1] ?? d[best];
    const denom = a - 2 * b + c;
    const refined = denom !== 0 ? best + (a - c) / (2 * denom) : best;
    out[f] = sampleRate / refined;
  }
  return medianSmooth(out);
}

/** 3-point median over voiced frames: removes single-frame octave jumps. */
function medianSmooth(f0: Float32Array): Float32Array {
  const out = new Float32Array(f0);
  for (let i = 1; i + 1 < f0.length; i++) {
    if (!f0[i - 1] || !f0[i] || !f0[i + 1]) continue;
    const t = [f0[i - 1], f0[i], f0[i + 1]].sort((x, y) => x - y);
    out[i] = t[1];
  }
  return out;
}

const semitones = (hz: number) => 12 * Math.log2(hz / 100);

export interface SpeakerRange {
  /** 10th / 50th / 90th percentile of the take's voiced pitch, in semitones re 100 Hz. */
  low: number;
  mid: number;
  high: number;
}

/** The speaker's own pitch range over the whole take (so a deep voice's "high" is still high). */
export function speakerRange(f0: Float32Array): SpeakerRange | null {
  const v = [...f0].filter((x) => x > 0).map(semitones).sort((a, b) => a - b);
  if (v.length < 8) return null;
  const q = (p: number) => v[Math.min(v.length - 1, Math.floor(v.length * p))];
  let low = q(0.1);
  let high = q(0.9);
  const mid = q(0.5);
  // A one- or two-syllable take has no real range yet: assume a typical ±4 st speaking span.
  if (high - low < 8) {
    low = Math.min(low, mid - 4);
    high = Math.max(high, mid + 4);
  }
  return { low, mid, high };
}

export interface ToneGuess {
  tone: Tone | null;
  /** 0–1: how clearly the contour matched that tone. */
  confidence: number;
}

/**
 * Classify one syllable from the F0 frames between startMs and endMs.
 * Heights are normalised to the speaker's range (0 = their low, 1 = their high).
 */
export function classifyTone(f0: Float32Array, range: SpeakerRange | null, startMs: number, endMs: number): ToneGuess {
  const none: ToneGuess = { tone: null, confidence: 0 };
  if (!range) return none;
  const a = Math.max(0, Math.floor(startMs / PITCH_HOP_MS));
  const b = Math.min(f0.length, Math.ceil(endMs / PITCH_HOP_MS));
  const total = b - a;
  if (total < 6) return none; // < 60 ms
  const voiced: number[] = [];
  for (let i = a; i < b; i++) if (f0[i] > 0) voiced.push(semitones(f0[i]));
  if (voiced.length < 6 || voiced.length < total * 0.4) return none;

  // Trim onset/offset perturbation (consonant transitions, creak at the end).
  const trim = Math.floor(voiced.length * 0.12);
  const c = voiced.slice(trim, voiced.length - trim);
  const span = range.high - range.low;
  const h = (st: number) => (st - range.low) / span;
  const seg = Math.max(1, Math.floor(c.length / 4));
  const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const start = mean(c.slice(0, seg));
  const end = mean(c.slice(-seg));
  const avg = mean(c);
  let minIdx = 0;
  c.forEach((x, i) => {
    if (x < c[minIdx]) minIdx = i;
  });
  const min = c[minIdx];
  const minPos = minIdx / Math.max(1, c.length - 1);
  const slope = end - start; // semitones over the syllable

  // Dipping tone 3: falls, bottoms out mid-syllable, rises again.
  if (minPos > 0.2 && minPos < 0.8 && start - min > 1.2 && end - min > 1.5 && h(min) < 0.45)
    return { tone: 3, confidence: Math.min(1, (start - min + end - min) / 6) };
  // Falling tone 4: clear drop from mid/high.
  if (slope < -2.5 && h(start) > 0.45) return { tone: 4, confidence: Math.min(1, -slope / 6) };
  // Rising tone 2: clear rise, lowest point early.
  if (slope > 2 && minPos < 0.5) return { tone: 2, confidence: Math.min(1, slope / 5) };
  // Low (half-)third: sits at the bottom of the range, flat or gently falling.
  if (h(avg) < 0.3 && slope < 1) return { tone: 3, confidence: Math.min(1, (0.3 - h(avg)) * 4 + 0.4) };
  // High level tone 1.
  if (Math.abs(slope) < 1.5 && h(avg) > 0.55) return { tone: 1, confidence: Math.min(1, (h(avg) - 0.55) * 3 + 0.4) };
  return none;
}
