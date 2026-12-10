"use client";
import { EDITION } from "@/config/appEdition";
import { deviceUnitMs, SpokenWordTracker } from "../audio/spokenWordTracker";
import { alignOffsets } from "../providers/tts/align";
import { L } from "@/i18n/messages";
import { create } from "zustand";
import { getAudioEngine } from "../audio/engine";
import { sanitizeForTts } from "../nlp/text";
import { getDecodedSentence, peekDecodedSentence, prefetchSentences, sentenceInFlight, type DecodedSentence } from "../services/tts-client";
import { prefetchWords } from "../audio/instantWordAudio";
import { spokenFormOf } from "../services/speak-word";
import type { TTSRequest } from "../providers/tts/types";
import { getRepository } from "../storage/repository";
import type { ContentItem, ContentSentence } from "../types/domain";
import { mergeSentences } from "../video/merge";
import { bridgeDeviceVoice, deviceDefaultVoiceOk, devicePitch, deviceRate, preparedDeviceVoice } from "../services/device-voice";
import { useSettings } from "./settings";

/**
 * Book-podcast player: sentence-level playback with an article queue,
 * repeat sentence / paragraph, inter-sentence pauses, karaoke character
 * highlighting from TTS marks, and auto-resume from the saved cursor.
 */

export type PlayMode = "sentence" | "paragraph" | "article" | "range";

interface PlayerState {
  content: ContentItem | null;
  sentences: ContentSentence[];
  active: number;
  playing: boolean;
  loading: boolean;
  mode: PlayMode;
  loopSentence: boolean;
  /** Char offset (within the active sentence) currently being spoken, or -1. */
  speakingChar: number;
  /** Non-blocking status, e.g. "server TTS unavailable → device voice". */
  ttsNotice: string | null;
  /** Merged chunk [start..end] (TRÌNH PHÁT +/−); null = just the active sentence. */
  range: { start: number; end: number } | null;
  /** Click on a reader row: that sentence alone becomes the chunk. */
  selectLine(i: number): void;
  extendStart(): void;
  shrinkStart(): void;
  extendEnd(): void;
  shrinkEnd(): void;
  clearRange(): void;
  open(content: ContentItem, sentences: ContentSentence[]): void;
  appendSentences(content: ContentItem, sentences: ContentSentence[]): void;
  setActive(i: number): void;
  play(index?: number, mode?: PlayMode): Promise<void>;
  pause(): void;
  toggle(): Promise<void>;
  next(): void;
  prev(): void;
  repeatSentence(): Promise<void>;
  repeatParagraph(): Promise<void>;
  setLoop(v: boolean): void;
  close(): void;
}

let current: { stop(): void } | null = null;

/** Set the merged chunk (a single line collapses back to "no chunk"); the cursor goes to its start. */
function setChunk(start: number, end: number) {
  const st = usePlayer.getState();
  if (st.playing) st.pause();
  usePlayer.setState({ range: start === end ? null : { start, end }, active: start, speakingChar: -1 });
}

/** The sentence or merged passage TRÌNH PHÁT acts on (▶, 🎙 M, ♥ S). */
export function playerLines(st: Pick<PlayerState, "sentences" | "active" | "range"> = usePlayer.getState()): ContentSentence[] {
  const { sentences, active, range } = st;
  if (!range) return sentences[active] ? [sentences[active]] : [];
  return sentences.slice(range.start, range.end + 1);
}
export function playerUnit(st?: Pick<PlayerState, "sentences" | "active" | "range">): ContentSentence | undefined {
  const lines = playerLines(st);
  return lines.length ? mergeSentences(lines) : undefined;
}
let token = 0; // invalidates stale async playback chains
let pauseTimer: ReturnType<typeof setTimeout> | null = null;
/** Resolves the pause in progress (between sentences, or the breath before a repeat). */
let pauseDone: (() => void) | null = null;
/** True while waiting out the breath before "Lặp câu hiện tại" replays the sentence. */
let repeatBreath = false;

/** Wait `ms`; stopCurrent() or turning repeat off ends the wait early. */
function breathe(ms: number): Promise<void> {
  return new Promise<void>((resolve) => {
    pauseDone = () => {
      if (pauseTimer) clearTimeout(pauseTimer);
      pauseTimer = null;
      pauseDone = null;
      resolve();
    };
    pauseTimer = setTimeout(() => pauseDone?.(), ms);
  });
}
let cursorTimer: ReturnType<typeof setTimeout> | null = null;

function saveCursor(contentId: string, i: number) {
  if (cursorTimer) clearTimeout(cursorTimer);
  cursorTimer = setTimeout(() => void getRepository().updateProgress(contentId, i), 600);
}

function stopCurrent() {
  if (pauseTimer) clearTimeout(pauseTimer);
  pauseTimer = null;
  pauseDone = null;
  repeatBreath = false;
  current?.stop();
  current = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** The device has no clean voice for the language (Vietnamese without HoaiMy / Linh / Google): stay silent. */
class NoDeviceVoiceError extends Error {}

/** Device voice ("Giọng của thiết bị"), always locked to zh-CN and fed sanitized Mandarin only. */
function speakDevice(s: ContentSentence, onChar: (c: number) => void): Promise<void> {
  const { settings } = useSettings.getState();
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) return resolve();
    const text = sanitizeForTts(s.rawText);
    if (!text) return resolve();
    // The voice was chosen at startup (never looked up on the click).
    const zh = preparedDeviceVoice(settings.voice);
    if (!zh && !deviceDefaultVoiceOk()) throw new NoDeviceVoiceError();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = EDITION.locale;
    u.rate = deviceRate(settings.voice.speed, settings.voice);
    u.pitch = devicePitch(settings.voice.pitch, settings.voice);
    if (zh) u.voice = zh;
    // Boundary offsets refer to the sanitized text: map them back position by position (never by
    // searching for the character, which always found the first 一 of a sentence).
    const map = alignOffsets(s.rawText, text);
    const tracker = new SpokenWordTracker(s.tokens);
    const unitMs = deviceUnitMs(u.rate);
    // Between (or without) boundary events a weighted timer walks the words; each boundary re-anchors it.
    let anchor = { at: 0, unit: 0 };
    let raf = 0;
    const tick = () => {
      if (anchor.at) onChar(tracker.atUnit(anchor.unit + (performance.now() - anchor.at) / unitMs));
      raf = requestAnimationFrame(tick);
    };
    u.onstart = () => {
      anchor = { at: performance.now(), unit: 0 };
      onChar(tracker.atUnit(0));
    };
    u.onboundary = (ev) => {
      if (ev.name && ev.name !== "word") return;
      const raw = map[ev.charIndex];
      if (raw === undefined) return;
      const c = tracker.atChar(raw);
      const i = tracker.cursor;
      if (i >= 0) anchor = { at: performance.now(), unit: tracker.startUnit(i) };
      onChar(c);
    };
    const done = () => {
      cancelAnimationFrame(raf);
      onChar(-1);
      resolve();
    };
    u.onend = done;
    u.onerror = done;
    current = {
      stop: () => {
        cancelAnimationFrame(raf);
        window.speechSynthesis.cancel();
      },
    };
    window.speechSynthesis.speak(u);
    raf = requestAnimationFrame(tick);
  });
}


const requestOf = (s: ContentSentence): TTSRequest => ({
  text: s.rawText,
  syllables: s.tokens.flatMap((t) => (t.isHan ? t.pinyin : [])),
  voice: useSettings.getState().settings.voice,
});

/**
 * Play one sentence; resolves when it ends (or rejects if superseded).
 *
 *   decoded already (prefetched)  → starts in this same task through an AudioBufferSourceNode
 *   not cached, `bridge` allowed  → the pre-chosen neural device voice starts at once while the HD
 *                                   recording is fetched and decoded for the next ▶ / R
 *   otherwise                     → waits for the HD recording (a prefetch is usually already running)
 *
 * `bridge` is set for the sentence the learner just asked for; later sentences of a continuous read
 * wait for their prefetch instead, so the voice doesn't switch back and forth mid-article.
 */
async function playOne(s: ContentSentence, myToken: number, onChar: (c: number) => void, bridge = false): Promise<void> {
  const { settings } = useSettings.getState();
  if (settings.ttsEngine === "device" && "speechSynthesis" in window) return speakDevice(s, onChar);

  const req = requestOf(s);
  const e = getAudioEngine();
  if (e.ctx.state !== "running") void e.resume().catch(() => undefined);
  let hit: DecodedSentence | undefined = peekDecodedSentence(req);
  if (!hit && (bridge || !sentenceInFlight(req)) && "speechSynthesis" in window && bridgeDeviceVoice(settings.voice)) {
    void getDecodedSentence(req, e.ctx).catch(() => undefined);
    return speakDevice(s, onChar);
  }
  if (!hit) {
    try {
      hit = await getDecodedSentence(req, e.ctx);
      if (myToken !== token) throw new Error("superseded");
      await e.resume();
    } catch (err) {
      if (myToken !== token) throw err;
      // Server TTS down / blocked: keep reading with the device's voice, say so quietly.
      usePlayer.setState({ ttsNotice: L("Máy chủ TTS không phản hồi — đang dùng giọng của thiết bị", "The TTS server didn't respond; using your device's voice") });
      return speakDevice(s, onChar);
    }
  }
  if (myToken !== token) throw new Error("superseded");
  if (usePlayer.getState().ttsNotice) usePlayer.setState({ ttsNotice: null });
  const { audio, buffer } = hit;
  // Provider word marks when there are any, else Mandarin-weighted timing; both forward-only.
  const marks = audio.marks;
  const tracker = new SpokenWordTracker(s.tokens);
  const durationMs = buffer.duration * 1000;
  return new Promise((resolve) => {
    const src = e.ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(e.voice);
    // Start at once: a few ms of scheduling slack only when the context is already running.
    const startAt = e.ctx.state === "running" ? e.ctx.currentTime + 0.005 : 0;
    let raf = 0;
    const tick = () => {
      const ms = (e.ctx.currentTime - startAt) * 1000;
      if (ms >= 0) {
        if (marks.length) {
          let c = -1;
          for (const m of marks) if (m.timeMs <= ms) c = m.charIndex;
          onChar(c < 0 ? -1 : tracker.atChar(c));
        } else onChar(tracker.atTime(ms, durationMs));
      }
      raf = requestAnimationFrame(tick);
    };
    src.onended = () => {
      cancelAnimationFrame(raf);
      onChar(-1);
      resolve();
    };
    current = {
      stop() {
        cancelAnimationFrame(raf);
        src.onended = null;
        try {
          src.stop();
        } catch {
          /* already stopped */
        }
        resolve();
      },
    };
    src.start(startAt);
    raf = requestAnimationFrame(tick);
  });
}

/** Natural breath between two sentences of a continuous read. */
export const BREATH_MS = 180;
/**
 * "Lặp câu hiện tại" (R): breath before the same sentence plays again. Never 0: a sentence whose
 * audio ends at once (empty text, a voice that errors) would otherwise replay in a tight loop of
 * store updates and crash React ("Maximum update depth exceeded").
 */
export const REPEAT_BREATH_MS = 250;

/**
 * Keep the next sentences decoded: sentence[from], [from + 1] and [from + 2] (two downloads at a time),
 * plus the words of sentence[from], so ▶, R and word clicks all start without a network wait.
 */
function prefetch(sentences: ContentSentence[], from: number) {
  const { settings } = useSettings.getState();
  if (settings.ttsEngine === "device" || typeof window === "undefined") return;
  const lines = sentences.slice(Math.max(0, from), from + 3);
  if (!lines.length) return;
  let ctx: BaseAudioContext;
  try {
    ctx = getAudioEngine().ctx;
  } catch {
    return;
  }
  prefetchSentences(lines.map(requestOf), ctx);
  prefetchWords(lines[0].tokens.filter((t) => /\p{L}/u.test(t.text)).map((t) => spokenFormOf(t)));
}

export const usePlayer = create<PlayerState>((set, get) => ({
  content: null,
  sentences: [],
  active: 0,
  playing: false,
  loading: false,
  mode: "article",
  loopSentence: false,
  speakingChar: -1,
  ttsNotice: null,
  range: null,

  open(content, sentences) {
    stopCurrent();
    token++;
    const active = Math.min(content.progressCursor, Math.max(0, sentences.length - 1));
    set({ content, sentences, active, playing: false, speakingChar: -1, range: null });
    // Warm the audio for where the learner is, so the first ▸ starts without a network wait.
    prefetch(sentences, active);
  },
  appendSentences(content, more) {
    if (get().content?.id !== content.id) return;
    const map = new Map(get().sentences.map((s) => [s.seqIndex, s]));
    for (const s of more) {
      const old = map.get(s.seqIndex);
      // Keep the old object when nothing visible changed, so memoized sentences don't re-render.
      if (old && old.id === s.id && old.viTranslation === s.viTranslation && old.pinyinText === s.pinyinText) continue;
      map.set(s.seqIndex, s);
    }
    set({ content, sentences: [...map.values()].sort((a, b) => a.seqIndex - b.seqIndex) });
  },
  setActive(i) {
    const { sentences, content, range } = get();
    if (i < 0 || i >= sentences.length) return;
    // Moving outside the merged chunk (⏮ ⏭, playback) drops it.
    set({ active: i, speakingChar: -1, ...(range && (i < range.start || i > range.end) ? { range: null } : {}) });
    if (content) saveCursor(content.id, i);
    if (!get().playing) prefetch(sentences, i);
  },

  async play(index, mode) {
    const st = get();
    if (!st.sentences.length) return;
    stopCurrent();
    const myToken = ++token;
    // ▶ on a merged chunk reads the whole passage, start to end.
    const chunk = index === undefined && !mode && st.range ? st.range : null;
    const start = chunk ? chunk.start : (index ?? st.active);
    const playMode = chunk ? "range" : (mode ?? (st.mode === "range" ? "article" : st.mode));
    set({ playing: true, mode: playMode });
    const startParagraph = st.sentences[start]?.paragraphIndex;

    let i = start;
    while (myToken === token) {
      const { sentences, content } = get();
      const s = sentences[i];
      if (!s) break;
      get().setActive(i);
      prefetch(sentences, i + 1);
      set({ loading: true });
      // Only the sentence the learner asked for may start on the device voice (see playOne).
      const bridge = i === start;
      try {
        await playOne(
          s,
          myToken,
          (c) => {
            if (myToken === token && get().speakingChar !== c) set({ speakingChar: c, loading: false });
          },
          bridge,
        );
      } catch (err) {
        if (err instanceof NoDeviceVoiceError && myToken === token) {
          set({ playing: false, loading: false, speakingChar: -1, ttsNotice: L("Máy chủ TTS không phản hồi và thiết bị không có giọng đọc rõ cho ngôn ngữ này.", "The TTS server didn't respond and this device has no clear voice for this language.") });
        }
        return; // superseded
      }
      if (myToken !== token) return;
      set({ speakingChar: -1, loading: false });
      // Read the repeat flag now (not before the sentence played): R may have been pressed meanwhile.
      const looping = get().loopSentence;
      // Where the read goes next without repeat; "wait" = the next sentence is still being translated.
      const advance = (): number | "wait" | null => {
        if (playMode === "range" && chunk) return i < chunk.end ? i + 1 : null;
        if (playMode === "sentence") return null;
        const nextS = sentences[i + 1];
        if (!nextS) return content?.status === "processing" ? "wait" : null;
        if (playMode === "paragraph" && nextS.paragraphIndex !== startParagraph) return null;
        return i + 1;
      };
      const set0 = useSettings.getState().settings.sentencePauseMs;
      const replay = looping && (!(playMode === "range" && chunk) || i >= chunk.end);
      if (replay) {
        // Clean breath, then the same sentence (or the merged chunk from its start) again.
        repeatBreath = true;
        await breathe(Math.max(REPEAT_BREATH_MS, set0));
        repeatBreath = false;
        if (myToken !== token) return;
        if (get().loopSentence) {
          if (playMode === "range" && chunk) i = chunk.start;
          continue;
        }
        // Repeat was switched off during the breath: carry on as a normal read.
      }
      const next = advance();
      if (next === null) break;
      if (next === "wait") {
        // Wait for the next chunk to arrive (without replaying the sentence that just ended).
        while (myToken === token && !get().sentences[i + 1] && get().content?.status === "processing") await new Promise((r) => setTimeout(r, 800));
        if (myToken !== token) return;
        if (!get().sentences[i + 1]) break;
        i++;
        continue;
      }
      i = next;
      if (replay) continue; // already paused for the breath
      // The learner's pause setting; at 0 a natural 180 ms breath separates two different sentences
      // (the next one is already prefetched, so there is never a network stutter on top of it).
      await breathe(set0 > 0 ? set0 : BREATH_MS);
      if (myToken !== token) return;
    }
    if (myToken === token) set({ playing: false, loading: false, speakingChar: -1 });
  },
  pause() {
    token++;
    stopCurrent();
    set({ playing: false, loading: false, speakingChar: -1 });
  },
  async toggle() {
    if (get().playing) get().pause();
    else await get().play();
  },
  next() {
    const { active, sentences, playing } = get();
    const i = Math.min(active + 1, sentences.length - 1);
    if (playing) void get().play(i);
    else get().setActive(i);
  },
  prev() {
    const { active, playing } = get();
    const i = Math.max(active - 1, 0);
    if (playing) void get().play(i);
    else get().setActive(i);
  },
  async repeatSentence() {
    await get().play(get().active, "sentence");
  },
  async repeatParagraph() {
    const { sentences, active } = get();
    const p = sentences[active]?.paragraphIndex;
    const first = sentences.findIndex((s) => s.paragraphIndex === p);
    await get().play(first >= 0 ? first : active, "paragraph");
  },
  selectLine(i) {
    set({ range: null });
    get().setActive(i);
  },
  extendStart() {
    const { range, active } = get();
    const first = range?.start ?? active;
    const last = range?.end ?? active;
    if (first <= 0) return;
    setChunk(first - 1, last);
  },
  shrinkStart() {
    const { range } = get();
    if (!range || range.start >= range.end) return;
    setChunk(range.start + 1, range.end);
  },
  extendEnd() {
    const { range, active, sentences } = get();
    const first = range?.start ?? active;
    const last = range?.end ?? active;
    if (last >= sentences.length - 1) return;
    setChunk(first, last + 1);
  },
  shrinkEnd() {
    const { range } = get();
    if (!range || range.start >= range.end) return;
    setChunk(range.start, range.end - 1);
  },
  clearRange() {
    const { range, active } = get();
    set({ range: null, active: range ? range.start : active });
  },
  setLoop(v) {
    if (v === get().loopSentence) return;
    set({ loopSentence: v });
    // Off: a pending replay is cancelled at once (the read carries on, or stops after a single sentence).
    if (!v && repeatBreath) pauseDone?.();
    // On while stopped: start the sentence (or merged chunk) so the repeat is heard right away.
    if (v && !get().playing && get().sentences.length) void (get().range ? get().play() : get().play(get().active, "sentence"));
  },
  close() {
    get().pause();
    set({ content: null, sentences: [], active: 0, range: null });
  },
}));
