/**
 * Shared Web Audio graph.
 *
 *   music bus ─┐
 *   sfx bus   ─┼─ ambient (duck gain) ─┐
 *              │                       ├─ master ─ destination
 *   voice bus ─ low-shelf warmth ─ soft limiter ─┤      (TTS never ducks)
 *   ui bus    ─────────────────────────┘
 *
 * Ambient channels pass through a dedicated duck gain so that whenever Mandarin
 * TTS speaks or the microphone records they glide down to 25% without touching
 * the user's own volume settings, then swell back when speech ends.
 */

type Listener = () => void;

export class AudioEngine {
  readonly ctx: AudioContext;
  readonly master: GainNode;
  readonly ambient: GainNode; // duck stage
  readonly music: GainNode;
  readonly sfx: GainNode;
  readonly voice: GainNode;
  readonly ui: GainNode;
  private ducked = false;
  private listeners = new Set<Listener>();
  private noiseCache = new Map<string, AudioBuffer>();

  constructor() {
    const Ctor: typeof AudioContext =
      window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor({ latencyHint: "playback" });
    this.master = this.ctx.createGain();
    this.master.connect(this.ctx.destination);
    this.ambient = this.ctx.createGain();
    this.ambient.connect(this.master);
    this.music = this.ctx.createGain();
    this.sfx = this.ctx.createGain();
    this.music.connect(this.ambient);
    this.sfx.connect(this.ambient);
    this.voice = this.ctx.createGain();
    // TTS mastering: a gentle low-shelf warmth and a soft limiter, so neural voices sound full and
    // never clip at any playback speed.
    const warmth = this.ctx.createBiquadFilter();
    warmth.type = "lowshelf";
    warmth.frequency.value = 220;
    warmth.gain.value = 1.5;
    const limiter = this.ctx.createDynamicsCompressor();
    limiter.threshold.value = -4;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.12;
    this.voice.connect(warmth);
    warmth.connect(limiter);
    limiter.connect(this.master);
    this.ui = this.ctx.createGain();
    this.ui.connect(this.master);
    this.music.gain.value = 0.5;
    this.sfx.gain.value = 1;
  }

  async resume() {
    if (this.ctx.state !== "running") await this.ctx.resume();
  }

  /** Smoothly set a bus volume (0–1) without zipper noise. */
  setBusVolume(bus: "music" | "sfx" | "voice" | "ui", value: number, rampMs = 120) {
    const g = this[bus].gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    // perceptual curve
    g.linearRampToValueAtTime(Math.pow(Math.max(0, Math.min(1, value)), 1.6), now + rampMs / 1000);
  }

  /**
   * Study-aware ducking: while Mandarin TTS speaks or the microphone records, the whole ambient
   * stage (music + SFX) glides down to `level` (0.25 = 25% of the learner's own volume) on a
   * 220 ms exponential ramp; per-channel volumes are untouched.
   */
  duck(level = 0.25, fadeMs = 220) {
    this.ducked = true;
    this.rampAmbient(level, fadeMs);
    this.emit();
  }

  /** Speech finished: swell back to the learner's own levels in 550 ms. */
  unduck(fadeMs = 550) {
    this.ducked = false;
    this.rampAmbient(1, fadeMs);
    this.emit();
  }

  private rampAmbient(target: number, ms: number) {
    const g = this.ambient.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    // Exponential ramps can't start from or reach 0: clamp to -80 dB, then settle at exactly 0 if asked.
    g.setValueAtTime(Math.max(0.0001, g.value), now);
    g.exponentialRampToValueAtTime(Math.max(0.0001, target), now + ms / 1000);
    if (target <= 0) g.setValueAtTime(0, now + ms / 1000 + 0.01);
  }

  private analyser: AnalyserNode | null = null;
  private levelBuf: Float32Array<ArrayBuffer> | null = null;
  /** RMS of everything on the voice bus right now (TTS sentences, word audio). */
  voiceLevel(): number {
    if (!this.analyser) {
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 512;
      this.voice.connect(this.analyser);
      // Keep the analyser pulled by the graph without making a sound.
      const sink = this.ctx.createGain();
      sink.gain.value = 0;
      this.analyser.connect(sink).connect(this.ctx.destination);
      this.levelBuf = new Float32Array(this.analyser.fftSize);
    }
    this.analyser.getFloatTimeDomainData(this.levelBuf!);
    let sum = 0;
    for (const v of this.levelBuf!) sum += v * v;
    return Math.sqrt(sum / this.levelBuf!.length);
  }

  get isDucked() {
    return this.ducked;
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private emit() {
    for (const l of this.listeners) l();
  }

  /** Cached looping noise buffers (white / pink / brown), 4 s long. */
  noise(kind: "white" | "pink" | "brown"): AudioBuffer {
    const hit = this.noiseCache.get(kind);
    if (hit) return hit;
    const len = this.ctx.sampleRate * 4;
    const buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === "white") d[i] = w * 0.5;
        else if (kind === "pink") {
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.969 * b2 + w * 0.153852;
          b3 = 0.8665 * b3 + w * 0.3104856;
          b4 = 0.55 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.016898;
          d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
          b6 = w * 0.115926;
        } else {
          last = (last + 0.02 * w) / 1.02;
          d[i] = last * 3.5;
        }
      }
    }
    this.noiseCache.set(kind, buf);
    return buf;
  }
}

let engine: AudioEngine | null = null;
export function getAudioEngine(): AudioEngine {
  if (typeof window === "undefined") throw new Error("AudioEngine is browser-only");
  if (!engine) engine = new AudioEngine();
  return engine;
}
export function peekAudioEngine(): AudioEngine | null {
  return engine;
}
