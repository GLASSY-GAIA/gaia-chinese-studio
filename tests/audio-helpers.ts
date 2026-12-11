/** Synthetic voiced audio for pitch/tone tests. */
const SR = 16000;

/** A voiced, harmonic-rich syllable whose F0 follows `contour(t)` (t in 0..1), Hz. */
export function voicedSyllable(ms: number, contour: (t: number) => number): Float32Array {
  const n = Math.round((SR * ms) / 1000);
  const out = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    phase += (2 * Math.PI * contour(t)) / SR;
    const env = Math.min(1, i / 160, (n - i) / 160);
    out[i] = env * 0.3 * (Math.sin(phase) + 0.5 * Math.sin(2 * phase) + 0.3 * Math.sin(3 * phase) + 0.15 * Math.sin(4 * phase));
  }
  return out;
}

export function concat(parts: Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((s, p) => s + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

// A ~150–260 Hz speaker. Tone shapes after Chao: 55, 35, 214, 51.
export const TONES = {
  1: (t: number) => 250 + 3 * t,
  2: (t: number) => 175 + 85 * t,
  3: (t: number) => (t < 0.55 ? 170 - 35 * (t / 0.55) : 135 + 60 * ((t - 0.55) / 0.45)),
  4: (t: number) => 260 - 115 * t,
} as const;

