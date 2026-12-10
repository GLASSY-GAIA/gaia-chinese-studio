"use client";
import { create } from "zustand";
import { getRepository } from "../storage/repository";
import type { ContentItem, ContentSentence, SnippetContext } from "../types/domain";
import { captureFrame, captureFrameAt } from "../video/clip";
import { mergeSentences } from "../video/merge";
import { cueIndexAt } from "../video/subtitles";
import { youTubeThumbnail } from "../video/youtube";
import type { MediaLike } from "../video/youtube-player";
import { useSettings } from "./settings";

/**
 * VIDEO immersion player. The <video> element is the clock; this store follows it on every
 * animation frame while playing (timeupdate's ~4 Hz is too coarse for auto-pause and loops).
 *
 * Priority each frame: sentence / range loop → one-shot stop ("▸ Nghe" a line or range) →
 * auto-pause after each subtitle line (or after the last line of a merged range).
 */

interface VideoState {
  content: ContentItem | null;
  sentences: ContentSentence[];
  /** Index of the current subtitle line (-1 before the first line). */
  active: number;
  currentMs: number;
  durationMs: number;
  playing: boolean;
  loopSentence: boolean;
  /** Set while "▸ Nghe" plays exactly one line (or a merged range). */
  stopAtMs: number | null;
  /** Consecutive lines merged into one practice / clip unit (start < end), or null for a single line. */
  range: { start: number; end: number } | null;
  /** The learner's own translation of a merged chunk (by its stable merged id), until the room closes. */
  chunkEdits: Record<string, string>;
  /**
   * ✎ on a subtitle: one line is stored on the cue (per language, marked as the learner's, never
   * overwritten); a merged chunk keeps its wording for this session and goes into SAVED with ♡.
   */
  editTranslation(unit: ContentSentence, text: string): Promise<void>;
  open(content: ContentItem, sentences: ContentSentence[]): void;
  appendSentences(content: ContentItem, sentences: ContentSentence[]): void;
  close(): void;
  /** The media clock: a <video> element, or the YouTube IFrame player adapter. */
  attach(el: MediaLike | null): void;
  seek(ms: number): void;
  seekToLine(i: number, play?: boolean): void;
  play(): Promise<void>;
  pause(): void;
  toggle(): Promise<void>;
  next(): void;
  prev(): void;
  /** Replay the current line once. */
  repeatSentence(): void;
  /** Play only line i, then stop. */
  playLine(i: number): void;
  /** "Lặp câu hiện tại" (R): loop the current line / merged lines. */
  setLoop(v: boolean): void;
  /** "+ Gộp câu sau": add the next line to the selection. */
  extendRange(): void;
  /** "- Bớt câu": drop the last merged line. */
  shrinkRange(): void;
  /** "+ Thêm câu trước": add the previous line to the start of the selection. */
  extendStart(): void;
  /** "- Bớt câu đầu": drop the first merged line. */
  shrinkStart(): void;
  /** "× Bỏ gộp" */
  clearRange(): void;
  /** Shift+Click: select every line between the anchor (current selection start) and line i. */
  selectTo(i: number): void;
  /** Play the merged range once, then stop. */
  playRange(): void;
  setRate(rate: number): void;
  /** Snapshot for saving a clip: thumbnail at the line start (if the frame is on screen) and context lines. */
  snippetFor(s: ContentSentence): { thumbnail: string | null; context: SnippetContext };
  /** Thumbnail at `ms` without disturbing playback (null when no video is loaded). */
  thumbnailAt(ms: number): Promise<string | null>;
  /** Internal: called by the frame loop / media events. */
  sync(): void;
}

let el: MediaLike | null = null;
let raf = 0;
let cursorTimer: ReturnType<typeof setTimeout> | null = null;
/** Line index we already auto-paused at, so pressing play continues instead of re-pausing. */
let autoPausedAt = -1;
let detach: (() => void) | null = null;

const LEAD_MS = 80; // start a hair early so the first syllable isn't clipped
/** Minimum gap between two loop seeks (YouTube's buffering events must never drive a seek storm). */
export const LOOP_SEEK_GAP_MS = 350;
let lastLoopSeekAt = 0;

/**
 * "Lặp câu hiện tại" (R): jump back to the start of the looped line. Returns false (and does
 * nothing) when the cue has no usable start, no player is mounted, or the previous loop seek was
 * less than LOOP_SEEK_GAP_MS ago. A media clock that still reports the old position right after a
 * seek (YouTube's getCurrentTime lags) used to trigger seek → seeked → sync → seek in one tight
 * microtask loop, freezing the whole app.
 */
export function loopSeek(media: MediaLike | null, startMs: number | null | undefined, now = Date.now()): boolean {
  if (startMs == null || !Number.isFinite(startMs) || startMs < 0) return false;
  if (!media || typeof media.play !== "function") return false;
  if (now - lastLoopSeekAt < LOOP_SEEK_GAP_MS) return false;
  lastLoopSeekAt = now;
  media.currentTime = Math.max(0, startMs - LEAD_MS) / 1000;
  return true;
}
/** Test hook. */
export function _resetLoopSeek() {
  lastLoopSeekAt = 0;
}

function saveCursor(contentId: string, i: number) {
  if (cursorTimer) clearTimeout(cursorTimer);
  cursorTimer = setTimeout(() => void getRepository().updateProgress(contentId, i), 800);
}

/** True while a speaking take is being recorded (set by the recorder): the chunk stays put. */
let practiceLocked = false;
/** +/− changed the chunk: replay it from its first line (keeps playing / paused as it was). */
function seekToChunk(start: number) {
  const st = useVideo.getState();
  const s = st.sentences[start];
  if (!s || s.startMs == null) return;
  autoPausedAt = -1;
  st.seek(Math.max(0, s.startMs - LEAD_MS));
}
export function setPracticeLock(v: boolean) {
  practiceLocked = v;
}

function loop() {
  useVideo.getState().sync();
  raf = el && !el.paused ? requestAnimationFrame(loop) : 0;
}

function startLoop() {
  if (!raf) raf = requestAnimationFrame(loop);
}

export const useVideo = create<VideoState>((set, get) => ({
  content: null,
  sentences: [],
  active: -1,
  currentMs: 0,
  durationMs: 0,
  playing: false,
  loopSentence: false,
  stopAtMs: null,
  range: null,
  chunkEdits: {},

  async editTranslation(unit, text) {
    const ids = unit.mergedLineIds ?? [unit.id];
    if (ids.length > 1) {
      const chunkEdits = { ...get().chunkEdits };
      if (text.trim()) chunkEdits[unit.id] = text.trim();
      else delete chunkEdits[unit.id];
      set({ chunkEdits });
      return;
    }
    const line = get().sentences.find((s) => s.id === ids[0]);
    if (!line) return;
    const { saveUserTranslation } = await import("../pipeline/run");
    const next = await saveUserTranslation(line, text);
    // Card and list show it at once (the store reload that follows brings the same).
    set({ sentences: get().sentences.map((s) => (s.id === next.id ? next : s)) });
  },

  open(content, sentences) {
    autoPausedAt = -1;
    const resume = Math.min(content.progressCursor, Math.max(0, sentences.length - 1));
    set({ content, sentences, active: sentences.length ? resume : -1, currentMs: 0, playing: false, stopAtMs: null, loopSentence: false, range: null, chunkEdits: {} });
  },
  appendSentences(content, more) {
    if (get().content?.id !== content.id) return;
    const map = new Map(get().sentences.map((s) => [s.seqIndex, s]));
    for (const s of more) {
      const old = map.get(s.seqIndex);
      if (old && old.id === s.id && old.viTranslation === s.viTranslation && old.pinyinText === s.pinyinText && old.glossLang === s.glossLang) continue;
      // A learner's edit shown already is never replaced by an older copy still in flight.
      if (old?.isUserEdited && !s.isUserEdited && old.id === s.id) continue;
      map.set(s.seqIndex, s);
    }
    set({ content, sentences: [...map.values()].sort((a, b) => a.seqIndex - b.seqIndex) });
  },
  close() {
    get().pause();
    set({ content: null, sentences: [], active: -1, stopAtMs: null, range: null });
  },

  attach(next) {
    detach?.();
    detach = null;
    el = next;
    if (!el) return;
    const v = el;
    v.playbackRate = useSettings.getState().settings.videoRate;
    const onPlay = () => {
      set({ playing: true });
      startLoop();
    };
    const onPause = () => {
      set({ playing: false });
      get().sync();
    };
    const onMeta = () => {
      set({ durationMs: Number.isFinite(v.duration) ? Math.round(v.duration * 1000) : 0 });
      // Resume at the saved line.
      const s = get().sentences[get().active];
      if (s?.startMs && v.currentTime === 0) v.currentTime = Math.max(0, s.startMs - LEAD_MS) / 1000;
    };
    const onSeeked = () => get().sync();
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("timeupdate", onSeeked);
    detach = () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("timeupdate", onSeeked);
      cancelAnimationFrame(raf);
      raf = 0;
    };
  },

  sync() {
    if (!el) return;
    const ms = el.currentTime * 1000;
    const { sentences, active, loopSentence, stopAtMs, content, range } = get();
    const playing = !el.paused;
    const cur = sentences[active];
    const inRange = range !== null && active >= range.start && active <= range.end;

    if (!Number.isFinite(ms)) return;
    // Merged lines loop / auto-pause as one unit. Past the end of the looped line we only ever seek
    // back (throttled) and return: no store update until the clock is back inside the line.
    if (playing && loopSentence && inRange) {
      const a = sentences[range.start];
      const b = sentences[range.end];
      if (b?.endMs != null && a?.startMs != null && b.endMs > a.startMs && ms >= b.endMs) {
        loopSeek(el, a.startMs);
        return;
      }
    } else if (playing && loopSentence && cur?.endMs != null && cur.startMs != null && cur.endMs > cur.startMs && ms >= cur.endMs) {
      loopSeek(el, cur.startMs);
      return;
    }
    if (playing && stopAtMs !== null && ms >= stopAtMs) {
      el.pause();
      set({ stopAtMs: null });
      return;
    }
    if (
      playing &&
      !loopSentence &&
      useSettings.getState().settings.videoAutoPause &&
      cur?.endMs != null &&
      ms >= cur.endMs - 30 &&
      !(inRange && active < range.end) &&
      autoPausedAt !== active
    ) {
      autoPausedAt = active;
      el.pause();
      return;
    }

    // Seeks land LEAD_MS before a line; count that as the line, not the tail of the previous one.
    let i = cueIndexAt(sentences, ms + LEAD_MS + 20);
    // Between lines, keep the previous line highlighted; before the first, show nothing.
    if (i < 0) i = sentences.length && (sentences[0].startMs ?? 0) - ms < 400 ? 0 : -1;
    const patch: Partial<VideoState> = {};
    if (Math.abs(ms - get().currentMs) >= 40) patch.currentMs = ms;
    if (i !== active && !(loopSentence && playing && !inRange)) {
      patch.active = i;
      // Normal playback (no "Lặp đoạn", not recording): once the video leaves a merged chunk, the
      // chunk is done and the subtitle under the player follows the line being spoken again.
      if (range && i >= 0 && (i < range.start || i > range.end) && !loopSentence && !practiceLocked) patch.range = null;
      if (i !== autoPausedAt) autoPausedAt = -1;
      if (content && i >= 0) saveCursor(content.id, i);
    }
    if (Object.keys(patch).length) set(patch);
  },

  seek(ms) {
    if (!el || !Number.isFinite(ms)) return;
    el.currentTime = Math.max(0, ms) / 1000;
    set({ currentMs: ms });
  },
  seekToLine(i, play = false) {
    const s = get().sentences[i];
    if (!s || s.startMs == null) return;
    autoPausedAt = -1;
    set({ active: i, stopAtMs: null, range: null });
    get().seek(Math.max(0, s.startMs - LEAD_MS));
    if (get().content) saveCursor(get().content!.id, i);
    if (play) void get().play();
  },
  async play() {
    if (!el) return;
    el.playbackRate = useSettings.getState().settings.videoRate;
    try {
      await el.play();
    } catch {
      /* autoplay policy: needs a user gesture; the button press provides one */
    }
  },
  pause() {
    el?.pause();
  },
  async toggle() {
    if (!el) return;
    if (el.paused) {
      set({ stopAtMs: null });
      await get().play();
    } else get().pause();
  },
  next() {
    const { active, sentences, range } = get();
    const i = Math.min((range?.end ?? active) + 1, sentences.length - 1);
    get().seekToLine(i, Boolean(el && !el.paused));
  },
  prev() {
    const { active } = get();
    get().seekToLine(Math.max(0, active - 1), Boolean(el && !el.paused));
  },
  repeatSentence() {
    if (get().range) return get().playRange();
    get().playLine(Math.max(0, get().active));
  },
  playLine(i) {
    const s = get().sentences[i];
    if (!s || s.startMs == null || s.endMs == null) return;
    get().seekToLine(i);
    autoPausedAt = i; // the one-shot stop handles the end
    set({ stopAtMs: s.endMs + 120 });
    void get().play();
  },
  setLoop(v) {
    if (v === get().loopSentence) return;
    set({ loopSentence: v });
    // Turning "Lặp câu hiện tại" on while paused starts the line (or merged lines) so the loop is heard.
    if (v && el && el.paused) {
      const { range, active, sentences } = get();
      const first = sentences[range?.start ?? Math.max(0, active)];
      if (first?.startMs == null || !Number.isFinite(first.startMs)) return;
      autoPausedAt = -1;
      set({ stopAtMs: null, ...(range ? {} : { active: Math.max(0, active) }) });
      get().seek(Math.max(0, first.startMs - LEAD_MS));
      void get().play();
    }
  },
  extendRange() {
    const { active, range, sentences } = get();
    if (active < 0) return;
    const start = range?.start ?? active;
    const end = Math.min(sentences.length - 1, (range?.end ?? active) + 1);
    if (end > start) {
      set({ range: { start, end }, active: start });
      seekToChunk(start);
    }
  },
  shrinkRange() {
    const { range } = get();
    if (!range) return;
    const end = range.end - 1;
    set({ range: end > range.start ? { start: range.start, end } : null, active: range.start });
    seekToChunk(range.start);
  },
  extendStart() {
    const { active, range } = get();
    if (active < 0) return;
    const end = range?.end ?? active;
    const start = Math.max(0, (range?.start ?? active) - 1);
    if (end > start) {
      set({ range: { start, end }, active: start });
      seekToChunk(start);
    }
  },
  shrinkStart() {
    const { range } = get();
    if (!range) return;
    const start = range.start + 1;
    set({ range: range.end > start ? { start, end: range.end } : null, active: start });
    seekToChunk(start);
  },
  clearRange() {
    const { range } = get();
    if (range) set({ range: null, active: range.start });
  },
  selectTo(i) {
    const { active, range, sentences } = get();
    if (!sentences[i]) return;
    const anchor = range?.start ?? (active >= 0 ? active : i);
    const start = Math.min(anchor, i);
    const end = Math.max(anchor, i);
    if (end === start) return get().seekToLine(i);
    get().seekToLine(start);
    set({ range: { start, end } });
  },
  playRange() {
    const { range, sentences } = get();
    if (!range) return get().playLine(Math.max(0, get().active));
    const a = sentences[range.start];
    const b = sentences[range.end];
    if (a?.startMs == null || b?.endMs == null) return;
    autoPausedAt = -1;
    set({ active: range.start, stopAtMs: b.endMs + 120 });
    get().seek(Math.max(0, a.startMs - LEAD_MS));
    void get().play();
  },
  setRate(rate) {
    const r = Math.max(0.5, Math.min(2, rate));
    useSettings.getState().update({ videoRate: r });
    if (el) el.playbackRate = r;
  },
  snippetFor(s) {
    const { sentences } = get();
    const ids = s.mergedLineIds ?? [s.id];
    const i = sentences.findIndex((x) => x.id === ids[0]);
    const j = sentences.findIndex((x) => x.id === ids[ids.length - 1]);
    const context: SnippetContext = {
      prev: i > 0 ? sentences[i - 1].rawText : null,
      current: s.rawText,
      next: j >= 0 && j + 1 < sentences.length ? sentences[j + 1].rawText : null,
    };
    // Only grab the frame if the picture currently shows this line (no seeking behind the learner's back).
    const onLine = el && s.startMs != null && s.endMs != null && el.currentTime * 1000 >= s.startMs - 500 && el.currentTime * 1000 <= s.endMs + 500;
    const cover = linkCover(get().content);
    if (cover) return { thumbnail: cover, context };
    return { thumbnail: onLine && el instanceof HTMLVideoElement ? captureFrame(el) : null, context };
  },
  async thumbnailAt(ms) {
    const cover = linkCover(get().content);
    if (cover) return cover;
    const src = el?.currentSrc;
    return src ? captureFrameAt(src, ms) : null;
  },
}));

/** The cover image of a link video (YouTube thumbnail / Bilibili cover); null for an uploaded file. */
function linkCover(c: ContentItem | null | undefined): string | null {
  if (c?.sourceType === "bilibili") return c.coverUrl ? `${c.coverUrl}@320w_180h_1c.jpg` : null;
  return c?.youtubeVideoId ? youTubeThumbnail(c.youtubeVideoId, "mq") : null;
}

/** True when the VIDEO pane is the one keyboard shortcuts should drive. */
export function videoHasFocus(): boolean {
  return typeof window !== "undefined" && window.location.pathname.startsWith("/video") && Boolean(useVideo.getState().content) && Boolean(el);
}

/** Lines in the current selection: the merged range, else the active line. */
export function selectedLines(st: Pick<VideoState, "sentences" | "active" | "range"> = useVideo.getState()): ContentSentence[] {
  if (st.range) return st.sentences.slice(st.range.start, st.range.end + 1);
  const s = st.sentences[st.active];
  return s ? [s] : [];
}

/** What 🎙 / ♥ act on: the merged range as one sentence, else the active line. */
export function selectedUnit(st?: Pick<VideoState, "sentences" | "active" | "range"> & { chunkEdits?: Record<string, string> }): ContentSentence | undefined {
  const lines = selectedLines(st);
  if (!lines.length) return undefined;
  const unit = mergeSentences(lines);
  const own = (st ?? useVideo.getState()).chunkEdits?.[unit.id];
  return own ? { ...unit, viTranslation: own, viTranslationSource: "user", isUserEdited: true } : unit;
}
