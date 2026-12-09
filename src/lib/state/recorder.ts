"use client";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { MicCapture, type MicStats } from "../audio/mic";
import { startRecognition, type RecognitionSession } from "../speech/recognition";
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
/** Pause between releasing playback and opening the mic. */
export const HANDOFF_MS = 120;
let mic: MicCapture | null = null;
let target: PracticeTarget | null = null;
/** The take's speech recognizer (this app's language), recreated for every take. */
let recognizer: RecognitionSession | null = null;
/** Watches a take whose live meter is silent (see startBlindWatch). */
let blindTimer: ReturnType<typeof setInterval> | null = null;

function stopBlindWatch() {
  if (blindTimer) clearInterval(blindTimer);
  blindTimer = null;
}

/** With no live signal, a take is ended by the recognizer going quiet, or after this long. */
export const BLIND_MAX_MS = 15_000;
export const BLIND_TRANSCRIPT_IDLE_MS = 2500;
let levelRaf = 0;
let pendingLevel = 0;

/** Below this raw peak the selected input delivers digital silence (muted / wrong device). */
export const SILENT_PEAK = 0.001;
/** A take shorter than this is a mis-tap, not an attempt. */
export const MIN_TAKE_MS = 300;

export const recorderMessages = {
  blocked: () =>
    L(
      "Micro đang bị chặn — hãy cho phép dùng micro trong cài đặt trang web của trình duyệt.",
      "Microphone permission blocked. Allow mic access in your browser's site settings.",
    ),
  notFound: () => L("Không tìm thấy micro — hãy cắm micro rồi thử lại.", "No microphone found. Connect a mic and try again."),
  busy: () =>
    L(
      "Micro đang được ứng dụng khác dùng — hãy đóng ứng dụng đó hoặc chọn micro khác trong 🎙 Luyện nói.",
      "The microphone is in use by another app. Close it or pick another mic in 🎙 Speaking settings.",
    ),
  silent: () =>
    L(
      "Micro không thu được âm thanh nào — hãy kiểm tra micro đã chọn (⚙ Giọng & Đọc) và quyền micro của hệ điều hành cho trình duyệt.",
      "The microphone delivered no sound at all. Check the selected mic (⚙ Voice & Reading) and your operating system's microphone permission for the browser.",
    ),
  tooShort: () =>
    L("Bản ghi quá ngắn — hãy đọc trọn câu rồi mới bấm dừng.", "Recording too short. Read the full sentence before you stop."),
  noVoice: () =>
    L(
      "Micro chỉ nghe thấy tiếng ồn nền — hãy nói gần micro hơn hoặc chọn micro khác trong 🎙 Luyện nói.",
      "The mic only picks up background noise. Speak closer, or pick another mic in 🎙 Speaking settings.",
    ),
};

/** A specific, actionable reason instead of a generic "no voice". Null = nothing to report (cancelled). */
export function micError(err: unknown): string | null {
  const name = err instanceof DOMException || err instanceof Error ? err.name : "";
  if (name === "AbortError") return null;
  if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") return recorderMessages.blocked();
  if (name === "NotFoundError" || name === "DevicesNotFoundError" || name === "OverconstrainedError") return recorderMessages.notFound();
  if (name === "NotReadableError" || name === "TrackStartError") return recorderMessages.busy();
  return err instanceof Error && err.message ? err.message : L("Không truy cập được micro", "Couldn't access the microphone");
}

/**
 * Nothing crossed the speech threshold within the first seconds. Tell a dead input apart from a
 * quiet one, and score a take that did hold some voice instead of throwing it away.
 */
export function noSpeechOutcome(stats: MicStats): "silent" | "score" | "noVoice" {
  if (stats.peak < SILENT_PEAK) return "silent";
  if (stats.voicedMs >= 100) return "score";
  return "noVoice";
}

/**
 * While the live meter shows no signal (a Web Audio graph some browsers / headsets leave silent),
 * the take is still being recorded by MediaRecorder and heard by the recognizer. This watch ends it:
 * once the recognizer has words and then nothing new for 2.5 s, or after 15 s, or at the cap.
 */
function startBlindWatch(capture: MicCapture, autoStop: boolean) {
  stopBlindWatch();
  const startedAt = Date.now();
  let lastText = "";
  let lastChange = startedAt;
  let probing = false;
  let lastProbe = 0;
  blindTimer = setInterval(() => {
    if (mic !== capture) return stopBlindWatch();
    const now = Date.now();
    if (now - startedAt >= MAX_TAKE_MS) return void useRecorder.getState().stop();
    if (capture.liveSignal || !autoStop) return;
    const text = recognizer?.peek() ?? "";
    if (text !== lastText) {
      lastText = text;
      lastChange = now;
    }
    if (text && now - lastChange >= BLIND_TRANSCRIPT_IDLE_MS) return void useRecorder.getState().stop();
    if (now - startedAt >= BLIND_MAX_MS) return void useRecorder.getState().stop();
    // A dead microphone shouldn't make the learner wait 15 s: once the recorded copy shows no
    // sound at all and the recognizer has nothing either, end the take now (stop() says why).
    if (!text && !probing && now - startedAt >= INITIAL_WAIT_MS && now - lastProbe >= 2000) {
      probing = true;
      lastProbe = now;
      void capture.recordedPeak().then((p) => {
        probing = false;
        if (mic === capture && p !== null && p < SILENT_PEAK && !capture.liveSignal && !recognizer?.peek()) void useRecorder.getState().stop();
      });
    }
  }, 250);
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
    // Release any other text-to-speech (word look-ups, previews) so the mic hears only the learner.
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    // Duck FIRST so ambient is already fading while the permission prompt/mic opens.
    try {
      useAmbient.getState().setDuckReason("mic", true);
    } catch {
      /* audio engine not yet created – nothing to duck */
    }
    // Let the browser / OS hand the audio device from playback to capture (Bluetooth headsets
    // switch profile) before the mic opens.
    await new Promise((r) => setTimeout(r, HANDOFF_MS));
    if (get().recording || mic) return;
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
        ? (stats) => {
            const outcome = noSpeechOutcome(stats);
            // The recognizer understood words: that is speech, whatever the level meter thought.
            if (outcome === "score" || recognizer?.peek()) return void get().stop();
            // The live meter reads 0%: that alone is not a verdict. The MediaRecorder copy and the
            // recognizer keep running and the blind watch ends the take; the verdict comes at stop().
            if (outcome === "silent") return;
            // Only background noise so far: end the take and let the full pipeline (clean-up,
            // recorded copy, recognizer) judge it, instead of throwing it away here.
            void get().stop();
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
      // Listen for THIS app's language (zh-CN / ja-JP / ko-KR) once the mic is open: a fresh
      // recognizer per take, next to the audio capture that is scored and played back.
      if (t && mic === capture) {
        recognizer?.abort();
        recognizer = startRecognition();
      }
      if (mic === capture) startBlindWatch(capture, autoStopOnSilence);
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
    stopBlindWatch();
    mic = null;
    const t = target;
    target = null;
    set({ recording: false, targetKey: null, level: 0 });
    useAmbient.getState().setDuckReason("mic", false);
    const rec = recognizer;
    recognizer = null;
    const [take, recognition] = await Promise.all([capture.stop(), rec ? rec.finish() : Promise.resolve(undefined)]);
    // An error only when EVERY track came back empty: the live PCM, the MediaRecorder copy and
    // the speech recognizer. A transcript alone is enough to score the take.
    const heard = Boolean(recognition?.transcript?.trim());
    const audioSilent = take.peak < SILENT_PEAK;
    if (!heard && (audioSilent || take.durationMs < MIN_TAKE_MS)) {
      set({ error: audioSilent && take.durationMs >= MIN_TAKE_MS ? recorderMessages.silent() : recorderMessages.tooShort() });
      return;
    }
    const prev = get().lastTake;
    // Takes attached to a target are owned (and revoked) by the speaking store.
    if (prev && !prev.targetKey) URL.revokeObjectURL(prev.url);
    const next: Take = { blob: take.wav, url: URL.createObjectURL(take.wav), durationMs: take.durationMs, snrDb: take.snrDb, noisy: take.noisy, targetKey: t?.key ?? null, createdAt: Date.now() };
    set({ lastTake: next });
    if (t) await useSpeaking.getState().assessTake(t, { blob: next.blob, url: next.url, durationMs: next.durationMs, snrDb: take.snrDb, noisy: take.noisy && !audioSilent, recognition, audioSilent });
  },
  cancel() {
    const capture = mic;
    if (!capture) return;
    stopBlindWatch();
    mic = null;
    target = null;
    recognizer?.abort();
    recognizer = null;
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
