/**
 * Clean-up of a recorded take before it is scored AND before it is played back (pure functions,
 * 16 kHz mono Float32). Two passes:
 *
 *   Pass 1 — spectral subtraction (spectralSubtract):
 *     25 ms Hann frames (50% overlap, 512-point FFT). Noise profile = mean magnitude spectrum of the
 *     quietest 15% of frames plus the first 200 ms (ambient lead-in). Each bin keeps
 *     max(1 − 1.55·N/|Y|, 0.08); the gains are smoothed across neighbouring frames and bins
 *     (musical-noise smoothing), then the frames are overlap-added back.
 *   Pass 2 — soft VAD gate + trim (on the subtracted signal):
 *     Noise floor  = mean RMS of the quietest 15% of 20 ms frames (after a 100 ms warm-up).
 *     Soft gate    = frames below floor × 1.45 are attenuated by 22 dB; every gain change is a
 *                    12 ms raised-cosine ramp, so nothing clicks.
 *     Trim         = keep [first speech − 120 ms … last speech + 160 ms].
 *   SNR = mean speech-frame power over noise-floor power of the RAW take, in dB.
 *
 *   Normalise    = a quiet take (peak < 0.25) is lifted by up to +12 dB, peak-limited to 0.88, so a
 *                  soft mic still gives clear energy to the scorer and an audible play-back.
 *
 * A take with SNR < 6 dB or almost no speech is flagged `noisy`: the app then shows a gentle
 * "move the mic closer" tip instead of a low (unfair) score.
 */

export const FRAME_MS = 20;
export const GATE_RATIO = 1.45;
export const GATE_DB = -22;
export const RAMP_MS = 12;
export const PRE_ROLL_MS = 120;
export const POST_ROLL_MS = 160;
export const MIN_SNR_DB = 6;
/** Speech frames must clear this absolute RMS too (−52 dBFS: digital near-silence never counts). */
export const MIN_SPEECH_RMS = 0.0025;
/** Gentle make-up gain for quiet takes. */
export const MAX_MAKEUP_DB = 12;
export const NORMALIZE_PEAK = 0.88;
/** Takes already this loud are left as they are. */
export const NORMALIZE_BELOW = 0.25;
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

export const QUIET_SHARE = 0.15;

/** Mean RMS of the quietest 15% of frames (at least one frame). */
export function noiseFloorOf(rms: Float32Array): number {
  if (!rms.length) return 0;
  const sorted = Array.from(rms).sort((a, b) => a - b);
  const k = Math.max(1, Math.floor(sorted.length * QUIET_SHARE));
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


// ------------------------------------------------------------------ pass 1: spectral subtraction
export const SPEC_FRAME_MS = 25;
export const LEAD_IN_MS = 200;
export const OVER_SUBTRACTION = 1.55;
export const SPECTRAL_FLOOR = 0.08;

/** In-place iterative radix-2 FFT (n a power of two). */
export function fft(re: Float64Array, im: Float64Array, inverse = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inverse ? 2 : -2) * Math.PI) / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1;
      let ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k;
        const b = a + len / 2;
        const xr = re[b] * cr - im[b] * ci;
        const xi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - xr;
        im[b] = im[a] - xi;
        re[a] += xr;
        im[a] += xi;
        const t = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = t;
      }
    }
  }
  if (inverse)
    for (let i = 0; i < n; i++) {
      re[i] /= n;
      im[i] /= n;
    }
}

/**
 * Stationary-noise removal: hum, fan and room hiss vanish while the voice keeps its colour.
 * Returns a new buffer of the same length (short takes are returned unchanged).
 */
export function spectralSubtract(x: Float32Array, rate: number): Float32Array {
  const win = Math.max(16, Math.round((rate * SPEC_FRAME_MS) / 1000));
  const hop = Math.floor(win / 2);
  let nfft = 1;
  while (nfft < win) nfft <<= 1;
  if (x.length < win * 4) return x.slice();
  // Periodic Hann at 50% overlap sums to 1, so analysis-only windowing reconstructs exactly.
  const hann = new Float64Array(win);
  for (let i = 0; i < win; i++) hann[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / win);
  const frames = Math.floor((x.length - win) / hop) + 1;
  const bins = nfft / 2 + 1;
  const RE: Float64Array[] = [];
  const IM: Float64Array[] = [];
  const mag: Float64Array[] = [];
  const energy = new Float64Array(frames);
  for (let f = 0; f < frames; f++) {
    const re = new Float64Array(nfft);
    const im = new Float64Array(nfft);
    for (let i = 0; i < win; i++) re[i] = x[f * hop + i] * hann[i];
    fft(re, im);
    const m = new Float64Array(bins);
    let e = 0;
    for (let k = 0; k < bins; k++) {
      m[k] = Math.hypot(re[k], im[k]);
      e += m[k] * m[k];
    }
    RE.push(re);
    IM.push(im);
    mag.push(m);
    energy[f] = e;
  }
  // Noise profile: the quietest 15% of frames, plus the ambient lead-in before the learner speaks.
  const order = Array.from(energy.keys()).sort((a, b) => energy[a] - energy[b]);
  const pick = new Set(order.slice(0, Math.max(1, Math.floor(frames * QUIET_SHARE))));
  const lead = Math.floor(((LEAD_IN_MS / 1000) * rate - win) / hop) + 1;
  // Lead-in frames only count when they really are quiet (some learners start talking at once).
  const median = energy[order[Math.floor(frames / 2)]];
  for (let f = 0; f < Math.min(lead, frames); f++) if (energy[f] <= median) pick.add(f);
  const noise = new Float64Array(bins);
  for (const f of pick) for (let k = 0; k < bins; k++) noise[k] += mag[f][k];
  for (let k = 0; k < bins; k++) noise[k] /= pick.size;
  // Raw gains, then smoothing across neighbouring frames and bins (kills "musical" noise).
  const raw = mag.map((m) => {
    const g = new Float64Array(bins);
    for (let k = 0; k < bins; k++) g[k] = m[k] > 0 ? Math.max(SPECTRAL_FLOOR, 1 - (OVER_SUBTRACTION * noise[k]) / m[k]) : SPECTRAL_FLOOR;
    return g;
  });
  const out = new Float32Array(x.length);
  for (let f = 0; f < frames; f++) {
    const prev = raw[Math.max(0, f - 1)];
    const cur = raw[f];
    const next = raw[Math.min(frames - 1, f + 1)];
    const re = RE[f];
    const im = IM[f];
    for (let k = 0; k < bins; k++) {
      const t = 0.25 * prev[k] + 0.5 * cur[k] + 0.25 * next[k];
      const lo = k > 0 ? 0.25 * prev[k - 1] + 0.5 * cur[k - 1] + 0.25 * next[k - 1] : t;
      const hi = k < bins - 1 ? 0.25 * prev[k + 1] + 0.5 * cur[k + 1] + 0.25 * next[k + 1] : t;
      // A bin never gets louder than it was, and never quieter than the spectral floor.
      const g = Math.min(1, Math.max(SPECTRAL_FLOOR, 0.25 * lo + 0.5 * t + 0.25 * hi));
      re[k] *= g;
      im[k] *= g;
      if (k > 0 && k < nfft / 2) {
        re[nfft - k] *= g;
        im[nfft - k] *= g;
      }
    }
    fft(re, im, true);
    for (let i = 0; i < win; i++) out[f * hop + i] += re[i];
  }
  // The tail the frame grid didn't cover keeps only the spectral floor of the input.
  const covered = (frames - 1) * hop + win;
  for (let i = covered; i < x.length; i++) out[i] = x[i] * SPECTRAL_FLOOR;
  return out;
}

export function cleanTake(x: Float32Array, rate: number): CleanTake {
  const frameLen = Math.max(1, Math.round((rate * FRAME_MS) / 1000));
  const rms = frameRms(x, frameLen);
  // The first 100 ms is often the mic / AGC warming up (near silence): keep it out of the floor.
  const floor = noiseFloorOf(rms.length > 25 ? rms.subarray(WARMUP_FRAMES) : rms);
  const threshold = floor * GATE_RATIO;
  // Speech frames: clearly above the floor (and above digital near-silence).
  const speechThr = Math.max(floor * 2, MIN_SPEECH_RMS);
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
  const y = spectralSubtract(x, rate);
  const out = new Float32Array(b - a);
  for (let i = a; i < b; i++) out[i - a] = y[i] * gains[i];
  normalizeQuiet(out);
  return { samples: out, noiseFloor: floor, snrDb, speechMs, noisy };
}

/** In place: lift a quiet take by up to +12 dB, never past a 0.88 peak. Loud takes are untouched. */
export function normalizeQuiet(x: Float32Array): number {
  let peak = 0;
  for (let i = 0; i < x.length; i++) peak = Math.max(peak, Math.abs(x[i]));
  if (peak <= 1e-6 || peak >= NORMALIZE_BELOW) return 1;
  const gain = Math.min(Math.pow(10, MAX_MAKEUP_DB / 20), NORMALIZE_PEAK / peak);
  if (gain <= 1) return 1;
  for (let i = 0; i < x.length; i++) x[i] *= gain;
  return gain;
}
