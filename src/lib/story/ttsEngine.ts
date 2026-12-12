"use client";
import { create } from "zustand";
import { NPC_WORD } from "@/data/story/scenes";
import { getAudioEngine } from "@/lib/audio/engine";
import { stopSpeaking } from "@/lib/services/speak-word";
import { getSentenceAudio } from "@/lib/services/tts-client";
import { useSettings } from "@/lib/state/settings";
import type { VoicePersonality } from "@/lib/types/domain";
import type { NpcId } from "@/types/story";
import { useStoryAudio } from "./audioSettings";

/*
 * Story NPC voices.
 *
 *   CloudNeuralTTS (default): the app's /api/tts neural voices (Edge / Azure / Gemini, whichever
 *     the server is configured with), one persona per character, clause by clause, cached as
 *     decoded AudioBuffers in memory on top of tts-client's IndexedDB cache, so a replay is instant.
 *   BrowserNeuralTTS (fallback, or when the learner picked "device voice"): the best Mandarin
 *     voice the OS offers for the character's gender (Microsoft "Natural", Google 普通话, Apple
 *     Enhanced…), never the opposite gender; with a single zh voice, pitch keeps men and women apart.
 *
 * Long lines are split at ，。？！ and played with 140 ms breaths. Every new line cancels the last.
 * useNpcVoice tells the NPC artwork to move its mouth and the soundscape to duck.
 */

export const CLAUSE_PAUSE_MS = 140;

export interface VoiceSignature {
  gender: "female" | "male";
  /** Percent for neural voices; mapped to ±0.01 pitch for device voices. */
  pitchOffset: number;
  rateOffset: number;
  persona: VoicePersonality;
}

export const signatureFor = (npc: NpcId): VoiceSignature => {
  const n = NPC_WORD[npc];
  return { gender: n.gender, pitchOffset: n.pitchOffset, rateOffset: n.rateOffset, persona: n.voice };
};

/* ------------------------------------------------------------------ speaking state */

interface NpcVoiceState {
  speaking: boolean;
  npcId: NpcId | null;
  /** Which engine is speaking: cloud neural or a device voice. */
  engine: "cloud" | "device" | null;
}

export const useNpcVoice = create<NpcVoiceState>(() => ({ speaking: false, npcId: null, engine: null }));

let analyser: AnalyserNode | null = null;
const level = new Uint8Array(256);

/** Mouth openness 0…1 from the live voice signal (procedural while a device voice talks). */
export function mouthLevel(now = performance.now()): number {
  const s = useNpcVoice.getState();
  if (!s.speaking) return 0;
  if (s.engine === "cloud" && analyser) {
    analyser.getByteTimeDomainData(level);
    let sum = 0;
    for (let i = 0; i < level.length; i++) {
      const v = (level[i] - 128) / 128;
      sum += v * v;
    }
    return Math.min(1, Math.sqrt(sum / level.length) * 5);
  }
  // Device voices give no signal: a natural-looking syllable rhythm (~5 per second).
  return 0.35 + 0.35 * Math.abs(Math.sin(now / 95)) * (0.6 + 0.4 * Math.sin(now / 410));
}

/* ------------------------------------------------------------------ text shaping */

/** Split a Chinese line at clause punctuation, keeping it, and merging very short pieces. */
export function splitClauses(text: string): string[] {
  const parts = text.match(/[^，。？！；,!?;…]+[，。？！；,!?;…]*/g) ?? [text];
  const out: string[] = [];
  for (const p of parts.map((x) => x.trim()).filter(Boolean)) {
    const prev = out[out.length - 1];
    if (prev && (prev.replace(/[，。？！；,!?;…\s]/g, "").length < 4 || p.replace(/[，。？！；,!?;…\s]/g, "").length < 3)) out[out.length - 1] = prev + p;
    else out.push(p);
  }
  // Short lines read better in one breath.
  return text.replace(/\s/g, "").length <= 12 ? [text] : out;
}

/* ------------------------------------------------------------------ device voices */

const FEMALE_RE = /xiaoxiao|xiaoyi|xiaochen|xiaohan|xiaomo|xiaorui|xiaoshuang|xiaoxuan|xiaoyan|xiaomeng|xiaoqiu|huihui|yaoyao|tingting|ting-ting|lili|meijia|mei-jia|sinji|yu-shu|shanshan|google\s*普通话|female|女/i;
const MALE_RE = /yunxi|yunjian|yunyang|yunye|yunze|yunfeng|yunhao|kangkang|danny|\bmale\b|男/i;
const QUALITY = [/natural/i, /online/i, /neural/i, /premium/i, /enhanced/i, /google/i];

export function genderOf(v: Pick<SpeechSynthesisVoice, "name">): "female" | "male" | null {
  const n = v.name;
  if (MALE_RE.test(n) && !/female/i.test(n)) return "male";
  if (FEMALE_RE.test(n)) return "female";
  return null;
}

const isMandarin = (v: Pick<SpeechSynthesisVoice, "lang">) => /^(zh|cmn)([-_](CN|Hans|SG))?$/i.test(v.lang) || /^zh[-_]CN/i.test(v.lang);

/** Rank Mandarin device voices for one gender (opposite gender excluded). */
export function rankVoices<T extends Pick<SpeechSynthesisVoice, "name" | "lang" | "localService">>(voices: T[], gender: "female" | "male"): T[] {
  const zh = voices.filter((v) => isMandarin(v) || /^zh/i.test(v.lang));
  const score = (v: T) => {
    let s = 0;
    QUALITY.forEach((re, i) => re.test(v.name) && (s += 10 - i));
    if (isMandarin(v)) s += 20;
    if (genderOf(v) === gender) s += 40;
    return s;
  };
  return zh.filter((v) => genderOf(v) !== (gender === "female" ? "male" : "female")).sort((a, b) => score(b) - score(a));
}

function deviceVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve([]);
  const now = window.speechSynthesis.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => resolve(window.speechSynthesis.getVoices());
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1200);
  });
}

/** The device voice and pitch for a character (pitch splits genders when only one zh voice exists). */
export function pickDeviceVoice(voices: SpeechSynthesisVoice[], sig: VoiceSignature): { voice: SpeechSynthesisVoice | null; pitch: number } {
  const ranked = rankVoices(voices, sig.gender);
  const zhCount = voices.filter((v) => /^(zh|cmn)/i.test(v.lang)).length;
  const voice = ranked[0] ?? voices.find((v) => /^(zh|cmn)/i.test(v.lang)) ?? null;
  const native = voice ? genderOf(voice) : null;
  // One shared voice (or no voice of this gender): keep women high and men low.
  const shared = zhCount <= 1 || native !== sig.gender;
  const base = shared ? (sig.gender === "female" ? 1.16 : 0.82) : 1;
  return { voice, pitch: Math.max(0.5, Math.min(2, base + sig.pitchOffset / 100)) };
}

/* ------------------------------------------------------------------ playback */

let gen = 0;
let sources: AudioBufferSourceNode[] = [];
let timers: ReturnType<typeof setTimeout>[] = [];
let outGain: GainNode | null = null;
/** Clips playing through <audio> (the instant other-speed fallback), so a new line can stop them. */
let clips: { el: HTMLAudioElement; done(): void }[] = [];

/*
 * Zero-lag cache. Every clause lives here as a promise, so a line that is already being fetched
 * (by a prefetch) is never fetched twice: speaking it just waits for the same request. Decoded
 * buffers are big (~0.4 MB per 2 s clause), so only the newest DECODED_MAX stay decoded; older
 * ones fall back to tts-client's in-memory/IndexedDB copy (a few ms to decode again).
 */
const DECODED_MAX = 80;
const decoded = new Map<string, Promise<AudioBuffer>>();

/** Prefetch queue: a few requests at a time so the line being spoken is never stuck behind them. */
const PREFETCH_CONCURRENCY = 3;
interface Job {
  key: string;
  start(): void;
}
const queue: Job[] = [];
let running = 0;

function pump() {
  while (running < PREFETCH_CONCURRENCY && queue.length) {
    const job = queue.shift()!;
    running++;
    job.start();
  }
}

function output(): GainNode {
  const e = getAudioEngine();
  if (!outGain || outGain.context !== e.ctx) {
    outGain = e.ctx.createGain();
    analyser = e.ctx.createAnalyser();
    analyser.fftSize = 512;
    outGain.connect(analyser);
    analyser.connect(e.voice);
  }
  const a = useStoryAudio.getState();
  outGain.gain.value = a.voiceOn ? a.voiceVolume : 0;
  return outGain;
}

export function stopNpc() {
  gen++;
  for (const s of sources)
    try {
      s.stop();
    } catch {
      /* already stopped */
    }
  sources = [];
  for (const c of clips) {
    c.el.pause();
    c.done();
  }
  clips = [];
  timers.forEach(clearTimeout);
  timers = [];
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  if (useNpcVoice.getState().speaking) useNpcVoice.setState({ speaking: false, engine: null });
}

function neuralVoice(sig: VoiceSignature, rate: number) {
  const settings = useSettings.getState().settings;
  return {
    ...settings.voice,
    personality: sig.persona,
    pitch: Math.max(-20, Math.min(20, sig.pitchOffset)),
    speed: Math.max(0.5, Math.min(1.5, rate * (1 + sig.rateOffset))),
    emotion: "neutral" as const,
    style: "conversational" as const,
  };
}

const keyFor = (text: string, voice: ReturnType<typeof neuralVoice>) => `${voice.personality}|${voice.speed}|${voice.pitch}|${text}`;
/** The same clause and voice at any speed. */
const baseKeyFor = (text: string, voice: ReturnType<typeof neuralVoice>) => `${voice.personality}|${voice.pitch}|${text}`;

/** Clauses that are fully fetched (exact key). */
const ready = new Set<string>();
/**
 * The newest fetched copy of a clause at any speed (encoded, ~15 KB). When the learner changes the
 * speed, the new speed has not been synthesized yet: this copy plays at once, time-stretched with
 * the pitch kept, while the real render at the new speed is fetched for the next time.
 */
const anySpeed = new Map<string, { speed: number; blob: Blob }>();
const ANY_SPEED_MAX = 300;

async function fetchAndDecode(text: string, voice: ReturnType<typeof neuralVoice>): Promise<AudioBuffer> {
  const audio = await getSentenceAudio({ text, voice });
  const buf = await getAudioEngine().ctx.decodeAudioData(await audio.blob.arrayBuffer());
  const base = baseKeyFor(text, voice);
  anySpeed.delete(base);
  anySpeed.set(base, { speed: voice.speed, blob: audio.blob });
  while (anySpeed.size > ANY_SPEED_MAX) anySpeed.delete(anySpeed.keys().next().value as string);
  ready.add(keyFor(text, voice));
  return buf;
}

/**
 * How to play a line right now: "exact" when every clause is fetched at this speed (or nothing
 * else is on hand), else "stretch" from copies at another speed (instant, pitch kept).
 */
export function planPlayback(clauses: string[], voice: { personality: string; pitch: number; speed: number }, isReady: (key: string) => boolean = (k) => ready.has(k)) {
  const v = voice as ReturnType<typeof neuralVoice>;
  if (clauses.every((c) => isReady(keyFor(c, v)))) return { mode: "exact" as const };
  const alts = clauses.map((c) => anySpeed.get(baseKeyFor(c, v)));
  if (alts.every(Boolean)) return { mode: "stretch" as const, clips: alts.map((a) => ({ blob: a!.blob, rate: v.speed / a!.speed })) };
  return { mode: "exact" as const };
}

function remember(key: string, p: Promise<AudioBuffer>) {
  decoded.delete(key);
  decoded.set(key, p);
  while (decoded.size > DECODED_MAX) decoded.delete(decoded.keys().next().value as string);
  // A failed fetch is never cached: the next try asks again.
  p.catch(() => decoded.get(key) === p && decoded.delete(key));
  // Evicted decoded buffers are no longer instant.
  for (const k of ready) if (!decoded.has(k)) ready.delete(k);
}

/**
 * The decoded clause. "now" (the line about to be spoken) starts at once, jumping the prefetch
 * queue; "soon" goes to the front of the queue; "later" waits its turn.
 */
type Priority = "now" | "soon" | "later";
function bufferFor(text: string, sig: VoiceSignature, rate: number, priority: Priority = "now"): Promise<AudioBuffer> {
  const urgent = priority === "now";
  const voice = neuralVoice(sig, rate);
  const key = keyFor(text, voice);
  const hit = decoded.get(key);
  if (hit) {
    // Most recently used goes to the end of the Map (the eviction order).
    decoded.delete(key);
    decoded.set(key, hit);
    const i = priority === "later" ? -1 : queue.findIndex((j) => j.key === key);
    if (i >= 0) {
      // Still queued behind other prefetches: run it now, or move it to the front.
      const [job] = queue.splice(i, 1);
      if (urgent) {
        running++;
        job.start();
      } else queue.unshift(job);
    }
    return hit;
  }
  let p: Promise<AudioBuffer>;
  if (urgent) p = fetchAndDecode(text, voice);
  else
    p = new Promise<AudioBuffer>((resolve, reject) => {
      queue[priority === "soon" ? "unshift" : "push"]({
        key,
        start: () =>
          fetchAndDecode(text, voice)
            .then(resolve, reject)
            .finally(() => {
              running--;
              pump();
            }),
      });
      pump();
    });
  remember(key, p);
  return p;
}

/** Plays fetched clips at another speed through <audio> (pitch kept), into the same voice chain. */
async function speakStretched(items: { blob: Blob; rate: number }[], my: number): Promise<void> {
  const e = getAudioEngine();
  await e.resume();
  if (my !== gen) return;
  const out = output();
  for (let i = 0; i < items.length; i++) {
    if (my !== gen) return;
    const url = URL.createObjectURL(items[i].blob);
    const el = new Audio(url);
    el.preservesPitch = true;
    el.playbackRate = Math.max(0.25, Math.min(4, items[i].rate));
    const node = e.ctx.createMediaElementSource(el);
    node.connect(out);
    try {
      await new Promise<void>((resolve, reject) => {
        const clip = { el, done: () => resolve() };
        clips.push(clip);
        el.onended = () => resolve();
        el.onerror = () => reject(new Error("clip failed"));
        el.play().then(() => {
          if (i === 0 && my === gen) useNpcVoice.setState({ speaking: true, engine: "cloud" });
        }, reject);
      });
    } finally {
      clips = clips.filter((c) => c.el !== el);
      node.disconnect();
      URL.revokeObjectURL(url);
    }
    if (i < items.length - 1 && my === gen) await new Promise((r) => timers.push(setTimeout(r, CLAUSE_PAUSE_MS)));
  }
}

/**
 * Plays the clauses back to back. The first clause starts the moment it is ready; later ones are
 * scheduled as they arrive (they were requested together), so a long line never waits for its
 * slowest clause before making a sound.
 */
async function speakCloud(clauses: string[], sig: VoiceSignature, rate: number, my: number): Promise<void> {
  const e = getAudioEngine();
  const plan = planPlayback(clauses, neuralVoice(sig, rate));
  const pending = clauses.map((c) => bufferFor(c, sig, rate, "now"));
  // Swallow late rejections of clauses we never reach (a newer line interrupted this one).
  pending.forEach((p) => p.catch(() => undefined));
  if (plan.mode === "stretch")
    try {
      return await speakStretched(plan.clips, my);
    } catch {
      if (my !== gen) return;
      // <audio> refused (autoplay, codec): wait for the real render instead.
    }
  const first = await pending[0];
  if (my !== gen) return;
  await e.resume();
  if (my !== gen) return;
  const out = output();
  let t = e.ctx.currentTime + 0.01;
  let last: Promise<void> = Promise.resolve();
  for (let i = 0; i < pending.length; i++) {
    const buf = i === 0 ? first : await pending[i];
    if (my !== gen) return;
    // A clause that arrived late starts right away instead of in the past.
    t = Math.max(t, e.ctx.currentTime + 0.01);
    const src = e.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(out);
    src.start(t);
    sources.push(src);
    last = new Promise((r) => (src.onended = () => r()));
    if (i === 0) useNpcVoice.setState({ speaking: true, engine: "cloud" });
    t += buf.duration + (i < pending.length - 1 ? CLAUSE_PAUSE_MS / 1000 : 0);
  }
  await last;
}

async function speakDevice(clauses: string[], sig: VoiceSignature, rate: number, my: number): Promise<void> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const { voice, pitch } = pickDeviceVoice(await deviceVoices(), sig);
  if (my !== gen) return;
  const a = useStoryAudio.getState();
  window.speechSynthesis.cancel();
  useNpcVoice.setState({ speaking: true, engine: "device" });
  for (let i = 0; i < clauses.length; i++) {
    if (my !== gen) return;
    await new Promise<void>((resolve) => {
      const u = new SpeechSynthesisUtterance(clauses[i]);
      u.lang = voice?.lang ?? "zh-CN";
      if (voice) u.voice = voice;
      u.rate = Math.max(0.5, Math.min(1.6, rate * (1 + sig.rateOffset)));
      u.pitch = pitch;
      u.volume = a.voiceOn ? a.voiceVolume : 0;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });
    if (i < clauses.length - 1) await new Promise((r) => timers.push(setTimeout(r, CLAUSE_PAUSE_MS)));
  }
}

/** Speak an NPC line in the character's voice; resolves when it ends (or is interrupted). */
export async function speakNpcLine(text: string, npc: NpcId, rate = 1): Promise<void> {
  stopNpc();
  stopSpeaking();
  const my = ++gen;
  useNpcVoice.setState({ npcId: npc });
  const sig = signatureFor(npc);
  const clauses = splitClauses(text);
  const device = useSettings.getState().settings.ttsEngine === "device";
  try {
    if (device) await speakDevice(clauses, sig, rate, my);
    else
      try {
        await speakCloud(clauses, sig, rate, my);
      } catch {
        if (my === gen) await speakDevice(clauses, sig, rate, my);
      }
  } finally {
    if (my === gen) useNpcVoice.setState({ speaking: false, engine: null });
  }
}

/**
 * Warm the cache for lines the NPC may say next, so they start instantly. Lines are fetched in
 * the order given (put the likeliest first), a few at a time, and never delay a line being spoken.
 */
export function prefetchNpcLines(texts: string[], npc: NpcId, rate = 1, priority: Exclude<Priority, "now"> = "later") {
  if (typeof window === "undefined" || useSettings.getState().settings.ttsEngine === "device") return;
  const sig = signatureFor(npc);
  const seen = new Set<string>();
  for (const t of texts) {
    if (!t || seen.has(t)) continue;
    seen.add(t);
    const clauses = splitClauses(t);
    // "soon" lines go to the front of the queue: add them last-first so they keep their order.
    for (const c of priority === "soon" ? [...clauses].reverse() : clauses) void bufferFor(c, sig, rate, priority).catch(() => undefined);
  }
}

/**
 * Warm one line at other speeds (the slow replay, or a speed menu about to change), so picking a
 * new speed replays it at once. `soon` puts it ahead of the scene's other lines.
 */
export function prefetchNpcSpeeds(text: string, npc: NpcId, rates: readonly number[], priority: "soon" | "later" = "later") {
  for (const r of [...rates].reverse()) prefetchNpcLines([text], npc, r, priority);
}

/* ------------------------------------------------------------------ 美宜佳 clerk */

/** The 美宜佳 shop assistant in the voice the learner picked (🎵 → 店员声音). */
export function clerkNpc(npc: NpcId): NpcId {
  if (npc !== "myj_clerk_f" && npc !== "myj_clerk_m") return npc;
  return useStoryAudio.getState().clerkVoice === "male" ? "myj_clerk_m" : "myj_clerk_f";
}

/** A product name in the shop assistant's voice, a touch slower (store walk, product cards). */
export function speakProduct(word: string, npc: NpcId = "myj_clerk_f"): Promise<void> {
  return speakNpcLine(word, clerkNpc(npc), 0.85);
}
