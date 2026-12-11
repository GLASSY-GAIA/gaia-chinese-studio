"use client";
import { create } from "zustand";
import { MicCapture } from "../audio/mic";
import type { ContentSentence } from "../types/domain";
import { useAmbient } from "./ambient";
import { usePlayer } from "./player";
import { useSettings } from "./settings";
import { useSpeaking } from "./speaking";
import { useVideo } from "./video";

/**
 * Microphone state for speaking practice. Opening the mic ducks the ambient studio first; a take
 * that belongs to a sentence is sent straight to assessment (see ./speaking).
 */

export interface Take {
  blob: Blob; // 16 kHz mono WAV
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
  start(target: ContentSentence | null): Promise<void>;
  stop(): Promise<void>;
  toggle(target: ContentSentence | null): Promise<void>;
}

const MAX_TAKE_MS = 30_000;
let mic: MicCapture | null = null;
let target: ContentSentence | null = null;
let levelRaf = 0;
let pendingLevel = 0;

function micError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : "";
  if (name === "NotAllowedError") return "Bạn chưa cho phép dùng micro";
  if (name === "NotFoundError") return "Không tìm thấy micro";
  return err instanceof Error ? err.message : "Không truy cập được micro";
}

export const useRecorder = create<RecorderState>((set, get) => ({
  recording: false,
  sentenceId: null,
  startedAt: 0,
  level: 0,
  lastTake: null,
  error: null,
  async start(t) {
    if (get().recording || mic) return;
    const { autoStopOnSilence } = useSettings.getState().settings;
    // Don't record the sentence audio over the learner's own voice.
    if (usePlayer.getState().playing) usePlayer.getState().pause();
    if (useVideo.getState().playing) useVideo.getState().pause();
    // Duck FIRST so ambient is already fading while the permission prompt/mic opens.
    try {
      useAmbient.getState().duck(0);
    } catch {
      /* audio engine not yet created – nothing to duck */
    }
    const capture = new MicCapture({
      // Meter updates are throttled to one store write per frame.
      onLevel: (l) => {
        pendingLevel = Math.max(pendingLevel, l);
        if (!levelRaf)
          levelRaf = requestAnimationFrame(() => {
            levelRaf = 0;
            set({ level: pendingLevel });
            pendingLevel = 0;
          });
      },
      onSilence: autoStopOnSilence ? () => void get().stop() : undefined,
      maxMs: MAX_TAKE_MS,
      onMaxDuration: () => void get().stop(),
    });
    mic = capture;
    target = t;
    set({ recording: true, sentenceId: t?.id ?? null, startedAt: Date.now(), error: null });
    try {
      await capture.start();
    } catch (err) {
      capture.cancel();
      mic = null;
      target = null;
      useAmbient.getState().unduck();
      set({ recording: false, sentenceId: null, error: micError(err) });
    }
  },
  async stop() {
    const capture = mic;
    if (!get().recording || !capture) return;
    mic = null;
    const t = target;
    target = null;
    set({ recording: false, level: 0 });
    useAmbient.getState().unduck();
    const take = await capture.stop();
    const prev = get().lastTake;
    // Takes attached to a sentence are owned (and revoked) by the speaking store.
    if (prev && !prev.sentenceId) URL.revokeObjectURL(prev.url);
    const next: Take = { blob: take.wav, url: URL.createObjectURL(take.wav), durationMs: take.durationMs, sentenceId: t?.id ?? null, createdAt: Date.now() };
    set({ lastTake: next });
    if (t) await useSpeaking.getState().assessTake(t, { blob: next.blob, url: next.url, durationMs: next.durationMs });
  },
  async toggle(t) {
    if (get().recording) await get().stop();
    else await get().start(t);
  },
}));
