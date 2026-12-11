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

export interface RecognitionSession {
  /** Stop listening and resolve with what was heard (waits briefly for the final result). */
  finish(): Promise<RecognitionOutcome>;
  /** Throw everything away. */
  abort(): void;
  /** What has been recognized so far. */
  peek(): string;
}

/** Time allowed after stop() for the recognizer to deliver its final result. */
const FINAL_RESULT_MS = 1500;

export function startRecognition(lang: RecognitionLang = recognitionLang()): RecognitionSession {
  const Ctor = recognitionCtor();
  if (!Ctor) {
    const out: RecognitionOutcome = { supported: false, lang, transcript: "", error: "unsupported" };
    return { finish: async () => out, abort: () => undefined, peek: () => "" };
  }
  const rec = new Ctor();
  rec.lang = lang;
  rec.continuous = true;
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  const finals: string[] = [];
  let interim = "";
  let error: string | undefined;
  let ended = false;
  let onEnded: (() => void) | null = null;
  rec.onresult = (e) => {
    interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      const text = r[0]?.transcript ?? "";
      if (r.isFinal) finals[i] = text;
      else interim += text;
    }
  };
  rec.onerror = (e) => {
    // "no-speech" and "aborted" are not failures of the recognizer itself.
    if (e.error !== "aborted") error = e.error;
  };
  rec.onend = () => {
    ended = true;
    onEnded?.();
  };
  try {
    rec.start();
  } catch (err) {
    error = err instanceof Error ? err.name || "start-failed" : "start-failed";
    ended = true;
  }
  const outcome = (): RecognitionOutcome => {
    const transcript = (finals.filter(Boolean).join("") || interim).trim();
    return { supported: !error || error === "no-speech" || Boolean(transcript), lang, transcript, error };
  };
  return {
    peek: () => (finals.filter(Boolean).join("") + interim).trim(),
    finish() {
      if (ended) return Promise.resolve(outcome());
      return new Promise((resolve) => {
        const t = setTimeout(() => {
          rec.abort();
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
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try {
        rec.abort();
      } catch {
        /* already stopped */
      }
    },
  };
}
