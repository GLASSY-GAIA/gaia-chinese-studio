/**
 * Shared Web Audio graph.
 *
 *   music bus ─┐
 *   sfx bus   ─┼─ ambient (duck gain) ─┐
 *              │                       ├─ master ─ destination
 *   voice bus ─┴───────────────────────┤      (TTS never ducks)
 *   ui bus    ─────────────────────────┘
 *
 * Ambient channels pass through a dedicated duck gain so that whenever the
 * microphone opens we can fade them out smoothly without touching the user's
 * own volume settings, then fade them back when recording stops.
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
    this.voice.connect(this.master);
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

  /** Mic opened: fade all ambient music + every SFX channel to `level` (default silent) in 200 ms. */
  duck(level = 0, fadeMs = 200) {
    this.ducked = true;
    const g = this.ambient.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(Math.max(0, level), now + fadeMs / 1000);
    this.emit();
  }

  /** Mic closed: restore the learner's own levels in 400 ms (per-channel volumes are untouched). */
  unduck(fadeMs = 400) {
    this.ducked = false;
    const g = this.ambient.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(1, now + fadeMs / 1000);
    this.emit();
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
