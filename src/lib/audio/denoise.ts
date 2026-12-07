/**
 * Clean-up of a recorded take before it is scored (pure functions, 16 kHz mono Float32).
 *
 *   1. Noise floor  = mean RMS of the quietest 10% of 20 ms frames (after a 100 ms warm-up).
 *   2. Soft gate    = frames below floor × 1.45 are attenuated by 18 dB; every gain change is a
 *                     10 ms raised-cosine ramp, so nothing clicks.
 *   3. Trim         = keep [first speech − 120 ms … last speech + 160 ms].
 *   4. SNR          = mean speech-frame power over noise-floor power, in dB.
 *
 * A take with SNR < 6 dB or almost no speech is flagged `noisy`: the app then shows a gentle
 * "move the mic closer" tip instead of a low (unfair) score.
 */

export const FRAME_MS = 20;
export const GATE_RATIO = 1.45;
export const GATE_DB = -18;
export const RAMP_MS = 10;
export const PRE_ROLL_MS = 120;
export const POST_ROLL_MS = 160;
export const MIN_SNR_DB = 6;
/** Less voiced time than this is "near-zero speech". */
export const MIN_SPEECH_MS = 160;
/** Frames skipped when measuring the noise floor (mic warm-up). */
export const WARMUP_FRAMES = 5;

export interface CleanTake {
  samples: Float32Array;
  noiseFloor: number;
  snrDb: number;
  speechMs: number;
  /** Too noisy (or too quiet) to score fairly. */
  noisy: boolean;
}

/** RMS of consecutive frames of `frameLen` samples (the last partial frame included). */
export function frameRms(x: Float32Array, frameLen: number): Float32Array {
  const n = Math.ceil(x.length / frameLen);
  const out = new Float32Array(n);
  for (let f = 0; f < n; f++) {
    const a = f * frameLen;
    const b = Math.min(x.length, a + frameLen);
    let s = 0;
    for (let i = a; i < b; i++) s += x[i] * x[i];
    out[f] = b > a ? Math.sqrt(s / (b - a)) : 0;
  }
  return out;
}

/** Mean RMS of the quietest 10% of frames (at least one frame). */
export function noiseFloorOf(rms: Float32Array): number {
  if (!rms.length) return 0;
  const sorted = Array.from(rms).sort((a, b) => a - b);
  const k = Math.max(1, Math.floor(sorted.length * 0.1));
  let s = 0;
  for (let i = 0; i < k; i++) s += sorted[i];
  return s / k;
}

/** Per-sample gain: 1 for frames at or above the gate, GATE_DB below it, with cosine ramps between. */
export function gateGains(rms: Float32Array, threshold: number, frameLen: number, length: number, rampLen: number): Float32Array {
  const low = Math.pow(10, GATE_DB / 20);
  const g = new Float32Array(length);
  let prev = rms.length && rms[0] >= threshold ? 1 : low;
  for (let f = 0; f < rms.length; f++) {
    const target = rms[f] >= threshold ? 1 : low;
    const a = f * frameLen;
    const b = Math.min(length, a + frameLen);
    for (let i = a; i < b; i++) {
      const k = i - a;
      if (target !== prev && k < rampLen) {
        const w = 0.5 - 0.5 * Math.cos((Math.PI * (k + 1)) / rampLen);
        g[i] = prev + (target - prev) * w;
      } else g[i] = target;
    }
    prev = target;
  }
  return g;
}

export function cleanTake(x: Float32Array, rate: number): CleanTake {
  const frameLen = Math.max(1, Math.round((rate * FRAME_MS) / 1000));
  const rms = frameRms(x, frameLen);
  // The first 100 ms is often the mic / AGC warming up (near silence): keep it out of the floor.
  const floor = noiseFloorOf(rms.length > 25 ? rms.subarray(WARMUP_FRAMES) : rms);
  const threshold = floor * GATE_RATIO;
  // Speech frames: clearly above the floor (and above digital near-silence).
  const speechThr = Math.max(floor * 2, 0.004);
  let first = -1;
  let last = -1;
  let speechFrames = 0;
  let speechPower = 0;
  for (let f = 0; f < rms.length; f++) {
    if (rms[f] < speechThr) continue;
    if (first < 0) first = f;
    last = f;
    speechFrames++;
    speechPower += rms[f] * rms[f];
  }
  const speechMs = speechFrames * FRAME_MS;
  const noisePower = Math.max(floor * floor, 1e-10);
  const snrDb = speechFrames ? 10 * Math.log10(speechPower / speechFrames / noisePower) : 0;
  const noisy = speechMs < MIN_SPEECH_MS || snrDb < MIN_SNR_DB;

  const gains = gateGains(rms, threshold, frameLen, x.length, Math.max(1, Math.round((rate * RAMP_MS) / 1000)));
  let a = 0;
  let b = x.length;
  if (first >= 0) {
    a = Math.max(0, first * frameLen - Math.round((rate * PRE_ROLL_MS) / 1000));
    b = Math.min(x.length, (last + 1) * frameLen + Math.round((rate * POST_ROLL_MS) / 1000));
  }
  const out = new Float32Array(b - a);
  for (let i = a; i < b; i++) out[i - a] = x[i] * gains[i];
  return { samples: out, noiseFloor: floor, snrDb, speechMs, noisy };
}
