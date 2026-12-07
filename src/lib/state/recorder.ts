"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { MicCapture } from "../audio/mic";
import type { ContentSentence } from "../types/domain";
import { useAmbient } from "./ambient";
import { usePlayer } from "./player";
import { useSettings } from "./settings";
import { useSpeaking } from "./speaking";
import { setPracticeLock, useVideo } from "./video";

/**
 * Microphone state for speaking practice. There is exactly ONE MicCapture at a time, bound to one
 * PracticeTarget. A target is keyed by `key` (a saved item id on SAVE / Luyện nói, the sentence id
 * elsewhere), so two cards that show the same sentence never share a recording or a result.
 */

export interface PracticeTarget {
  /** Unique practice key: results, recording state and UI are scoped to it. */
  key: string;
  sentence: ContentSentence;
  /** Set when the take belongs to a saved snippet: the score is committed to its SRS schedule. */
  savedItemId?: string;
}

export const targetFor = (sentence: ContentSentence, savedItemId?: string): PracticeTarget => ({
  key: savedItemId ?? sentence.id,
  sentence,
  savedItemId,
});

export interface Take {
  blob: Blob; // 16 kHz mono WAV
  url: string;
  durationMs: number;
  snrDb?: number;
  noisy?: boolean;
  targetKey: string | null;
  createdAt: number;
}

interface RecorderState {
  recording: boolean;
  /** Practice key of the active target (null = free take). */
  targetKey: string | null;
  startedAt: number;
  level: number; // 0–1 input meter
  lastTake: Take | null;
  error: string | null;
  start(target: PracticeTarget | null): Promise<void>;
  stop(): Promise<void>;
  /** Stop and throw the take away (e.g. the card it belonged to left the screen). */
  cancel(): void;
  toggle(target: PracticeTarget | null): Promise<void>;
}

/** Hard cap for one take (a safety net, far beyond any sentence). */
const MAX_TAKE_MS = 60_000;
/** Auto-stop only after this much continuous silence following real speech. */
export const TRAILING_SILENCE_MS = 3000;
/** Time to read the sentence and take a breath before the first word. */
export const INITIAL_WAIT_MS = 6000;
let mic: MicCapture | null = null;
let target: PracticeTarget | null = null;
let levelRaf = 0;
let pendingLevel = 0;

function micError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : "";
  if (name === "NotAllowedError") return L("Bạn chưa cho phép dùng micro", "Microphone permission wasn't granted");
  if (name === "NotFoundError") return L("Không tìm thấy micro", "No microphone found");
  return err instanceof Error ? err.message : L("Không truy cập được micro", "Couldn't access the microphone");
}

export const useRecorder = create<RecorderState>((set, get) => ({
  recording: false,
  targetKey: null,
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
      useAmbient.getState().setDuckReason("mic", true);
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
      silenceMs: TRAILING_SILENCE_MS,
      initialWaitMs: INITIAL_WAIT_MS,
      onNoSpeech: autoStopOnSilence
        ? () => {
            get().cancel();
            set({ error: L("Chưa nghe thấy giọng nói — bấm Luyện nói để thử lại.", "No voice heard. Press Speak to try again.") });
          }
        : undefined,
      maxMs: MAX_TAKE_MS,
      onMaxDuration: () => void get().stop(),
    });
    mic = capture;
    target = t;
    set({ recording: true, targetKey: t?.key ?? null, startedAt: Date.now(), error: null });
    try {
      await capture.start();
    } catch (err) {
      capture.cancel();
      if (mic === capture) {
        mic = null;
        target = null;
      }
      useAmbient.getState().setDuckReason("mic", false);
      set({ recording: false, targetKey: null, error: micError(err) });
    }
  },
  async stop() {
    const capture = mic;
    if (!get().recording || !capture) return;
    mic = null;
    const t = target;
    target = null;
    set({ recording: false, targetKey: null, level: 0 });
    useAmbient.getState().setDuckReason("mic", false);
    const take = await capture.stop();
    const prev = get().lastTake;
    // Takes attached to a target are owned (and revoked) by the speaking store.
    if (prev && !prev.targetKey) URL.revokeObjectURL(prev.url);
    const next: Take = { blob: take.wav, url: URL.createObjectURL(take.wav), durationMs: take.durationMs, snrDb: take.snrDb, noisy: take.noisy, targetKey: t?.key ?? null, createdAt: Date.now() };
    set({ lastTake: next });
    if (t) await useSpeaking.getState().assessTake(t, { blob: next.blob, url: next.url, durationMs: next.durationMs, snrDb: take.snrDb, noisy: take.noisy });
  },
  cancel() {
    const capture = mic;
    if (!capture) return;
    mic = null;
    target = null;
    capture.cancel();
    useAmbient.getState().setDuckReason("mic", false);
    set({ recording: false, targetKey: null, level: 0 });
  },
  async toggle(t) {
    if (get().recording) {
      // Pressing a DIFFERENT card's button while recording stops the current take only;
      // it never starts a second recognizer.
      await get().stop();
      return;
    }
    await get().start(t);
  },
}));

// While a take is being recorded the merged video chunk is locked in place.
useRecorder.subscribe((s) => setPracticeLock(s.recording));
