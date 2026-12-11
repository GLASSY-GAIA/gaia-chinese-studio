import { TARGET_RE } from "@/lib/lang/script";
import { dropPinyinLines } from "./cleanSubtitles";
import { normalizeChineseText } from "../chinese/normalizeChineseText";
/**
 * Subtitle ingestion: SRT, WebVTT and ASS/SSA → timed cues.
 *
 * Parsing is deterministic and never touches the media. Styling/positioning markup is stripped,
 * line breaks inside one cue are joined (Chinese needs no space; Latin text gets one).
 */

export type SubtitleFormat = "srt" | "vtt" | "ass";

export interface SubtitleCue {
  startMs: number;
  endMs: number;
  text: string;
}

export function detectSubtitleFormat(src: string, filename = ""): SubtitleFormat {
  const ext = filename.toLowerCase().split(".").pop();
  if (ext === "vtt") return "vtt";
  if (ext === "ass" || ext === "ssa") return "ass";
  if (ext === "srt") return "srt";
  const head = src.replace(/^﻿/, "").trimStart();
  if (head.startsWith("WEBVTT")) return "vtt";
  if (/^\[Script Info\]/im.test(head) || /^\[Events\]/im.test(src)) return "ass";
  return "srt";
}

/** "01:02:03,456" | "02:03.456" | "1:02:03.45" (ASS centiseconds) → ms. */
export function parseTimestamp(ts: string): number {
  const m = ts.trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.,](\d{1,3}))?$/);
  if (!m) return Number.NaN;
  const [, h, mi, s, frac = "0"] = m;
  const ms = frac.length === 1 ? Number(frac) * 100 : frac.length === 2 ? Number(frac) * 10 : Number(frac);
  return ((Number(h ?? 0) * 60 + Number(mi)) * 60 + Number(s)) * 1000 + ms;
}

const HAN = TARGET_RE;

/** Join the lines of one cue: no space between CJK runs, one space between Latin words. */
function joinLines(lines: string[]): string {
  let out = "";
  // A pinyin reading under the Chinese line goes before the lines are glued together.
  for (const raw of dropPinyinLines(lines.map((l) => l.trim()).filter(Boolean))) {
    const line = raw.trim();
    if (!line) continue;
    if (!out) out = line;
    else {
      const a = out[out.length - 1];
      const b = line[0];
      out += HAN.test(a) || HAN.test(b) || /[，。！？、：；”」』）]/.test(a) ? "" : " ";
      out += line;
    }
  }
  return out;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

/** Remove HTML-ish tags (<i>, <font>, <c.yellow>, <00:01.000>) and SRT {\an8} overrides. */
function stripMarkup(s: string): string {
  return decodeEntities(s.replace(/<[^>]*>/g, "").replace(/\{\\[^}]*\}/g, ""));
}

function finalize(cues: SubtitleCue[]): SubtitleCue[] {
  return cues
    .map((c) => ({ ...c, text: normalizeChineseText(c.text, { simplify: false }) }))
    .filter((c) => c.text && Number.isFinite(c.startMs) && Number.isFinite(c.endMs) && c.endMs > c.startMs)
    .sort((a, b) => a.startMs - b.startMs || a.endMs - b.endMs);
}

export function parseSrt(src: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  const blocks = src.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split("\n");
    const ti = lines.findIndex((l) => l.includes("-->"));
    if (ti < 0) continue;
    const [a, b] = lines[ti].split("-->");
    cues.push({
      startMs: parseTimestamp(a),
      endMs: parseTimestamp(b.trim().split(/\s+/)[0]),
      text: joinLines(lines.slice(ti + 1).map(stripMarkup)),
    });
  }
  return finalize(cues);
}

export function parseVtt(src: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  const blocks = src.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split("\n");
    if (/^(WEBVTT|NOTE|STYLE|REGION)\b/.test(lines[0])) continue;
    const ti = lines.findIndex((l) => l.includes("-->"));
    if (ti < 0) continue;
    const [a, rest] = lines[ti].split("-->");
    cues.push({
      startMs: parseTimestamp(a),
      // Cue settings ("align:start position:10%") follow the end time.
      endMs: parseTimestamp(rest.trim().split(/\s+/)[0]),
      text: joinLines(lines.slice(ti + 1).map(stripMarkup)),
    });
  }
  return finalize(cues);
}

/** ASS/SSA: reads the [Events] Format line so column order is honoured; skips comments and drawings. */
export function parseAss(src: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  const lines = src.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n");
  let inEvents = false;
  let format = ["layer", "start", "end", "style", "name", "marginl", "marginr", "marginv", "effect", "text"];
  for (const line of lines) {
    const t = line.trim();
    if (/^\[.*\]$/.test(t)) {
      inEvents = /^\[events\]$/i.test(t);
      continue;
    }
    if (!inEvents) continue;
    if (/^format\s*:/i.test(t)) {
      format = t
        .replace(/^format\s*:/i, "")
        .split(",")
        .map((f) => f.trim().toLowerCase());
      continue;
    }
    if (!/^dialogue\s*:/i.test(t)) continue;
    const body = t.replace(/^dialogue\s*:\s*/i, "");
    // Text is the last column and may itself contain commas.
    const parts = body.split(",");
    const fields = [...parts.slice(0, format.length - 1), parts.slice(format.length - 1).join(",")];
    const get = (k: string) => fields[format.indexOf(k)] ?? "";
    const rawText = get("text");
    if (/\{[^}]*\\p[1-9]/.test(rawText)) continue; // vector drawing, not dialogue
    const text = rawText
      .replace(/\{[^}]*\}/g, "")
      .replace(/\\h/g, " ")
      .split(/\\[Nn]/);
    cues.push({ startMs: parseTimestamp(get("start")), endMs: parseTimestamp(get("end")), text: joinLines(text.map(stripMarkup)) });
  }
  return finalize(cues);
}

export function parseSubtitles(src: string, filename = ""): { format: SubtitleFormat; cues: SubtitleCue[] } {
  const format = detectSubtitleFormat(src, filename);
  const cues = format === "vtt" ? parseVtt(src) : format === "ass" ? parseAss(src) : parseSrt(src);
  return { format, cues: mergeDuplicates(cues) };
}

/**
 * Karaoke-style files repeat the same line with growing end times, and some rips duplicate cues.
 * Merge exact-duplicate, touching/overlapping cues so one spoken line = one sentence.
 */
function mergeDuplicates(cues: SubtitleCue[]): SubtitleCue[] {
  const out: SubtitleCue[] = [];
  for (const c of cues) {
    const prev = out[out.length - 1];
    if (prev && prev.text === c.text && c.startMs <= prev.endMs + 40) prev.endMs = Math.max(prev.endMs, c.endMs);
    else out.push({ ...c });
  }
  return out;
}

/** True when most cues contain Han characters (to tell a Chinese track from a Vietnamese one). */
export function looksChinese(cues: SubtitleCue[]): boolean {
  if (!cues.length) return false;
  return cues.filter((c) => HAN.test(c.text)).length / cues.length >= 0.5;
}

/**
 * Attach a Vietnamese track to the Chinese cues by time overlap: each Chinese cue takes every
 * Vietnamese cue whose midpoint falls inside it, or failing that, the one it overlaps most.
 */
export function alignTranslations(zh: SubtitleCue[], vi: SubtitleCue[]): Array<string | null> {
  return zh.map((z) => {
    const inside = vi.filter((v) => {
      const mid = (v.startMs + v.endMs) / 2;
      return mid >= z.startMs && mid < z.endMs;
    });
    if (inside.length) return inside.map((v) => v.text).join(" ");
    let best: SubtitleCue | null = null;
    let bestOverlap = 0;
    for (const v of vi) {
      const o = Math.min(z.endMs, v.endMs) - Math.max(z.startMs, v.startMs);
      if (o > bestOverlap) {
        bestOverlap = o;
        best = v;
      }
    }
    return best && bestOverlap >= Math.min(300, (z.endMs - z.startMs) / 3) ? best.text : null;
  });
}

/**
 * Pair a translation track with the Chinese lines by time, for link videos whose two tracks were
 * timed separately. Each translation cue goes to the Chinese line it overlaps most, provided the
 * overlap covers ≥ 50% of either cue; a cue with no such line goes to the nearest Chinese line
 * (by midpoint, within 1.5 s). Cues sharing a line are joined in order, so no text is duplicated
 * across lines and nothing drifts.
 */
export function alignByOverlap(zh: SubtitleCue[], tr: SubtitleCue[]): Array<string | null> {
  const out: string[][] = zh.map(() => []);
  const mid = (c: SubtitleCue) => (c.startMs + c.endMs) / 2;
  for (const t of tr) {
    let best = -1;
    let bestOverlap = 0;
    for (let i = 0; i < zh.length; i++) {
      const z = zh[i];
      if (z.startMs > t.endMs) break;
      const o = Math.min(z.endMs, t.endMs) - Math.max(z.startMs, t.startMs);
      if (o > bestOverlap) {
        bestOverlap = o;
        best = i;
      }
    }
    const tDur = Math.max(1, t.endMs - t.startMs);
    const ok = best >= 0 && (bestOverlap / tDur >= 0.5 || bestOverlap / Math.max(1, zh[best].endMs - zh[best].startMs) >= 0.5);
    if (!ok) {
      best = -1;
      let dist = 1500;
      zh.forEach((z, i) => {
        const d = Math.abs(mid(z) - mid(t));
        if (d <= dist) {
          dist = d;
          best = i;
        }
      });
    }
    if (best >= 0 && t.text.trim()) out[best].push(t.text.trim());
  }
  return out.map((xs) => (xs.length ? xs.join(" ") : null));
}

export function formatClock(ms: number, withMs = false): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const base = `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(s).padStart(2, "0")}`;
  return withMs ? `${base}.${Math.floor((ms % 1000) / 100)}` : base;
}

/** Index of the cue at `ms`, or the last cue that started before it (so the transcript never jumps to nothing between lines). */
export function cueIndexAt(cues: Array<{ startMs: number | null; endMs: number | null }>, ms: number): number {
  let lo = 0;
  let hi = cues.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if ((cues[mid].startMs ?? 0) <= ms) {
      ans = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return ans;
}
