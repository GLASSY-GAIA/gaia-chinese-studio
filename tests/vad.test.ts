import { describe, expect, it, vi } from "vitest";
import { MicCapture } from "@/lib/audio/mic";
import { cleanTake, normalizeQuiet } from "@/lib/audio/denoise";
import { micError, noSpeechOutcome } from "@/lib/state/recorder";

/** Drives MicCapture's VAD with synthetic 100 ms blocks (no real microphone). */
function harness(opts: ConstructorParameters<typeof MicCapture>[0]) {
  const mic = new MicCapture(opts) as unknown as { ctx: { sampleRate: number }; startedAt: number; lastVoiceAt: number; onBlock(b: Float32Array): void };
  let t = 0;
  vi.spyOn(performance, "now").mockImplementation(() => t);
  mic.ctx = { sampleRate: 1000 };
  mic.startedAt = 0;
  mic.lastVoiceAt = 0;
  const block = (amp: number) => new Float32Array(100).map((_, i) => (i % 2 ? amp : -amp));
  return {
    feed(ms: number, amp: number) {
      for (let k = 0; k < ms / 100; k++) {
        t += 100;
        mic.onBlock(block(amp));
      }
    },
  };
}

describe("speaking VAD", () => {
  it("never stops mid-sentence: short pauses inside speech are fine, 3 s of silence ends the take", () => {
    const onSilence = vi.fn();
    const h = harness({ onSilence });
    h.feed(1500, 0.002); // reading the sentence first
    h.feed(1200, 0.2); // speaking
    h.feed(1500, 0.002); // a pause between phrases
    h.feed(1500, 0.2); // speaking again
    expect(onSilence).not.toHaveBeenCalled();
    h.feed(2800, 0.002);
    expect(onSilence).not.toHaveBeenCalled();
    h.feed(300, 0.002);
    expect(onSilence).toHaveBeenCalledTimes(1);
  });

  it("a click or breath does not arm auto-stop; no speech within 6 s reports onNoSpeech", () => {
    const onSilence = vi.fn();
    const onNoSpeech = vi.fn();
    const h = harness({ onSilence, onNoSpeech });
    h.feed(100, 0.3); // a click
    h.feed(4000, 0.002);
    expect(onSilence).not.toHaveBeenCalled();
    expect(onNoSpeech).not.toHaveBeenCalled();
    h.feed(2000, 0.002);
    expect(onNoSpeech).toHaveBeenCalledTimes(1);
    expect(onSilence).not.toHaveBeenCalled();
  });
});

/** Voiced "speech": a 180 Hz harmonic source, 4 syllables/s, after `lead` s of room noise. */
function syntheticSpeech(rate: number, rms: number, seconds: number, noise = 0.001, lead = 1) {
  const n = Math.round(rate * (lead + seconds));
  const x = new Float32Array(n);
  let ph = 0;
  for (let i = Math.round(rate * lead); i < n; i++) {
    const t = i / rate - lead;
    const env = Math.pow(Math.max(0, Math.sin(Math.PI * t * 4)), 1.5);
    ph += (2 * Math.PI * 180 * (1 + 0.15 * Math.sin(2 * Math.PI * 0.7 * t))) / rate;
    let s = 0;
    for (let h = 1; h <= 12; h++) s += Math.sin(h * ph) / h;
    x[i] = s * env;
  }
  let sum = 0;
  for (let i = Math.round(rate * lead); i < n; i++) sum += x[i] * x[i];
  const k = sum > 0 ? rms / Math.sqrt(sum / (n - Math.round(rate * lead))) : 0;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < n; i++) x[i] = x[i] * k + noise * 1.732 * rnd();
  return x;
}

/** Feeds a signal as 128-sample AudioWorklet blocks at 48 kHz, like Chrome does. */
function feedWorklet(opts: ConstructorParameters<typeof MicCapture>[0], x: Float32Array) {
  const mic = new MicCapture(opts) as unknown as { ctx: { sampleRate: number }; startedAt: number; lastVoiceAt: number; onBlock(b: Float32Array): void; stats: { peak: number; voicedMs: number } };
  let t = 0;
  vi.spyOn(performance, "now").mockImplementation(() => t);
  mic.ctx = { sampleRate: 48_000 };
  mic.startedAt = 0;
  mic.lastVoiceAt = 0;
  for (let o = 0; o + 128 <= x.length; o += 128) {
    t += (128 / 48_000) * 1000;
    mic.onBlock(x.slice(o, o + 128));
  }
  return mic.stats;
}

describe("speaking VAD on real-size worklet blocks", () => {
  it.each([
    ["normal voice (RMS 0.015)", 0.015, 0.001],
    ["soft voice (RMS 0.005)", 0.005, 0.001],
    ["soft voice in a noisier room (RMS 0.01, noise 0.003)", 0.01, 0.003],
  ])("hears a %s and never reports 'no voice'", (_name, rms, noise) => {
    const onNoSpeech = vi.fn();
    const stats = feedWorklet({ onNoSpeech, initialWaitMs: 6000 }, syntheticSpeech(48_000, rms, 3, noise));
    expect(stats.voicedMs).toBeGreaterThanOrEqual(250);
    expect(onNoSpeech).not.toHaveBeenCalled();
  });

  it("room noise alone is not speech; a dead input reports peak ≈ 0", () => {
    const noise = vi.fn();
    feedWorklet({ onNoSpeech: noise }, syntheticSpeech(48_000, 0, 0, 0.002, 7));
    expect(noise).toHaveBeenCalledTimes(1);
    expect(noise.mock.calls[0][0].voicedMs).toBeLessThan(100);
    expect(noSpeechOutcome(noise.mock.calls[0][0])).toBe("noVoice");
    const dead = vi.fn();
    feedWorklet({ onNoSpeech: dead }, new Float32Array(48_000 * 7));
    expect(noSpeechOutcome(dead.mock.calls[0][0])).toBe("silent");
  });

  it("a short burst of voice is scored instead of thrown away", () => {
    expect(noSpeechOutcome({ peak: 0.05, voicedMs: 160, elapsedMs: 6000, threshold: 0.003 })).toBe("score");
  });
});

describe("quiet takes", () => {
  it("a soft take is kept, not flagged noisy, and lifted by up to +12 dB", () => {
    const raw = syntheticSpeech(16_000, 0.005, 2, 0.0005, 0.5);
    const c = cleanTake(raw, 16_000);
    expect(c.noisy).toBe(false);
    expect(c.speechMs).toBeGreaterThan(300);
    let peak = 0;
    for (const v of c.samples) peak = Math.max(peak, Math.abs(v));
    expect(peak).toBeGreaterThan(0.04);
    expect(peak).toBeLessThanOrEqual(0.88 + 1e-6);
  });

  it("normalizeQuiet never pushes past 0.88 and leaves loud takes alone", () => {
    const q = new Float32Array([0.5, -0.5]).map((v) => v / 10);
    expect(normalizeQuiet(q)).toBeCloseTo(10 ** (12 / 20), 5);
    const near = new Float32Array([0.24, -0.1]);
    normalizeQuiet(near);
    expect(near[0]).toBeCloseTo(0.88, 5);
    const loud = new Float32Array([0.6]);
    expect(normalizeQuiet(loud)).toBe(1);
    expect(loud[0]).toBeCloseTo(0.6, 6);
  });
});

describe("microphone errors", () => {
  it("names the real cause", () => {
    expect(micError(new DOMException("x", "NotAllowedError"))).toMatch(/permission blocked|bị chặn/);
    expect(micError(new DOMException("x", "NotFoundError"))).toMatch(/No microphone found|Không tìm thấy micro/);
    expect(micError(new DOMException("x", "NotReadableError"))).toMatch(/in use|ứng dụng khác/);
    expect(micError(new DOMException("x", "AbortError"))).toBeNull();
  });
});
