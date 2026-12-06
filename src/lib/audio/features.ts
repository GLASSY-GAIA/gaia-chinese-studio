/**
 * Lightweight, deterministic speech features over mono PCM: frame energy, voice-activity segments,
 * and a summary used by the mock assessor (and by the recorder's silence auto-stop).
 */

export const FRAME_MS = 20;

/** RMS per 20 ms frame. */
export function frameEnergies(samples: Float32Array, sampleRate: number, frameMs = FRAME_MS): Float32Array {
  const size = Math.max(1, Math.round((sampleRate * frameMs) / 1000));
  const n = Math.floor(samples.length / size);
  const out = new Float32Array(n);
  for (let f = 0; f < n; f++) {
    let sum = 0;
    for (let i = f * size; i < (f + 1) * size; i++) sum += samples[i] * samples[i];
    out[f] = Math.sqrt(sum / size);
  }
  return out;
}

export interface VoiceSegment {
  startMs: number;
  endMs: number;
}

export interface SpeechActivity {
  totalMs: number;
  /** Voiced time, excluding silences. */
  voicedMs: number;
  segments: VoiceSegment[];
  /** Silences longer than 350 ms between voiced segments (hesitations). */
  longPauses: number;
  /** Leading silence before the first voiced frame. */
  onsetMs: number;
  /** Adaptive threshold that separated speech from noise. */
  threshold: number;
}

/**
 * Energy-based VAD with an adaptive threshold (noise floor × 3, at least -46 dBFS) and a short
 * hangover so plosive gaps inside a syllable don't split it.
 */
export function detectSpeech(samples: Float32Array, sampleRate: number): SpeechActivity {
  const energies = frameEnergies(samples, sampleRate);
  const totalMs = (samples.length / sampleRate) * 1000;
  if (!energies.length) return { totalMs, voicedMs: 0, segments: [], longPauses: 0, onsetMs: 0, threshold: 0 };
  const sorted = [...energies].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)];
  const threshold = Math.max(0.005, floor * 3);
  const hangover = 4; // frames (80 ms)
  const segments: VoiceSegment[] = [];
  let start = -1;
  let quiet = 0;
  energies.forEach((e, f) => {
    if (e >= threshold) {
      if (start < 0) start = f;
      quiet = 0;
    } else if (start >= 0 && ++quiet > hangover) {
      segments.push({ startMs: start * FRAME_MS, endMs: (f - quiet + 1) * FRAME_MS });
      start = -1;
      quiet = 0;
    }
  });
  if (start >= 0) segments.push({ startMs: start * FRAME_MS, endMs: (energies.length - quiet) * FRAME_MS });
  // Drop clicks shorter than 60 ms.
  const voiced = segments.filter((s) => s.endMs - s.startMs >= 60);
  let longPauses = 0;
  for (let i = 1; i < voiced.length; i++) if (voiced[i].startMs - voiced[i - 1].endMs > 350) longPauses++;
  return {
    totalMs,
    voicedMs: voiced.reduce((a, s) => a + (s.endMs - s.startMs), 0),
    segments: voiced,
    longPauses,
    onsetMs: voiced[0]?.startMs ?? totalMs,
    threshold,
  };
}

/** Peak-normalised level of one block (0–1), for meters. */
export function blockLevel(block: Float32Array): number {
  let peak = 0;
  for (let i = 0; i < block.length; i++) peak = Math.max(peak, Math.abs(block[i]));
  return Math.min(1, peak);
}
