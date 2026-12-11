import { TARGET_RE } from "@/lib/lang/script";
import type { Token } from "../types/domain";

/*
 * Spoken-word tracking for TTS playback (READ, TRÌNH PHÁT, VIDEO, ĐÃ LƯU, LUYỆN NÓI).
 *
 * Every token gets its exact [charStart, charEnd) in the sentence text and a Mandarin timing
 * weight. A forward-only cursor (`last`) means a repeated word (一 … 一个 … 一颗 … 另一个) can never
 * pull the highlight back to its first occurrence:
 *   - by character (server marks, Web Speech onboundary): the token covering charIndex, searched from `last`;
 *   - by time (no marks / between sparse boundaries): the token whose weighted [startMs, endMs) covers t.
 */

export interface TimelineToken {
  /** Index in sentence.tokens. */
  index: number;
  charStart: number;
  charEnd: number;
  isPunctuation: boolean;
  weight: number;
  /** Cumulative weight before this token. */
  at: number;
}

const NEUTRAL = new Set(["的", "了", "着", "过", "吗", "呢", "吧", "啊", "呀"]);
const SHORT_PAUSE = /^[，、；：,;:]+$/;
const LONG_PAUSE = /^[。！？”!?.…」』]+$/;
const HAN = TARGET_RE;

function weightOf(t: Pick<Token, "text" | "isHan">): { weight: number; punct: boolean } {
  const text = t.text.trim();
  if (!text) return { weight: 0, punct: true };
  if (SHORT_PAUSE.test(text)) return { weight: 0.45, punct: true };
  if (LONG_PAUSE.test(text)) return { weight: 0.75, punct: true };
  if (!t.isHan && !/[\p{L}\p{N}]/u.test(text)) return { weight: 0, punct: true };
  let w = 0;
  for (const ch of text) w += HAN.test(ch) ? (NEUTRAL.has(ch) && text.length === 1 ? 0.65 : 1) : /[\p{L}\p{N}]/u.test(ch) ? 0.35 : 0;
  return { weight: Math.max(w, 0.35), punct: false };
}

export function buildTimeline(tokens: Array<Pick<Token, "text" | "isHan" | "start" | "end">>): { tokens: TimelineToken[]; total: number } {
  const out: TimelineToken[] = [];
  let at = 0;
  tokens.forEach((t, index) => {
    const { weight, punct } = weightOf(t);
    out.push({ index, charStart: t.start, charEnd: t.end, isPunctuation: punct, weight, at });
    at += weight;
  });
  return { tokens: out, total: at };
}

export class SpokenWordTracker {
  readonly line: TimelineToken[];
  readonly total: number;
  /** Forward-only cursor into `line`. */
  private last = 0;
  private started = false;

  constructor(tokens: Array<Pick<Token, "text" | "isHan" | "start" | "end">>) {
    const tl = buildTimeline(tokens);
    this.line = tl.tokens;
    this.total = tl.total;
  }

  reset() {
    this.last = 0;
    this.started = false;
  }

  /** Char offset of the current spoken word (its start), or -1 before the first word. */
  get char(): number {
    return this.started ? (this.line[this.last]?.charStart ?? -1) : -1;
  }

  /** Index into `line` of the current word (-1 before the first). */
  get cursor(): number {
    return this.started ? this.last : -1;
  }

  private nextWord(from: number): number {
    for (let i = from; i < this.line.length; i++) if (!this.line[i].isPunctuation) return i;
    return -1;
  }

  /** Snap to the word covering `charIndex`, never earlier than the current one. Returns the char offset. */
  atChar(charIndex: number): number {
    if (charIndex < 0) return this.char;
    for (let i = this.started ? this.last : 0; i < this.line.length; i++) {
      const t = this.line[i];
      if (charIndex < t.charEnd) {
        const w = t.isPunctuation ? this.nextWord(i) : i;
        if (w >= 0 && (!this.started || w >= this.last)) {
          this.last = w;
          this.started = true;
        }
        break;
      }
    }
    return this.char;
  }

  /** Weighted position (0 … total) of the start of line[i]. */
  startUnit(i: number): number {
    return this.line[i]?.at ?? this.total;
  }

  /**
   * Move to the word at weighted position `unit` (0 … total), forward only. Punctuation is a
   * pause: the previous word stays lit through it.
   */
  atUnit(unit: number): number {
    let lo = this.started ? this.last : 0;
    let hi = this.line.length - 1;
    // Binary search for the last token whose start ≤ unit.
    let found = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (this.line[mid].at <= unit) {
        found = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    if (found < 0) return this.char;
    let w = found;
    while (w >= 0 && this.line[w].isPunctuation) w--;
    if (w < 0) w = this.nextWord(found);
    if (w >= 0 && (!this.started || w > this.last)) {
      this.last = w;
      this.started = true;
    }
    return this.char;
  }

  /** Time-based: `ms` into a clip of `durationMs` (lead-in / tail silence trimmed proportionally). */
  atTime(ms: number, durationMs: number, padMs = 120): number {
    const usable = Math.max(1, durationMs - padMs * 2);
    return this.atUnit(((ms - padMs) / usable) * this.total);
  }
}

/**
 * Web Speech pacing: roughly how long one weight unit (≈ one syllable) lasts at `rate`.
 * Deliberately a little slow, so the timer never runs ahead of a sparse onboundary voice.
 */
export const deviceUnitMs = (rate: number) => 270 / Math.max(0.3, rate);
