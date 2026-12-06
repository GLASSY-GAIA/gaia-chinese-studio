"use client";
import { BGM_AUTO_URLS, trackBounds } from "./bgm-tracks";
import { getAudioEngine } from "./engine";
import { getUserAudio } from "./user-audio";
import type { BgmTrack } from "../types/domain";

/**
 * Single-file background music slicer. One long MP3 (the learner's upload in IndexedDB, or a copy
 * they placed at /audio/bgm.mp3 themselves) plays through an <audio> element routed into the
 * music bus, so the music volume and the recording duck apply exactly as for the synth tracks.
 *
 * A watchdog (every 50 ms) keeps playback inside [start, end) of the chosen track: in "loop" mode it
 * fades out the last 0.3 s, seeks back to start and fades in; in "continue" mode it hands over to the
 * next track (wrapping after the last).
 */

export type BgmSource = { kind: "upload"; name: string } | { kind: "auto"; name: string } | null;

let audio: HTMLAudioElement | null = null;
let gain: GainNode | null = null;
let objectUrl: string | null = null;
let currentSrcKey: string | null = null;
let watchdog: ReturnType<typeof setInterval> | null = null;
let autoAvailable: boolean | null = null;

export interface BgmPlayOptions {
  tracks: BgmTrack[];
  index: number;
  mode: "loop" | "continue";
  /** Called when "continue" mode moves on to another track. */
  onTrackChange?: (index: number) => void;
}
let opts: BgmPlayOptions | null = null;
let fading = false;

let autoUrl: string | null = null;

/** Whether /audio/bgm.mp3 (or /audio/ghibli-bgm.mp3) exists on this deployment (checked once). */
export async function hasAutoBgm(): Promise<boolean> {
  if (autoAvailable !== null) return autoAvailable;
  autoAvailable = false;
  for (const url of BGM_AUTO_URLS) {
    try {
      const r = await fetch(url, { method: "HEAD" });
      if (r.ok && (r.headers.get("content-type") ?? "audio").includes("audio")) {
        autoUrl = url;
        autoAvailable = true;
        break;
      }
    } catch {
      /* try the next name */
    }
  }
  return autoAvailable;
}

/** The file the slicer would play right now: the upload wins over the auto-loaded file. */
export async function resolveBgmSource(): Promise<BgmSource> {
  const up = await getUserAudio("bgm");
  if (up) return { kind: "upload", name: up.name };
  if ((await hasAutoBgm()) && autoUrl) return { kind: "auto", name: autoUrl };
  return null;
}

async function ensureElement(): Promise<HTMLAudioElement | null> {
  const up = await getUserAudio("bgm");
  const key = up ? `upload:${up.savedAt}` : (await hasAutoBgm()) ? "auto" : null;
  if (!key) return null;
  const e = getAudioEngine();
  if (!audio) {
    audio = new Audio();
    audio.preload = "auto";
    audio.crossOrigin = "anonymous";
    gain = e.ctx.createGain();
    gain.gain.value = 0;
    e.ctx.createMediaElementSource(audio).connect(gain).connect(e.music);
    audio.addEventListener("ended", () => {
      if (!opts) return;
      if (opts.mode === "loop") void seekTo(opts.index, true);
      else advance();
    });
  }
  if (currentSrcKey !== key) {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = up ? URL.createObjectURL(up.blob) : null;
    audio.src = objectUrl ?? autoUrl ?? BGM_AUTO_URLS[0];
    currentSrcKey = key;
  }
  return audio;
}

function ramp(to: number, sec: number) {
  if (!gain) return;
  const ctx = gain.context;
  const now = ctx.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value, now);
  gain.gain.linearRampToValueAtTime(to, now + sec);
}

async function waitMeta(a: HTMLAudioElement) {
  if (a.readyState >= 1) return;
  await new Promise<void>((res, rej) => {
    const ok = () => {
      a.removeEventListener("error", bad);
      res();
    };
    const bad = () => {
      a.removeEventListener("loadedmetadata", ok);
      rej(new Error("Không đọc được file nhạc nền"));
    };
    a.addEventListener("loadedmetadata", ok, { once: true });
    a.addEventListener("error", bad, { once: true });
  });
}

async function seekTo(index: number, fadeIn: boolean) {
  if (!audio || !opts) return;
  const { start } = trackBounds(opts.tracks, index, audio.duration);
  audio.currentTime = start;
  if (audio.paused) await audio.play();
  if (fadeIn) ramp(1, 0.35);
}

function advance() {
  if (!opts || !audio) return;
  const next = (opts.index + 1) % opts.tracks.length;
  opts = { ...opts, index: next };
  opts.onTrackChange?.(next);
  void seekTo(next, true);
}

function tick() {
  if (!audio || !opts || audio.paused || fading) return;
  const { start, end } = trackBounds(opts.tracks, opts.index, audio.duration);
  const t = audio.currentTime;
  if (t < start - 0.5) {
    audio.currentTime = start;
    return;
  }
  if (Number.isFinite(end) && t >= end - 0.3) {
    fading = true;
    ramp(0, 0.25);
    setTimeout(() => {
      fading = false;
      if (!opts) return;
      if (opts.mode === "loop") void seekTo(opts.index, true);
      else advance();
    }, 260);
  }
}

/** Plays track `index` of the learner's file. Throws when no file is available. */
export async function playBgm(o: BgmPlayOptions): Promise<void> {
  const a = await ensureElement();
  if (!a) throw new Error("NO_BGM_FILE");
  opts = o;
  await getAudioEngine().resume();
  await waitMeta(a);
  ramp(0, 0.15);
  await new Promise((r) => setTimeout(r, 150));
  await seekTo(o.index, true);
  if (!watchdog) watchdog = setInterval(tick, 50);
}

/** Change loop/continue or the timestamps without restarting playback. */
export function updateBgm(patch: Partial<Pick<BgmPlayOptions, "mode" | "tracks" | "onTrackChange">>) {
  if (opts) opts = { ...opts, ...patch };
}

export function stopBgm(fadeMs = 900) {
  opts = null;
  if (watchdog) clearInterval(watchdog);
  watchdog = null;
  if (!audio) return;
  ramp(0, fadeMs / 1000);
  const a = audio;
  setTimeout(() => {
    if (!opts) a.pause();
  }, fadeMs + 50);
}

export function bgmPosition(): { time: number; duration: number } | null {
  return audio ? { time: audio.currentTime, duration: audio.duration } : null;
}

/** Forget the cached element source (after a new upload / removal). */
export function resetBgmSource() {
  currentSrcKey = null;
  autoAvailable = null;
}
