"use client";
import { EDITION } from "@/config/appEdition";

/**
 * Browser speech recognition, bound to THIS app's language: Gaia Chinese Studio listens for
 * Chinese (zh-CN), Gaia Japanese Studio for Japanese (ja-JP), Gaia Korean Studio for Korean (ko-KR).
 *
 * It runs next to the Web Audio capture (mic.ts) during a take. A fresh recognizer is created for
 * every take (a reused one keeps stale state between attempts). Where the browser has no speech
 * recognition, or it fails (Brave / Firefox / Arc, offline, blocked network), the take is still
 * scored from the audio alone ("Acoustic mode") — never reported as "no voice".
 */

export type RecognitionLang = "zh-CN" | "zh-TW" | "ja-JP" | "ko-KR";

export function recognitionLang(): RecognitionLang {
  return EDITION.locale;
}

export interface RecognitionOutcome {
  /** The browser offered speech recognition and it ran without an error. */
  supported: boolean;
  lang: RecognitionLang;
  /** Everything recognized in the take (final results, else the last interim one). */
  transcript: string;
  /** "no-speech", "network", "not-allowed", "unsupported", … */
  error?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence?: number;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [i: number]: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: { length: number; [i: number]: SpeechRecognitionResultLike };
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onsoundstart?: (() => void) | null;
  onspeechstart?: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => SpeechRecognitionLike;

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function recognitionSupported(): boolean {
  return recognitionCtor() !== null;
}

export interface RecognitionSession {
  /** Stop listening and resolve with what was heard (waits briefly for the final result). */
  finish(): Promise<RecognitionOutcome>;
  /** Throw everything away. */
  abort(): void;
  /** What has been recognized so far. */
  peek(): string;
  /** The recognizer reported sound or speech on its own input (independent of getUserMedia). */
  heardSound(): boolean;
  /** The last error the recognizer reported, if any. */
  lastError(): string | undefined;
}

/** Time allowed after stop() for the recognizer to deliver its final result. */
const FINAL_RESULT_MS = 1500;
/** Chrome ends a continuous session on its own after a pause; it is restarted this many times per take. */
const MAX_RESTARTS = 6;
/** Errors that restarting cannot fix. */
const FATAL = new Set(["not-allowed", "service-not-allowed", "language-not-supported", "bad-grammar"]);

export function startRecognition(lang: RecognitionLang = recognitionLang()): RecognitionSession {
  const Ctor = recognitionCtor();
  if (!Ctor) {
    const out: RecognitionOutcome = { supported: false, lang, transcript: "", error: "unsupported" };
    return { finish: async () => out, abort: () => undefined, peek: () => "", heardSound: () => false, lastError: () => "unsupported" };
  }
  /** Text from sessions that already ended (Chrome restarts), then the current session's results. */
  let committed = "";
  let finals: string[] = [];
  let interim = "";
  let error: string | undefined;
  let sound = false;
  let ended = false;
  let finishing = false;
  let restarts = 0;
  let onEnded: (() => void) | null = null;
  let rec: SpeechRecognitionLike;

  const current = () => finals.filter(Boolean).join("") + interim;

  const open = () => {
    const r = new Ctor();
    r.lang = lang;
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 3;
    finals = [];
    interim = "";
    r.onresult = (e) => {
      interim = "";
      sound = true;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        const text = res[0]?.transcript ?? "";
        if (res.isFinal) finals[i] = text;
        else interim += text;
      }
    };
    r.onsoundstart = () => {
      sound = true;
    };
    r.onspeechstart = () => {
      sound = true;
    };
    r.onerror = (e) => {
      // "aborted" is our own stop; "no-speech" just means a quiet stretch.
      if (e.error !== "aborted" && !(e.error === "no-speech" && error)) error = e.error;
    };
    r.onend = () => {
      if (r !== rec) return;
      // Keep listening for the whole take: Chrome closes continuous sessions after a pause.
      if (!finishing && restarts < MAX_RESTARTS && !(error && FATAL.has(error))) {
        committed += current();
        restarts++;
        try {
          open();
          return;
        } catch {
          /* fall through: treat as ended */
        }
      }
      committed += current();
      finals = [];
      interim = "";
      ended = true;
      onEnded?.();
    };
    rec = r;
    r.start();
  };

  try {
    open();
  } catch (err) {
    error = err instanceof Error ? err.name || "start-failed" : "start-failed";
    ended = true;
  }
  const text = () => (committed + current()).trim();
  const outcome = (): RecognitionOutcome => {
    const transcript = text();
    return { supported: !error || error === "no-speech" || Boolean(transcript), lang, transcript, error };
  };
  return {
    peek: text,
    heardSound: () => sound,
    lastError: () => error,
    finish() {
      finishing = true;
      if (ended) return Promise.resolve(outcome());
      return new Promise((resolve) => {
        const t = setTimeout(() => {
          try {
            rec.abort();
          } catch {
            /* already stopped */
          }
          resolve(outcome());
        }, FINAL_RESULT_MS);
        onEnded = () => {
          clearTimeout(t);
          resolve(outcome());
        };
        try {
          rec.stop();
        } catch {
          clearTimeout(t);
          resolve(outcome());
        }
      });
    },
    abort() {
      finishing = true;
      const r = rec;
      if (!r) return;
      r.onresult = null;
      r.onerror = null;
      r.onend = null;
      try {
        r.abort();
      } catch {
        /* already stopped */
      }
    },
  };
}
