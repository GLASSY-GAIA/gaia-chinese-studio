"use client";
import { cleanTake } from "./denoise";
import { blockLevel } from "./features";
import { encodeWav, resample } from "./wav";

/**
 * Web Audio microphone capture for speaking practice.
 *
 *   getUserMedia (chosen mic, echo cancel / noise suppress / AGC, mono; retried with `audio: true`)
 *     └─ MediaStreamSource ─ highpass 90 Hz ─ presence +2.5 dB @ 2.8 kHz ─ lowpass 7.8 kHz ─ compressor (−28 dB, 4:1)
 *          └─ ScriptProcessor(4096) ─ gain 0 ─ destination (the graph is always pulled)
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
 * Falls back to an AudioWorklet (inline blob module) where ScriptProcessor isn't available. An
 * AnalyserNode on the raw source gives a second, independent reading of the input level.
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
  /** Which capture track the take came from: the live Web Audio PCM, or the MediaRecorder copy. */
  source: "pcm" | "recorder" | "none";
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

/**
 * Inputs that are really loopbacks or virtual drivers: they open fine and then deliver digital
 * silence (Stereo Mix, OBS / VB-Audio cables, Steam, NVIDIA Broadcast with no source, …).
 */
const VIRTUAL_MIC = /stereo mix|what u hear|wave out|loopback|virtual|cable output|vb-audio|voicemeeter|steam streaming|obs|blackhole|soundflower|nvidia broadcast|krisp/i;

export function isVirtualMic(label: string): boolean {
  return VIRTUAL_MIC.test(label);
}

/** Real microphones first; virtual / loopback inputs last (never dropped: the learner may pick one). */
export function rankMics<T extends { label: string }>(mics: T[]): T[] {
  return [...mics].sort((a, b) => Number(isVirtualMic(a.label)) - Number(isVirtualMic(b.label)));
}

/** A freshly opened mic can deliver 150–350 ms of muted zeros while the hardware wakes up. */
export const UNMUTE_WAIT_MS = 300;

export function waitForUnmute(track: MediaStreamTrack, ms = UNMUTE_WAIT_MS): Promise<boolean> {
  if (!track.muted) return Promise.resolve(true);
  return new Promise((resolve) => {
    const done = (ok: boolean) => {
      clearTimeout(t);
      track.removeEventListener("unmute", onUnmute);
      resolve(ok);
    };
    const onUnmute = () => done(true);
    const t = setTimeout(() => done(!track.muted), ms);
    track.addEventListener("unmute", onUnmute);
  });
}

function voiceConstraints(deviceId?: string): MediaTrackConstraints {
  const audio: MediaTrackConstraints = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
  // "ideal", never "exact": browsers rotate device ids, and an exact miss would fail the take.
  if (deviceId) audio.deviceId = { ideal: deviceId };
  return audio;
}

/**
 * Open the microphone: the chosen device with voice processing, falling back to any mic. With no
 * saved choice, a default that turns out to be a virtual / loopback input is swapped for the first
 * real microphone.
 */
export async function openMicStream(deviceId = getMicDeviceId()): Promise<MediaStream> {
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: voiceConstraints(deviceId) });
  } catch (err) {
    const name = err instanceof DOMException || err instanceof Error ? err.name : "";
    // A remembered mic that was unplugged, or constraints the device can't meet: use any mic.
    if (name !== "OverconstrainedError" && name !== "ConstraintNotSatisfiedError" && !(deviceId && name === "NotFoundError")) throw err;
    if (deviceId) setMicDeviceId("");
    deviceId = "";
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  }
  if (!deviceId) stream = await avoidVirtualDefault(stream);
  const track = stream.getAudioTracks()[0];
  if (!track || track.readyState !== "live") {
    stream.getTracks().forEach((t) => t.stop());
    throw new DOMException("The microphone track is not live", "NotReadableError");
  }
  track.enabled = true;
  return stream;
}

async function avoidVirtualDefault(stream: MediaStream): Promise<MediaStream> {
  const label = stream.getAudioTracks()[0]?.label ?? "";
  if (!label || !isVirtualMic(label) || !navigator.mediaDevices.enumerateDevices) return stream;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const real = devices.find((d) => d.kind === "audioinput" && d.deviceId && d.deviceId !== "default" && d.deviceId !== "communications" && d.label && !isVirtualMic(d.label));
    if (!real) return stream;
    const next = await navigator.mediaDevices.getUserMedia({ audio: { ...voiceConstraints(), deviceId: { exact: real.deviceId } } });
    stream.getTracks().forEach((t) => t.stop());
    return next;
  } catch {
    return stream;
  }
}

/** A container the browser can record AND decode again (Chrome/Firefox: WebM-Opus, Safari: MP4). */
export function recorderMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  for (const t of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]) {
    try {
      if (MediaRecorder.isTypeSupported(t)) return t;
    } catch {
      /* older engines throw on unknown types */
    }
  }
  return undefined;
}

/** Decode a recorded blob to mono PCM at `rate` (OfflineAudioContext: no running context, no gesture needed). */
export async function decodeToMono(blob: Blob, rate: number): Promise<Float32Array> {
  const data = await blob.arrayBuffer();
  const Offline: typeof OfflineAudioContext =
    window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  const ctx = new Offline(1, 1, rate);
  const buf = await ctx.decodeAudioData(data);
  if (buf.numberOfChannels === 1) return buf.getChannelData(0).slice();
  const out = new Float32Array(buf.length);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const ch = buf.getChannelData(c);
    for (let i = 0; i < ch.length; i++) out[i] += ch[i] / buf.numberOfChannels;
  }
  return out;
}

function peakOf(x: Float32Array): number {
  let p = 0;
  for (let i = 0; i < x.length; i++) {
    const a = Math.abs(x[i]);
    if (a > p) p = a;
  }
  return p;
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
  /** Raw-input analyser (before the clean-up chain): a second, independent view of the signal. */
  private analyser: AnalyserNode | null = null;
  private analyserBuf: Float32Array<ArrayBuffer> | null = null;
  private analyserPeak = 0;
  /** The mic was released mid-take (flat input: the recognizer carries on alone). */
  private released = false;
  private track: MediaStreamTrack | null = null;
  /** The track stayed muted by the OS / hardware after the wake-up wait. */
  private mutedAtStart = false;

  constructor(private opts: MicOptions = {}) {}

  /** Track B: a MediaRecorder copy of the raw mic stream, independent of the Web Audio graph. */
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private cancelled = false;

  get stats(): MicStats {
    return {
      peak: this.peak,
      voicedMs: this.voicedMs,
      elapsedMs: this.startedAt ? performance.now() - this.startedAt : 0,
      threshold: this.threshold(),
    };
  }

  /** True once live PCM blocks have carried any signal (the meter / VAD are working). */
  get liveSignal(): boolean {
    return this.livePeak >= 0.001;
  }

  /** Highest raw peak seen so far by the PCM tap or the analyser. */
  get livePeak(): number {
    const a = this.analyser;
    const buf = this.analyserBuf;
    if (a && buf && this.ctx) {
      a.getFloatTimeDomainData(buf);
      for (let i = 0; i < buf.length; i++) {
        const v = Math.abs(buf[i]);
        if (v > this.analyserPeak) this.analyserPeak = v;
      }
    }
    return Math.max(this.peak, this.analyserPeak);
  }

  /** What the take knows about the device, for a precise error message. */
  get device(): { label: string; muted: boolean; released: boolean } {
    return { label: this.track?.label ?? "", muted: this.mutedAtStart || Boolean(this.track?.muted), released: this.released };
  }

  /** Milliseconds since the mic opened. */
  get elapsedMs(): number {
    return this.startedAt ? performance.now() - this.startedAt : 0;
  }

  /**
   * Hand the microphone back to the OS mid-take. Some single-client audio drivers feed zeros to
   * getUserMedia while the speech recognizer holds the device (or the reverse): with the stream
   * closed, the recognizer gets the device to itself. The take then ends with no audio.
   */
  releaseMic() {
    if (this.released) return;
    this.released = true;
    const rec = this.recorder;
    this.recorder = null;
    try {
      if (rec && rec.state !== "inactive") rec.stop();
    } catch {
      /* already stopped */
    }
    this.chunks = [];
    this.blocks = [];
    this.teardown();
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
  }

  async start(): Promise<void> {
    this.cancelled = false;
    this.stream = await openMicStream();
    if (this.cancelled) {
      // cancel() ran while the permission prompt was open.
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
      throw new DOMException("Recording was cancelled", "AbortError");
    }
    // A just-opened device may deliver muted zeros while it wakes up: wait (≤ 300 ms) for it.
    this.track = this.stream.getAudioTracks()[0] ?? null;
    if (this.track) this.mutedAtStart = !(await waitForUnmute(this.track));
    if (this.cancelled) {
      this.stream?.getTracks().forEach((t) => t.stop());
      this.stream = null;
      throw new DOMException("Recording was cancelled", "AbortError");
    }
    this.startedAt = performance.now();
    this.lastVoiceAt = this.startedAt;
    // Track B first: it only needs the stream, so a Web Audio problem can never lose the take.
    const mimeType = recorderMimeType();
    if (mimeType !== undefined || typeof MediaRecorder !== "undefined") {
      try {
        const rec = new MediaRecorder(this.stream, mimeType ? { mimeType } : undefined);
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size) this.chunks.push(e.data);
        };
        rec.start(500);
        this.recorder = rec;
      } catch {
        this.recorder = null;
      }
    }
    // Track A of the audio: live PCM for the meter, the silence auto-stop and the cleanest take.
    // Created AFTER getUserMedia (as in the version that worked): a context opened before the mic
    // can be left on the old device format when the mic switches the headset / sample rate.
    try {
      await this.startLiveGraph(this.stream);
    } catch (err) {
      if (!this.recorder) throw err;
      // The recorder still has the take; only the live meter is lost.
      console.warn("[mic] live audio graph unavailable, using the recorded copy", err);
    }
  }

  private async startLiveGraph(stream: MediaStream) {
    const Ctor: typeof AudioContext =
      window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor({ latencyHint: "interactive" });
    this.ctx = ctx;
    if (ctx.state !== "running") {
      // Never hang on resume(): a context the browser keeps suspended just means no live meter.
      await Promise.race([ctx.resume().catch(() => undefined), new Promise((r) => setTimeout(r, 1500))]);
    }
    this.source = ctx.createMediaStreamSource(stream);
    try {
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyserBuf = new Float32Array(this.analyser.fftSize);
      this.source.connect(this.analyser);
    } catch {
      this.analyser = null;
    }
    this.chain = buildCleanupChain(ctx);
    this.source.connect(this.chain.input);
    const tail = this.chain.output;
    const onBlock = (block: Float32Array) => this.onBlock(block);
    let node: AudioNode | null = null;
    // A ScriptProcessor first: self-contained, no module to load (CSP, extensions and some
    // browsers break worklet modules), and it runs on every engine. The worklet is the fallback.
    if (typeof ctx.createScriptProcessor === "function") {
      try {
        const sp = ctx.createScriptProcessor(4096, 1, 1);
        sp.onaudioprocess = (ev) => onBlock(new Float32Array(ev.inputBuffer.getChannelData(0)));
        node = sp;
      } catch {
        node = null;
      }
    }
    if (!node && ctx.audioWorklet) {
      try {
        const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
        try {
          await ctx.audioWorklet.addModule(url);
        } finally {
          URL.revokeObjectURL(url);
        }
        const w = new AudioWorkletNode(ctx, "gaia-capture", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
        w.port.onmessage = (ev: MessageEvent<Float32Array>) => onBlock(ev.data);
        node = w;
      } catch {
        node = null; // CSP or an old engine: use the ScriptProcessor below
      }
    }
    if (!node) throw new Error("No audio processing node available");
    tail.connect(node);
    // Kept on the instance (never only in a closure) so it can't be garbage-collected mid-take, and
    // routed to the destination through gain 0 so the engine keeps pulling it every quantum.
    this.node = node;
    this.sink = ctx.createGain();
    this.sink.gain.value = 0;
    node.connect(this.sink);
    this.sink.connect(ctx.destination);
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

  /** Peak (0–1) of what MediaRecorder has captured so far; null when it can't be measured yet. */
  async recordedPeak(): Promise<number | null> {
    if (!this.chunks.length) return null;
    try {
      const blob = new Blob(this.chunks, { type: this.recorder?.mimeType || this.chunks[0].type });
      return peakOf(await decodeToMono(blob, ASSESSMENT_SAMPLE_RATE));
    } catch {
      return null;
    }
  }

  private stopRecorder(): Promise<Blob | null> {
    const rec = this.recorder;
    this.recorder = null;
    if (!rec) return Promise.resolve(null);
    return new Promise((resolve) => {
      const done = () => resolve(this.chunks.length ? new Blob(this.chunks, { type: rec.mimeType || this.chunks[0].type }) : null);
      if (rec.state === "inactive") return done();
      const t = setTimeout(done, 1500);
      rec.onstop = () => {
        clearTimeout(t);
        done();
      };
      try {
        rec.stop();
      } catch {
        clearTimeout(t);
        done();
      }
    });
  }

  private teardown() {
    this.analyser?.disconnect();
    this.analyser = null;
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.sink?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }

  /**
   * Stop capturing and return the take as 16 kHz mono WAV. The live PCM is used when it carried
   * signal; otherwise the MediaRecorder copy is decoded, so a silent Web Audio graph never loses a
   * take the microphone really recorded.
   */
  async stop(): Promise<MicTake> {
    const rate = this.ctx?.sampleRate ?? ASSESSMENT_SAMPLE_RATE;
    const recorded = this.stopRecorder();
    this.analyser?.disconnect();
    this.analyser = null;
    this.source?.disconnect();
    this.chain?.output.disconnect();
    this.node?.disconnect();
    this.sink?.disconnect();
    const blob = await recorded;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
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
    this.chunks = [];
    let raw = resample(all, rate, ASSESSMENT_SAMPLE_RATE);
    let peak = this.peak;
    let source: MicTake["source"] = raw.length ? "pcm" : "none";
    if (peak < 0.001 && blob) {
      try {
        const decoded = await decodeToMono(blob, ASSESSMENT_SAMPLE_RATE);
        const p = peakOf(decoded);
        if (p > peak || !raw.length) {
          raw = decoded;
          peak = p;
          source = "recorder";
        }
      } catch (err) {
        console.warn("[mic] could not decode the recorded copy", err);
      }
    }
    const elapsedMs = this.startedAt ? performance.now() - this.startedAt : 0;
    const clean = cleanTake(raw, ASSESSMENT_SAMPLE_RATE);
    return {
      samples: clean.samples,
      wav: new Blob([encodeWav(clean.samples, ASSESSMENT_SAMPLE_RATE)], { type: "audio/wav" }),
      // Practice time counts the whole take, not just the trimmed speech.
      durationMs: Math.max((raw.length / ASSESSMENT_SAMPLE_RATE) * 1000, raw.length ? 0 : elapsedMs),
      snrDb: clean.snrDb,
      noisy: clean.noisy,
      peak,
      speechMs: clean.speechMs,
      source,
    };
  }

  /** Abort without producing a take (e.g. permission revoked, navigation). */
  cancel() {
    this.cancelled = true;
    const rec = this.recorder;
    this.recorder = null;
    try {
      if (rec && rec.state !== "inactive") rec.stop();
    } catch {
      /* already stopped */
    }
    this.chunks = [];
    this.teardown();
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    this.blocks = [];
  }
}
