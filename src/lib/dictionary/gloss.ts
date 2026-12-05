import type { DictionaryInfo, TermRecord } from "./types";

/**
 * Deterministic helpers that turn raw dictionary glossaries into the short
 * strings shown in the word layer (e.g. "yên tĩnh") and the Hán-Việt layer.
 */

/** Normalize look-alike letters used by some Vietnamese dictionaries (Icelandic Ð vs Vietnamese Đ). */
export function normalizeVi(s: string): string {
  return s.replace(/Ð/g, "Đ").replace(/ð/g, "đ").normalize("NFC");
}

const HANVIET_PREFIX = /^✚\s*Hán Việt:\s*(\p{Lu}+(?:[ ,]+\p{Lu}+)*)(?!\p{Ll})/u;

/** Remove numbering, bullet marks and Hán-Việt headers from a glossary line. */
function cleanLine(line: string): string {
  return normalizeVi(line)
    .replace(HANVIET_PREFIX, "")
    .replace(/^✚\s*/, "")
    .replace(/^\s*(\d+[.)]|[-•*])\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** All meaningful sense lines of an entry, cleaned. */
export function senseLines(entry: Pick<TermRecord, "glossary">): string[] {
  const out: string[] = [];
  for (const g of entry.glossary) {
    for (const line of g.split(/\n/)) {
      const c = cleanLine(line);
      if (c && !/^Hán Việt:?$/i.test(c)) out.push(c);
    }
  }
  return out;
}

/** A compact gloss (≤ maxLen chars) for the word layer. */
export function shortGloss(
  entry: Pick<TermRecord, "glossary">,
  dict?: Pick<DictionaryInfo, "role">,
  maxLen = 28,
): string {
  const lines = senseLines(entry);
  if (lines.length === 0) return "";
  let first = lines[0];
  // Phrase tables (VietPhrase) list "literal Hán-Việt,natural meaning,…": prefer the natural meaning.
  if (dict?.role === "phrase") {
    const parts = first.split(/[,/]/).map((p) => p.trim()).filter(Boolean);
    first = parts.length > 1 ? parts[1] : parts[0] ?? first;
  }
  let gloss = first.split(/[;；]/)[0].trim();
  // Drop parenthetical notes like "(Tw)" when long.
  if (gloss.length > maxLen) gloss = gloss.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  if (gloss.length > maxLen) gloss = `${gloss.slice(0, maxLen - 1).trimEnd()}…`;
  return gloss;
}

/**
 * Extract the Hán-Việt reading of a single character from a character dictionary
 * entry ("NHẤT\n\t1. Một…" -> "nhất"; "ĐINH, CHÊNH" -> "đinh") or from a
 * Lạc Việt "✚ Hán Việt: LINH …" header.
 */
export function hanVietReading(entry: Pick<TermRecord, "glossary">): string | null {
  for (const g of entry.glossary) {
    const text = normalizeVi(g).trim();
    const lv = text.match(HANVIET_PREFIX);
    if (lv) return lv[1].split(",")[0].trim().toLowerCase();
    const firstLine = text.split("\n")[0].trim();
    if (firstLine && firstLine === firstLine.toUpperCase() && /\p{L}/u.test(firstLine) && firstLine.length <= 40) {
      return firstLine.split(/[,;]/)[0].trim().toLowerCase();
    }
  }
  return null;
}
