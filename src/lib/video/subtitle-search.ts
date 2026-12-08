import { TARGET_RE } from "@/lib/lang/script";
import { toSimplified } from "../chinese/t2sConverter";

/*
 * Phụ đề search: one query matched against a subtitle line's Chinese (Simplified or Traditional
 * input), its pinyin (tones and spaces ignored: "yaoguai" / "yao guai" → yāoguài) and its
 * translation (accent-insensitive in every workspace language).
 */

const HAN = TARGET_RE;

/** Lowercase, accents / tone marks / spacing stripped (ü → u, đ → d). */
export function fold(s: string): string {
  return s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();
}
const squash = (s: string) => fold(s).replace(/[^\p{L}\p{N}]/gu, "");

export interface SearchLine {
  zh: string;
  pinyin: string;
  tr: string | null;
}

export interface LineIndex {
  zh: string;
  py: string;
  tr: string;
}

export const indexLine = (l: SearchLine): LineIndex => ({ zh: toSimplified(l.zh), py: squash(l.pinyin).replace(/\d/g, ""), tr: fold(l.tr ?? "") });

export interface Query {
  raw: string;
  /** Chinese part (Simplified), when the query has Han characters. */
  zh: string | null;
  /** Latin query squashed for pinyin matching. */
  py: string;
  /** Folded query for translation matching. */
  tr: string;
}

export function parseQuery(q: string): Query | null {
  const raw = q.trim();
  if (!raw) return null;
  const zh = HAN.test(raw) ? toSimplified(raw.replace(/[^\p{Script=Han}]/gu, "")) : null;
  return { raw, zh, py: squash(raw).replace(/\d/g, ""), tr: fold(raw) };
}

export function matchLine(ix: LineIndex, q: Query): boolean {
  if (q.zh) return ix.zh.includes(q.zh);
  return (q.py.length > 0 && ix.py.includes(q.py)) || (q.tr.length > 0 && ix.tr.includes(q.tr));
}

/**
 * Ranges of `needle` (already folded / Simplified) inside `text`, matched char by char after folding,
 * so offsets point into the original text (used to highlight the visible rows).
 */
export function findFolded(text: string, needle: string, simplify = false): Array<[number, number]> {
  if (!needle) return [];
  const chars = Array.from(text);
  const folded: string[] = [];
  const starts: number[] = [];
  let off = 0;
  for (const c of chars) {
    const f = simplify ? toSimplified(c) : fold(c);
    for (const x of Array.from(f.length ? f : c)) {
      folded.push(x);
      starts.push(off);
    }
    off += c.length;
  }
  const hay = folded.join("");
  const out: Array<[number, number]> = [];
  const n = Array.from(needle);
  for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + needle.length)) {
    const a = Array.from(hay.slice(0, i)).length;
    const b = a + n.length;
    out.push([starts[a], b < starts.length ? starts[b] : text.length]);
  }
  return out;
}
