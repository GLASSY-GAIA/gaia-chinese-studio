"use client";
import { cleanTake } from "./denoise";
import { blockLevel } from "./features";
import { encodeWav, resample } from "./wav";

/**
 * Web Audio microphone capture for speaking practice.
 *
 *   getUserMedia (echo cancel / noise suppress / AGC, mono, 16 kHz where the device allows)
 *     └─ MediaStreamSource ─ highpass 90 Hz ─ presence +2.5 dB @ 2.8 kHz ─ lowpass 7.8 kHz ─ compressor (−28 dB, 4:1)
 *          └─ AudioWorklet "gaia-capture" ─► Float32 blocks on the main thread
 *                                                           ├─ level meter (0–1)
 *                                                           ├─ silence auto-stop (energy VAD)
 *                                                           └─ on stop: 16 kHz mono, spectral subtraction +
 *                                                              soft noise gate + trim + SNR (denoise.ts) →
 *                                                              the SAME cleaned samples are scored and
 *                                                              encoded to the 16-bit WAV that "Play back
 *                                                              your voice" plays.
 *
 * WAV/16 kHz is what speech-assessment APIs expect, so the take can go to any provider untouched.
 * Falls back to a ScriptProcessorNode where AudioWorklet isn't available.
 */

export const ASSESSMENT_SAMPLE_RATE = 16_000;

const WORKLET = `
class GaiaCapture extends AudioWorkletProcessor {
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (ch && ch.length) this.port.postMessage(ch.slice(0));
    return true;
  }
}
registerProcessor("gaia-capture", GaiaCapture);
`;

export interface MicTake {
  wav: Blob;
  samples: Float32Array; // 16 kHz mono, gated and trimmed
  durationMs: number;
  /** Speech-to-noise ratio of the take (dB). */
  snrDb: number;
  /** Too noisy or too quiet to score fairly. */
  noisy: boolean;
}

/** Web Audio conditioning before capture: rumble cut, Mandarin presence lift, hiss cut, gentle compression. */
export function buildCleanupChain(ctx: BaseAudioContext): { input: AudioNode; output: AudioNode } {
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 90;
  hp.Q.value = 0.7;
  // Initials (zh/ch/sh/j/q/x) and tone contours live around 2–4 kHz: a small lift keeps them clear.
  const presence = ctx.createBiquadFilter();
  presence.type = "peaking";
  presence.frequency.value = 2800;
  presence.Q.value = 1;
  presence.gain.value = 2.5;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = Math.min(7800, ctx.sampleRate / 2 - 100);
  lp.Q.value = 0.7;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -28;
  comp.ratio.value = 4;
  comp.attack.value = 0.005;
  comp.release.value = 0.15;
  hp.connect(presence);
  presence.connect(lp);
  lp.connect(comp);
  return { input: hp, output: comp };
}

export interface MicOptions {
  onLevel?: (level: number) => void;
  /** Called once when speech was heard and then `silenceMs` of continuous quiet followed. */
  onSilence?: () => void;
  /** Trailing silence that ends a take (default 3000 ms). */
  silenceMs?: number;
  /** Called once when no speech at all was heard within `initialWaitMs` (default 6000 ms). */
  onNoSpeech?: () => void;
  initialWaitMs?: number;
  maxMs?: number;
  onMaxDuration?: () => void;
}

export class MicCapture {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private node: AudioNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private chain: { input: AudioNode; output: AudioNode } | null = null;
  private blocks: Float32Array[] = [];
  private startedAt = 0;
  private heardSpeech = false;
  /** Voiced time so far: speech only "counts" after ~250 ms, so a click or a breath never arms auto-stop. */
  private voicedMs = 0;
  private lastVoiceAt = 0;
  private inVoice = false;
  private noiseFloor = 0.01;
  private fired = false;

  constructor(private opts: MicOptions = {}) {}

  async start(): Promise<void> {
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1, sampleRate: 16_000 },
    });
    const Ctor: typeof AudioContext =
      window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor({ latencyHint: "interactive" });
    if (this.ctx.state !== "running") await this.ctx.resume();
    this.source = this.ctx.createMediaStreamSource(this.stream);
    this.chain = buildCleanupChain(this.ctx);
    this.source.connect(this.chain.input);
    const tail = this.chain.output;
    const onBlock = (block: Float32Array) => this.onBlock(block);
    if (this.ctx.audioWorklet) {
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
      try {
        await this.ctx.audioWorklet.addModule(url);
      } finally {
        URL.revokeObjectURL(url);
      }
      const node = new AudioWorkletNode(this.ctx, "gaia-capture", { numberOfInputs: 1, numberOfOutputs: 0 });
      node.port.onmessage = (ev: MessageEvent<Float32Array>) => onBlock(ev.data);
      tail.connect(node);
      this.node = node;
    } else {
      const sp = this.ctx.createScriptProcessor(2048, 1, 1);
      sp.onaudioprocess = (ev) => onBlock(new Float32Array(ev.inputBuffer.getChannelData(0)));
      tail.connect(sp);
      sp.connect(this.ctx.destination); // ScriptProcessor only runs when connected
      this.node = sp;
    }
    this.startedAt = performance.now();
    this.lastVoiceAt = this.startedAt;
  }

  private onBlock(block: Float32Array) {
    if (!this.ctx) return;
    this.blocks.push(block);
    const level = blockLevel(block);
    this.opts.onLevel?.(level);
    let sum = 0;
    for (let i = 0; i < block.length; i++) sum += block[i] * block[i];
    const rms = Math.sqrt(sum / block.length);
    const blockMs = (block.length / this.ctx.sampleRate) * 1000;
    const now = performance.now();
    // Energy VAD with hysteresis: voice starts above 3× the noise floor and only ends below 1.8×, so
    // soft syllables and trailing tones inside a phrase keep the take open.
    const on = Math.max(0.012, this.noiseFloor * 3);
    const off = Math.max(0.008, this.noiseFloor * 1.8);
    this.inVoice = this.inVoice ? rms > off : rms > on;
    if (!this.inVoice) this.noiseFloor = this.noiseFloor * 0.95 + rms * 0.05;
    if (this.inVoice) {
      this.voicedMs += blockMs;
      this.lastVoiceAt = now;
      if (this.voicedMs >= 250) this.heardSpeech = true;
    }
    const elapsed = now - this.startedAt;
    if (this.fired) return;
    // Only after real speech AND a full stretch of continuous silence (never mid-sentence).
    if (this.heardSpeech && now - this.lastVoiceAt >= (this.opts.silenceMs ?? 3000)) {
      this.fired = true;
      this.opts.onSilence?.();
      return;
    }
    if (!this.heardSpeech && elapsed >= (this.opts.initialWaitMs ?? 6000) && this.opts.onNoSpeech) {
      this.fired = true;
      this.opts.onNoSpeech();
      return;
    }
    if (this.opts.maxMs && elapsed >= this.opts.maxMs) {
      this.fired = true;
      this.opts.onMaxDuration?.();
    }
  }

  /** Stop capturing and return the take as 16 kHz mono WAV. */
  async stop(): Promise<MicTake> {
    const rate = this.ctx?.sampleRate ?? ASSESSMENT_SAMPLE_RATE;
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    await this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    const length = this.blocks.reduce((a, b) => a + b.length, 0);
    const all = new Float32Array(length);
    let o = 0;
    for (const b of this.blocks) {
      all.set(b, o);
      o += b.length;
    }
    this.blocks = [];
    const raw = resample(all, rate, ASSESSMENT_SAMPLE_RATE);
    const clean = cleanTake(raw, ASSESSMENT_SAMPLE_RATE);
    return {
      samples: clean.samples,
      wav: new Blob([encodeWav(clean.samples, ASSESSMENT_SAMPLE_RATE)], { type: "audio/wav" }),
      // Practice time counts the whole take, not just the trimmed speech.
      durationMs: (raw.length / ASSESSMENT_SAMPLE_RATE) * 1000,
      snrDb: clean.snrDb,
      noisy: clean.noisy,
    };
  }

  /** Abort without producing a take (e.g. permission revoked, navigation). */
  cancel() {
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    this.blocks = [];
  }
}
