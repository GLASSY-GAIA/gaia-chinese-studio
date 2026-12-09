import { parseSubtitles, type SubtitleCue } from "./subtitles";

/**
 * Subtitles pasted as text, for when YouTube walls the server and no extension is installed:
 *   - YouTube's own "Show transcript" panel, selected and copied (a timestamp line, then the line's
 *     text; newer layouts add a spoken-length label such as "3 seconds" / "3 giây" under each stamp)
 *   - "0:03 大家好" (timestamp and text on one line)
 *   - a whole .srt / .vtt / .ass file pasted as text
 * Runs entirely in the browser: no server, no extension, works for any video the learner can watch.
 */

const STAMP = /^\[?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?\]?$/;
const STAMP_INLINE = /^\[?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?\]?\s+(.+)$/;
/** "3 seconds", "1 minute, 5 seconds", "1 phút, 5 giây", "1分钟5秒", "1분 5초"… (screen-reader labels in the copied panel). */
const SPOKEN_LENGTH =
  /^(?:\d+\s*(?:seconds?|secs?|minutes?|mins?|hours?|giây|phút|giờ|秒钟?|秒鐘|分钟|分鐘|分|小时|小時|時間|초|분|시간|secondes?|heures?|segundos?|minutos?|horas?|sekunden?|minuten?|stunden?|secondi|minuti|ore|detik|menit|jam|saat|minit|วินาที|นาที|ชั่วโมง|секунд[аы]?|минут[аы]?|час(?:а|ов)?)\s*,?\s*(?:and|và|et|y|e|und|dan|และ|и)?\s*)+$/i;
const NOISE = /^(?:transcript|bản chép lời|chép lời|文字记录|字幕|搜索文字记录|search (?:in )?(?:video|transcript)|tìm kiếm trong video|show transcript|hiện bản chép lời|hide transcript|ẩn bản chép lời)$/i;

const toMs = (stamp: string) => stamp.split(":").reduce((acc, p) => acc * 60 + Number(p), 0) * 1000;

export function parseTranscriptPaste(text: string): SubtitleCue[] {
  const src = text.replace(/\r\n?/g, "\n").replace(/^﻿/, "").trim();
  if (!src) return [];
  // A pasted subtitle file.
  if (/^WEBVTT/.test(src) || /-->/.test(src) || /^\[Script Info\]/im.test(src)) {
    const name = /^WEBVTT/.test(src) ? "paste.vtt" : /^\[Script Info\]/im.test(src) ? "paste.ass" : "paste.srt";
    return parseSubtitles(src, name).cues;
  }
  const starts: Array<{ startMs: number; lines: string[] }> = [];
  for (const raw of src.split("\n")) {
    const line = raw.trim();
    if (!line || NOISE.test(line)) continue;
    const s = STAMP.exec(line);
    if (s) {
      starts.push({ startMs: toMs(s[1]), lines: [] });
      continue;
    }
    const inline = STAMP_INLINE.exec(line);
    if (inline) {
      starts.push({ startMs: toMs(inline[1]), lines: [inline[2].trim()] });
      continue;
    }
    if (SPOKEN_LENGTH.test(line)) continue;
    // Text before the first timestamp (a title or panel heading) is dropped.
    starts[starts.length - 1]?.lines.push(line);
  }
  const cues: SubtitleCue[] = [];
  const blocks = starts.filter((b) => b.lines.length).sort((a, b) => a.startMs - b.startMs);
  blocks.forEach((b, i) => {
    const next = blocks[i + 1]?.startMs;
    const endMs = next != null && next > b.startMs ? Math.min(next, b.startMs + 10_000) : b.startMs + 4000;
    cues.push({ startMs: b.startMs, endMs, text: b.lines.join("\n") });
  });
  return cues;
}
