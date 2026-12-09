"use client";
import { cleanTake } from "./denoise";
import { blockLevel } from "./features";
import { encodeWav, resample } from "./wav";

/**
 * Web Audio microphone capture for speaking practice.
 *
 *   getUserMedia (chosen mic, echo cancel / noise suppress / AGC, mono; retried with `audio: true`)
 *     └─ MediaStreamSource ─ highpass 90 Hz ─ presence +2.5 dB @ 2.8 kHz ─ lowpass 7.8 kHz ─ compressor (−28 dB, 4:1)
 *          └─ AudioWorklet "gaia-capture" ─ gain 0 ─ destination (the graph is always pulled)
 *                                         ─► Float32 blocks on the main thread
 *                                                           ├─ level meter (0–1)
 *                                                           ├─ silence auto-stop (20 ms frame VAD, adaptive p10 floor)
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
  process(inputs, outputs) {
    const ch = inputs[0] && inputs[0][0];
    if (ch && ch.length) this.port.postMessage(ch.slice(0));
    // The (silent) output keeps the node on the rendering path in every browser.
    const out = outputs[0] && outputs[0][0];
    if (out) out.fill(0);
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
  /** Loudest raw sample (0–1): ~0 means the selected mic delivers silence. */
  peak: number;
  /** Speech found in the take (ms). */
  speechMs: number;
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

/** Live diagnostics of a take, used to tell "silent mic" from "no speech yet". */
export interface MicStats {
  /** Loudest raw sample seen (0–1). */
  peak: number;
  /** Voiced time the VAD has counted. */
  voicedMs: number;
  /** Time captured so far. */
  elapsedMs: number;
  /** Current speech-onset threshold (frame RMS). */
  threshold: number;
}

/** Chosen input device (⚙ microphone picker). Empty = the browser's default mic. */
export const MIC_DEVICE_KEY = "gaia_studio_mic_device_id";

export function getMicDeviceId(): string {
  try {
    return localStorage.getItem(MIC_DEVICE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function setMicDeviceId(id: string) {
  try {
    if (id) localStorage.setItem(MIC_DEVICE_KEY, id);
    else localStorage.removeItem(MIC_DEVICE_KEY);
  } catch {
    /* private mode – the choice lasts for this page only */
  }
}

/** Live VAD constants (20 ms frames). */
export const VAD_FRAME_MS = 20;
/** Speech starts at 2.2× the noise floor, never below −56 dBFS, so soft voices and quiet mics count. */
export const VAD_ON_RATIO = 2.2;
export const VAD_ON_MIN = 0.0015;
/** …and only ends below 1.5× (hysteresis keeps soft syllables and tone tails inside the phrase). */
export const VAD_OFF_RATIO = 1.5;
export const VAD_OFF_MIN = 0.001;
/** The noise floor is the 10th percentile of the last ~10 s of frames. */
const FLOOR_HISTORY = 500;

/** Open the microphone: the chosen device with voice processing, falling back to any mic. */
export async function openMicStream(deviceId = getMicDeviceId()): Promise<MediaStream> {
  const audio: MediaTrackConstraints = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
  if (deviceId) audio.deviceId = { exact: deviceId };
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio });
  } catch (err) {
    const name = err instanceof DOMException || err instanceof Error ? err.name : "";
    // A remembered mic that was unplugged, or constraints the device can't meet: use any mic.
    if (name !== "OverconstrainedError" && name !== "ConstraintNotSatisfiedError" && !(deviceId && name === "NotFoundError")) throw err;
    if (deviceId) setMicDeviceId("");
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  }
  const track = stream.getAudioTracks()[0];
  if (!track || track.readyState !== "live") {
    stream.getTracks().forEach((t) => t.stop());
    throw new DOMException("The microphone track is not live", "NotReadableError");
  }
  track.enabled = true;
  return stream;
}

export interface MicOptions {
  onLevel?: (level: number) => void;
  /** Called once when speech was heard and then `silenceMs` of continuous quiet followed. */
  onSilence?: () => void;
  /** Trailing silence that ends a take (default 3000 ms). */
  silenceMs?: number;
  /** Called once when no speech at all was heard within `initialWaitMs` (default 6000 ms). */
  onNoSpeech?: (stats: MicStats) => void;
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
  private fired = false;
  /** Samples of the 20 ms frame being filled. */
  private frame: Float32Array | null = null;
  private frameFill = 0;
  /** RMS of the last ~10 s of frames → noise floor = their 10th percentile. */
  private recent: number[] = [];
  private floor = 0;
  private peak = 0;
  private sink: GainNode | null = null;
  private resumed: Promise<void> | null = null;

  constructor(private opts: MicOptions = {}) {}

  /**
   * Create and resume the AudioContext NOW, synchronously inside the click / M keydown that started
   * the take (Safari and Chrome only allow audio to start from a user gesture). Called by start()
   * too, so it is safe to skip.
   */
  prime() {
    if (this.ctx) return;
    const Ctor: typeof AudioContext =
      window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor({ latencyHint: "interactive" });
    this.resumed = this.ctx.state === "running" ? Promise.resolve() : this.ctx.resume().catch(() => undefined);
  }

  get stats(): MicStats {
    return {
      peak: this.peak,
      voicedMs: this.voicedMs,
      elapsedMs: this.startedAt ? performance.now() - this.startedAt : 0,
      threshold: this.threshold(),
    };
  }

  async start(): Promise<void> {
    this.prime();
    // The context may NOT be created after getUserMedia: the permission prompt eats the gesture.
    this.stream = await openMicStream();
    if (!this.ctx) {
      // cancel() ran while the permission prompt was open.
      this.stream.getTracks().forEach((t) => t.stop());
      throw new DOMException("Recording was cancelled", "AbortError");
    }
    if (this.ctx.state !== "running") {
      await this.resumed;
      if ((this.ctx.state as string) !== "running") await this.ctx.resume();
    }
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
      const node = new AudioWorkletNode(this.ctx, "gaia-capture", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
      node.port.onmessage = (ev: MessageEvent<Float32Array>) => onBlock(ev.data);
      tail.connect(node);
      this.node = node;
    } else {
      const sp = this.ctx.createScriptProcessor(2048, 1, 1);
      sp.onaudioprocess = (ev) => onBlock(new Float32Array(ev.inputBuffer.getChannelData(0)));
      tail.connect(sp);
      this.node = sp;
    }
    // A silent terminal connection: without a path to the destination some engines stop pulling
    // the capture node and the take stays empty. Gain 0, so the learner never hears themself.
    this.sink = this.ctx.createGain();
    this.sink.gain.value = 0;
    this.node.connect(this.sink);
    this.sink.connect(this.ctx.destination);
    this.startedAt = performance.now();
    this.lastVoiceAt = this.startedAt;
  }

  /** Speech-onset threshold: 2.2× the adaptive noise floor, never below −56 dBFS. */
  private threshold(): number {
    return Math.max(VAD_ON_MIN, this.floor * VAD_ON_RATIO);
  }

  private onBlock(block: Float32Array) {
    if (!this.ctx) return;
    this.blocks.push(block);
    this.opts.onLevel?.(blockLevel(block));
    for (let i = 0; i < block.length; i++) {
      const a = Math.abs(block[i]);
      if (a > this.peak) this.peak = a;
    }
    // The VAD runs on 20 ms frames whatever the block size (128-sample worklet blocks are ~3 ms:
    // far too short – a single pitch period – to tell a voice from its own dips).
    const frameLen = Math.max(1, Math.round((this.ctx.sampleRate * VAD_FRAME_MS) / 1000));
    if (!this.frame || this.frame.length !== frameLen) {
      this.frame = new Float32Array(frameLen);
      this.frameFill = 0;
    }
    let voicedNow = false;
    for (let i = 0; i < block.length; ) {
      const n = Math.min(block.length - i, frameLen - this.frameFill);
      this.frame.set(block.subarray(i, i + n), this.frameFill);
      this.frameFill += n;
      i += n;
      if (this.frameFill < frameLen) break;
      this.frameFill = 0;
      if (this.onFrame(this.frame)) voicedNow = true;
    }
    const now = performance.now();
    if (voicedNow) this.lastVoiceAt = now;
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
      this.opts.onNoSpeech(this.stats);
      return;
    }
    if (this.opts.maxMs && elapsed >= this.opts.maxMs) {
      this.fired = true;
      this.opts.onMaxDuration?.();
    }
  }

  /** One 20 ms frame through the energy VAD; returns true when it is voiced. */
  private onFrame(frame: Float32Array): boolean {
    let sum = 0;
    for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
    const rms = Math.sqrt(sum / frame.length);
    // The floor is the 10th percentile of ALL recent frames: speech never fills more than ~90% of
    // ten seconds, so this stays on the room noise and the dips between words. A soft word onset
    // can't drag it up to the voice (the old block-rate EMA did, and then never heard the voice).
    this.recent.push(rms);
    if (this.recent.length > FLOOR_HISTORY) this.recent.shift();
    const sorted = [...this.recent].sort((a, b) => a - b);
    this.floor = sorted[Math.floor((sorted.length - 1) * 0.1)];
    // Hysteresis: voice starts above 2.2× the floor and only ends below 1.5×.
    const on = this.threshold();
    const off = Math.max(VAD_OFF_MIN, this.floor * VAD_OFF_RATIO);
    this.inVoice = this.inVoice ? rms > off : rms > on;
    if (!this.inVoice) return false;
    this.voicedMs += VAD_FRAME_MS;
    if (this.voicedMs >= 250) this.heardSpeech = true;
    return true;
  }

  /** Stop capturing and return the take as 16 kHz mono WAV. */
  async stop(): Promise<MicTake> {
    const rate = this.ctx?.sampleRate ?? ASSESSMENT_SAMPLE_RATE;
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.sink?.disconnect();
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
      peak: this.peak,
      speechMs: clean.speechMs,
    };
  }

  /** Abort without producing a take (e.g. permission revoked, navigation). */
  cancel() {
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.sink?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    this.blocks = [];
  }
}
