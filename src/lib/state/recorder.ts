"use client";
import { create } from "zustand";
import { useAmbient } from "./ambient";
import { useSettings } from "./settings";

/**
 * Microphone capture (Phase 1 scope: capture + ambient ducking + playback of
 * the take). Assessment and scoring UI arrive in Phase 2 and plug into
 * `lastTake` via ISpeechAssessmentProvider.
 */

export interface Take {
  blob: Blob;
  url: string;
  durationMs: number;
  sentenceId: string | null;
  createdAt: number;
}

interface RecorderState {
  recording: boolean;
  sentenceId: string | null;
  startedAt: number;
  level: number; // 0–1 input meter
  lastTake: Take | null;
  error: string | null;
  start(sentenceId: string | null): Promise<void>;
  stop(): void;
  toggle(sentenceId: string | null): Promise<void>;
}

let recorder: MediaRecorder | null = null;
let stream: MediaStream | null = null;
let chunks: Blob[] = [];
let meterRaf = 0;

export const useRecorder = create<RecorderState>((set, get) => ({
  recording: false,
  sentenceId: null,
  startedAt: 0,
  level: 0,
  lastTake: null,
  error: null,
  async start(sentenceId) {
    if (get().recording) return;
    // Duck FIRST so ambient is already fading while the permission prompt/mic opens.
    const duckLevel = useSettings.getState().settings.ambientDuckLevel;
    try {
      useAmbient.getState().duck(duckLevel);
    } catch {
      /* audio engine not yet created – nothing to duck */
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch (err) {
      useAmbient.getState().unduck();
      set({ error: err instanceof Error ? err.message : "Không truy cập được micro" });
      return;
    }
    chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
    const startedAt = performance.now();
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: recorder?.mimeType || "audio/webm" });
      const prev = get().lastTake;
      if (prev) URL.revokeObjectURL(prev.url);
      set({
        lastTake: { blob, url: URL.createObjectURL(blob), durationMs: performance.now() - startedAt, sentenceId, createdAt: Date.now() },
      });
      stream?.getTracks().forEach((t) => t.stop());
      stream = null;
    };
    recorder.start(250);
    // Input level meter.
    const actx = new AudioContext();
    const analyser = actx.createAnalyser();
    analyser.fftSize = 512;
    actx.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128) / 128);
      set({ level: peak });
      if (get().recording) meterRaf = requestAnimationFrame(tick);
      else void actx.close();
    };
    set({ recording: true, sentenceId, startedAt: Date.now(), error: null });
    meterRaf = requestAnimationFrame(tick);
  },
  stop() {
    if (!get().recording) return;
    cancelAnimationFrame(meterRaf);
    recorder?.stop();
    recorder = null;
    set({ recording: false, level: 0 });
    useAmbient.getState().unduck();
  },
  async toggle(sentenceId) {
    if (get().recording) get().stop();
    else await get().start(sentenceId);
  },
}));
