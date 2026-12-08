import { TARGET_CLASS, TARGET_RE, UNSPACED } from "@/lib/lang/script";
import { L } from "@/i18n/messages";
import { normalizeSameLength } from "../chinese/normalizeChineseText";
/**
 * Offset-preserving normalization and sentence splitting.
 *
 * `normalizeForLookup` maps UTF-16 code units 1:1 so that every offset into the
 * normalized string is also a valid offset into the raw string. That lets us
 * segment / look up on clean text while always rendering the user's raw text.
 */

/** A target-language character (Han in Chinese, kanji/kana in Japanese, Hangul in Korean). */
export const HAN_RE = TARGET_RE;
export const isHan = (s: string) => HAN_RE.test(s);

export function normalizeForLookup(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const c = raw.charCodeAt(i);
    if (c >= 0xff10 && c <= 0xff19) out += String.fromCharCode(c - 0xfee0); // full-width digits
    else if ((c >= 0xff21 && c <= 0xff3a) || (c >= 0xff41 && c <= 0xff5a)) out += String.fromCharCode(c - 0xfee0); // letters
    else if (c === 0x3000) out += " "; // ideographic space
    else out += raw[i];
  }
  // Kangxi radicals / compatibility ideographs → standard characters (1:1, offsets kept).
  return normalizeSameLength(out);
}

export interface SentenceSpan {
  text: string;
  start: number;
  end: number;
  paragraphIndex: number;
}

const TERMINATORS = new Set(["。", "！", "？", "!", "?", "；", ";", "…"]);
const CLOSERS = new Set(["”", "’", "」", "』", "）", ")", "】", "》", '"', "'", "…", "。", "！", "？", "!", "?"]);

const HAN_CHAR = TARGET_RE;
const MID_SENTENCE_END = /[，、：,:—]$/u;
const visible = (l: string) => [...l.replace(/\s+/g, "")].length;

/**
 * Line breaks that only come from layout (a PDF, an OCR'd page, a narrow chat window) cut a
 * sentence — even a word — in two: "希望我\n们答应…". Such a break is removed before splitting:
 *   - a line ending in a comma-like mark (，、：) always continues, and
 *   - a line ending in a Chinese character (no 。！？; …) continues into a line that starts with one
 *     when it is a long, "full" line (14+ characters and at least 80% of the block's longest line).
 * Blank lines (paragraphs) and short lines (verse, lyrics, lists, dialogue) are kept as they are.
 */
export function joinSoftWraps(raw: string): string {
  return raw
    .replace(/\r\n?/g, "\n")
    .split(/(\n[ \t\u3000]*\n\s*)/)
    .map((block) => {
      if (/^\n/.test(block)) return block; // a paragraph separator
      const lines = block.split("\n");
      if (lines.length < 2) return block;
      const longest = Math.max(...lines.map(visible));
      let out = lines[0];
      for (let i = 1; i < lines.length; i++) {
        const prev = lines[i - 1].trimEnd();
        const next = lines[i].trimStart();
        const last = prev.slice(-1);
        const soft =
          Boolean(next) &&
          (MID_SENTENCE_END.test(prev) ||
            (HAN_CHAR.test(last) && HAN_CHAR.test(next[0] ?? "") && visible(prev) >= 14 && visible(prev) >= longest * 0.8));
        // Chinese and Japanese join directly; Korean keeps its word spacing (띄어쓰기).
        out = soft ? out.trimEnd() + (UNSPACED ? "" : " ") + next : `${out}\n${lines[i]}`;
      }
      return out;
    })
    .join("");
}

/**
 * Split raw text into sentences with offsets. Paragraphs are separated by
 * newlines; closing quotes/brackets stay with their sentence.
 */
export function splitSentences(raw: string): SentenceSpan[] {
  const out: SentenceSpan[] = [];
  let paragraph = 0;
  let i = 0;
  const n = raw.length;
  let sawContentInParagraph = false;

  const push = (s: number, e: number) => {
    // Trim whitespace while keeping offsets exact.
    while (s < e && /\s/.test(raw[s])) s++;
    while (e > s && /\s/.test(raw[e - 1])) e--;
    if (e > s) {
      out.push({ text: raw.slice(s, e), start: s, end: e, paragraphIndex: paragraph });
      sawContentInParagraph = true;
    }
  };

  let start = 0;
  while (i < n) {
    const ch = raw[i];
    if (ch === "\n") {
      push(start, i);
      if (sawContentInParagraph) paragraph++;
      sawContentInParagraph = false;
      i++;
      // collapse blank lines
      while (i < n && /\s/.test(raw[i])) i++;
      start = i;
      continue;
    }
    // Korean (and Latin-punctuated text) ends sentences with "." — not inside 3.5 or "...". Pasted / OCR'd
    // Korean often loses the space after the period (배워요.우리는), so a Hangul syllable right after "." counts too.
    const latinStop = ch === "." && !UNSPACED && (i + 1 >= n || /[\s"'”’)\p{Script=Hangul}]/u.test(raw[i + 1])) && !/\d/.test(raw[i - 1] ?? "");
    if (TERMINATORS.has(ch) || latinStop) {
      let j = i + 1;
      while (j < n && CLOSERS.has(raw[j])) j++;
      push(start, j);
      start = j;
      i = j;
      continue;
    }
    i++;
  }
  push(start, n);
  return out;
}

/**
 * Convert a list of segmented words back into offset tokens. Jieba returns
 * words whose concatenation equals the input; if a segmenter ever drops or
 * alters characters we re-align with indexOf so offsets stay truthful.
 */
export function wordsToSpans(text: string, words: readonly string[]): Array<{ text: string; start: number; end: number }> {
  const spans: Array<{ text: string; start: number; end: number }> = [];
  let pos = 0;
  for (const w of words) {
    if (!w) continue;
    const at = text.startsWith(w, pos) ? pos : text.indexOf(w, pos);
    if (at < 0) continue;
    if (at > pos) spans.push({ text: text.slice(pos, at), start: pos, end: at });
    spans.push({ text: w, start: at, end: at + w.length });
    pos = at + w.length;
  }
  if (pos < text.length) spans.push({ text: text.slice(pos), start: pos, end: text.length });
  return spans;
}

const NO_BREAK_BEFORE = /^[\s，。、！？；：,.!?;:…—–~～·）)」』】》〉”’"'%％]+$/u;
const NO_BREAK_AFTER = /^[（(「『【《〈“‘"']+$/u;

/**
 * Group token indices into units that must not be split across lines (CJK kinsoku):
 * closing punctuation sticks to the preceding word, opening punctuation to the following one.
 * Each Han token is rendered as an inline-flex ruby box, which would otherwise allow a lone
 * "。" to wrap onto its own line.
 */
export function groupForLineBreak(tokens: ReadonlyArray<{ text: string; isHan: boolean }>): number[][] {
  const groups: number[][] = [];
  let pendingOpen: number[] = [];
  tokens.forEach((t, i) => {
    if (!t.isHan && NO_BREAK_AFTER.test(t.text)) {
      pendingOpen.push(i);
      return;
    }
    if (!t.isHan && NO_BREAK_BEFORE.test(t.text) && groups.length && !pendingOpen.length && !/^\s+$/.test(t.text)) {
      groups[groups.length - 1].push(i);
      return;
    }
    groups.push([...pendingOpen, i]);
    pendingOpen = [];
  });
  if (pendingOpen.length) groups.push(pendingOpen);
  return groups;
}

/**
 * Text that is safe to send to a Mandarin synthesizer: Han characters, CJK/ASCII sentence
 * punctuation and digits only. Strips HTML/XML tags, markdown, bracketed annotations, pinyin and
 * Vietnamese (any Latin run), so the voice never spells out romanisation or translations.
 */
export function sanitizeForTts(input: string): string {
  // Kangxi radicals / compatibility ideographs → standard characters, zero-width marks → spaces.
  return normalizeSameLength(input)
    // Natural breath phrasing: …… → …, —— (and a lone dash) → ，
    .replace(/…{2,}|\.{3,}/g, "…")
    .replace(/—{1,}|－{2,}/g, "，")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .replace(/[*_`#>~|[\]{}\\]/g, " ")
    .replace(/[(（][^()（）]*[\p{Script=Latin}][^()（）]*[)）]/gu, " ")
    .replace(/[\p{Script=Latin}\u0300-\u036f']+/gu, " ")
    .replace(new RegExp(`[^${TARGET_CLASS}0-9０-９，。！？、；：“”‘’「」『』《》…—,.!?;:\\s]`, "gu"), " ")
    .replace(/\s+/g, " ")
    // Spaces only survive between two numbers (Mandarin needs none).
    .replace(/ (?![0-9０-９])|(?<![0-9０-９]) /g, "")
    // Stripped Latin leaves orphan punctuation: keep the first mark of a run.
    .replace(/([，。！？、；：,.!?;:])[，。！？、；：,.!?;:]+/g, "$1")
    .replace(/^[，。！？、；：,.!?;:]+/, "")
    .trim();
}

/** Shown instead of a sentence translation when only the offline word-gloss fallback exists. */
export const UNTRANSLATED_VI = L("Chưa có bản dịch câu — nhấn vào từng từ để tra nghĩa", "No sentence translation yet. Tap any word to look it up");

/**
 * A natural Vietnamese sentence translation, or null. The offline mock "translation" is a
 * word-by-word gloss dump ("lượng mưa 10mm tron…"), so it is never shown as a sentence.
 */
/**
 * zh (monolingual) workspace: an everyday sentence needs no plain-Chinese paraphrase. This invisible
 * marker (word joiner) records "looked at, nothing to add", so it is not requested again.
 */
export const NO_PARAPHRASE = "\u2060";

export function sentenceTranslation(s: { viTranslation: string | null; viTranslationSource?: string }): string | null {
  const vi = s.viTranslation?.trim();
  if (!vi || vi === NO_PARAPHRASE || s.viTranslationSource === "mock") return null;
  return vi;
}

/** The sentence has its translation (or, in zh, its paraphrase decision): nothing left to request. */
export function hasTranslationEntry(s: { viTranslation: string | null; viTranslationSource?: string }): boolean {
  return Boolean(s.viTranslation?.trim()) && s.viTranslationSource !== "mock";
}
