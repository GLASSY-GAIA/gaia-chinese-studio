"use client";
import { EDITION } from "@/config/appEdition";
import { sanitizeForTts } from "../nlp/text";
import { deviceDefaultVoiceOk, devicePitch, deviceRate, preparedDeviceVoice } from "../services/device-voice";
import { stopSpeaking } from "../services/speak-word";
import { loadWordAudio, warmWordAudioDisk, wordAudioHot, wordAudioKey, wordAudioOnDisk } from "../services/word-audio";
import { useSettings } from "../state/settings";
import type { UserSettings, VoiceConfig } from "../types/domain";
import { getAudioEngine, peekAudioEngine } from "./engine";

/**
 * Instant word pronunciation (click a word → hear it in well under 20 ms).
 *
 * Called synchronously from the word click, before the dictionary lookup, stroke order or Tatoeba
 * examples start. Nothing on the click path waits for the network:
 *
 *   Tier 1  in-memory LRU of decoded AudioBuffers (300 words): started in the same task through a
 *           dedicated low-latency AudioContext (latencyHint "interactive"), no <audio> element.
 *   Tier 2  IndexedDB `gaia_studio_word_tts_cache`: a key index loaded at startup says at once
 *           whether the word is on disk; if so the bytes are read, decoded and played (a few ms).
 *   Tier 3  not cached anywhere: the device's best voice for the app's language (chosen once at
 *           startup and on `voiceschanged`, never looked up on click) speaks the word right away,
 *           while /api/tts is fetched in the background so every later click plays the HD voice.
 *
 * `prefetchWords` warms Tier 1 for the words in view (idle time, two at a time), so even the first
 * click in a lesson is usually a Tier 1 hit.
 */

export type WordAudioTier = "memory" | "disk" | "device" | "network";

/** Disk read + decode budget before Tier 3 takes over (only while the key index is still loading). */
const DISK_DEADLINE_MS = 18;
const PREFETCH_MAX = 20;
const PREFETCH_CONCURRENCY = 2;

let wordCtx: AudioContext | null = null;
let wordOut: GainNode | null = null;
let current: AudioBufferSourceNode | null = null;
let generation = 0;

/** The low-latency context word audio plays through (created lazily, resumed on the click). */
function ctx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!wordCtx) {
    const Ctor: typeof AudioContext | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    wordCtx = new Ctor({ latencyHint: "interactive" });
    wordOut = wordCtx.createGain();
    wordOut.connect(wordCtx.destination);
  }
  return wordCtx;
}

/** Follow the app's voice and master volume (the shared engine's buses). */
function syncVolume() {
  const e = peekAudioEngine();
  if (!wordOut) return;
  wordOut.gain.value = e ? e.voice.gain.value * e.master.gain.value : 1;
}

/** The voice word audio is fetched with (speed capped at 1×, like the dictionary 🔊). Same key as speakWord. */
export function wordVoice(settings: UserSettings = useSettings.getState().settings): VoiceConfig {
  return { ...settings.voice, speed: Math.min(1, settings.voice.speed) };
}

// ── Device voice, chosen ahead of time ────────────────────────────────────────────────────────
let voiceFor = "";
let bestVoice: SpeechSynthesisVoice | undefined;
let voicesLoaded = false;

function voiceCacheKey(v: VoiceConfig) {
  return JSON.stringify([v.personality, (v as { accent?: string }).accent ?? ""]);
}
function pickDeviceVoice(v: VoiceConfig) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  voicesLoaded = window.speechSynthesis.getVoices().length > 0;
  bestVoice = preparedDeviceVoice(v);
  voiceFor = voiceCacheKey(v);
}
function cachedDeviceVoice(v: VoiceConfig) {
  if (voiceFor !== voiceCacheKey(v)) pickDeviceVoice(v);
  return bestVoice;
}

/** Locale for a device utterance. */
function utteranceLang(_v: VoiceConfig): string {
  return EDITION.locale;
}

/** Speak `text` with the pre-selected device voice. False when the device has no voice for the language. */
function speakDevice(text: string, settings: UserSettings, myGen: number): boolean {
  if (myGen !== generation || typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const v = cachedDeviceVoice(settings.voice);
  // Voices are known and none speaks the language: the device would read it with a wrong accent.
  if (!v && (voicesLoaded || !deviceDefaultVoiceOk())) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = utteranceLang(settings.voice);
  u.rate = Math.min(1, deviceRate(settings.voice.speed, settings.voice));
  u.pitch = devicePitch(settings.voice.pitch, settings.voice);
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
  return true;
}

let primed = false;
/** App startup: open the disk cache, pick the device voice, create the context. Idempotent. */
export function primeWordAudio() {
  if (primed || typeof window === "undefined") return;
  primed = true;
  void warmWordAudioDisk();
  if ("speechSynthesis" in window) {
    pickDeviceVoice(useSettings.getState().settings.voice);
    window.speechSynthesis.addEventListener?.("voiceschanged", () => pickDeviceVoice(useSettings.getState().settings.voice));
  }
  useSettings.subscribe((s, p) => {
    if (s.settings.voice !== p.settings.voice) pickDeviceVoice(s.settings.voice);
  });
  // The first gesture anywhere unlocks the context, so the first word click starts at once.
  const unlock = () => {
    const c = ctx();
    if (c && c.state !== "running") void c.resume().catch(() => undefined);
    // The shared engine (sentences, previews) too, so the first ▶ after any tap starts at once.
    try {
      const e = getAudioEngine();
      if (e.ctx.state !== "running") void e.resume().catch(() => undefined);
    } catch {
      /* no Web Audio */
    }
    if ("speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      pickDeviceVoice(useSettings.getState().settings.voice);
      // A silent utterance inside the gesture wakes the speech engine (and unlocks it on iOS), so a
      // device-voice bridge later starts without the engine's own cold start.
      if (!synth.speaking && !synth.pending && bestVoice) {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        u.voice = bestVoice;
        synth.speak(u);
      }
    }
  };
  window.addEventListener("pointerdown", unlock, { once: true, capture: true });
  window.addEventListener("keydown", unlock, { once: true, capture: true });
}

// ── Playback ─────────────────────────────────────────────────────────────────────────────────

/** Stop a word started by playWordInstant (speak-word's stopSpeaking calls this too). */
export function stopWordInstant() {
  generation++;
  const src = current;
  current = null;
  if (src) {
    src.onended = null;
    try {
      src.stop();
    } catch {
      /* already stopped */
    }
  }
}

function startBuffer(buf: AudioBuffer, myGen: number): boolean {
  const c = ctx();
  if (!c || !wordOut || myGen !== generation) return false;
  // A suspended context starts the source the moment resume() lands (same click, so it is allowed).
  if (c.state !== "running") void c.resume().catch(() => undefined);
  syncVolume();
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(wordOut);
  src.onended = () => {
    if (current === src) current = null;
  };
  current = src;
  src.start();
  return true;
}

/**
 * Say a clicked word now. Call it synchronously in the click handler. Stops any word or device
 * utterance still playing. Returns the tier that will be heard (or null for an empty word).
 */
export function playWordInstant(text: string): WordAudioTier | null {
  const clean = sanitizeForTts(text);
  if (!clean) return null;
  stopSpeaking(); // earlier word audio, a pending speakWord, any device utterance
  const myGen = generation;
  const settings = useSettings.getState().settings;
  if (settings.ttsEngine === "device") return speakDevice(clean, settings, myGen) ? "device" : null;

  const voice = wordVoice(settings);
  const key = wordAudioKey(clean, voice);
  const c = ctx();
  if (c && c.state !== "running") void c.resume().catch(() => undefined);

  // Tier 1
  const hot = wordAudioHot(key);
  if (hot && startBuffer(hot, myGen)) return "memory";
  if (!c) return speakDevice(clean, settings, myGen) ? "device" : null;

  // Tier 3, with the HD recording fetched in the background for next time.
  const deviceNow = (): WordAudioTier => {
    if (speakDevice(clean, settings, myGen)) {
      void loadWordAudio(clean, voice, c).catch(() => undefined);
      return "device";
    }
    // No usable device voice: the network recording is the only way to hear it.
    void loadWordAudio(clean, voice, c)
      .then((buf) => startBuffer(buf, myGen))
      .catch(() => undefined);
    return "network";
  };

  // Tier 2
  const onDisk = wordAudioOnDisk(key);
  if (onDisk === false) return deviceNow();
  if (onDisk === true) {
    void loadWordAudio(clean, voice, c)
      .then((buf) => startBuffer(buf, myGen))
      .catch(() => {
        if (myGen === generation) deviceNow();
      });
    return "disk";
  }
  // Key index still loading: give the disk a few ms, then speak with the device voice.
  let settled = false;
  const timer = setTimeout(() => {
    if (settled) return;
    settled = true;
    deviceNow();
  }, DISK_DEADLINE_MS);
  void warmWordAudioDisk().then(() => {
    if (settled || wordAudioOnDisk(key) !== true) return;
    settled = true;
    clearTimeout(timer);
    void loadWordAudio(clean, voice, c)
      .then((buf) => startBuffer(buf, myGen))
      .catch(() => undefined);
  });
  return "disk";
}

// ── Idle prefetch ────────────────────────────────────────────────────────────────────────────

type Idle = (cb: () => void, opts?: { timeout: number }) => number;
const idle: Idle = (cb, opts) =>
  typeof window !== "undefined" && "requestIdleCallback" in window ? (window as unknown as { requestIdleCallback: Idle }).requestIdleCallback(cb, opts) : (setTimeout(cb, 1) as unknown as number);

let queue: string[] = [];
let running = 0;

function pump() {
  while (running < PREFETCH_CONCURRENCY && queue.length) {
    const text = queue.shift()!;
    running++;
    idle(
      () => {
        const c = ctx();
        const voice = wordVoice();
        const done = () => {
          running--;
          pump();
        };
        if (!c || wordAudioHot(wordAudioKey(text, voice))) return done();
        void loadWordAudio(text, voice, c).catch(() => undefined).finally(done);
      },
      { timeout: 2000 },
    );
  }
}

/**
 * Warm the word cache for the words in view (READ passage, current VIDEO subtitles): the first 20
 * new words, decoded into memory in idle time, two at a time. A newer call replaces the queue.
 */
export function prefetchWords(words: string[]) {
  if (typeof window === "undefined") return;
  const settings = useSettings.getState().settings;
  if (settings.ttsEngine === "device") return;
  const voice = wordVoice(settings);
  const seen = new Set<string>();
  const next: string[] = [];
  for (const w of words) {
    const clean = sanitizeForTts(w);
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    if (wordAudioHot(wordAudioKey(clean, voice))) continue;
    next.push(clean);
    if (next.length >= PREFETCH_MAX) break;
  }
  queue = next;
  pump();
}

/** Test hook. */
export function _resetInstantWordAudio() {
  queue = [];
  running = 0;
  current = null;
  generation = 0;
  voiceFor = "";
  bestVoice = undefined;
  voicesLoaded = false;
  primed = false;
}
