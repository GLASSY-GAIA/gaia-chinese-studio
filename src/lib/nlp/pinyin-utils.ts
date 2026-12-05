/**
 * Pure pinyin helpers (no external deps): tone stripping, tone extraction,
 * numbered <-> marked conversion, reading normalization for search keys.
 */

const TONE_MARKS: Record<string, [string, number]> = {
  ā: ["a", 1], á: ["a", 2], ǎ: ["a", 3], à: ["a", 4],
  ē: ["e", 1], é: ["e", 2], ě: ["e", 3], è: ["e", 4],
  ī: ["i", 1], í: ["i", 2], ǐ: ["i", 3], ì: ["i", 4],
  ō: ["o", 1], ó: ["o", 2], ǒ: ["o", 3], ò: ["o", 4],
  ū: ["u", 1], ú: ["u", 2], ǔ: ["u", 3], ù: ["u", 4],
  ǖ: ["ü", 1], ǘ: ["ü", 2], ǚ: ["ü", 3], ǜ: ["ü", 4],
  ń: ["n", 2], ň: ["n", 3], ǹ: ["n", 4], ḿ: ["m", 2],
};

/** Remove tone marks (and combining marks) from a pinyin string. "nǐ hǎo" -> "ni hao". */
export function stripTones(input: string): string {
  let out = "";
  for (const ch of input.normalize("NFC")) {
    const m = TONE_MARKS[ch];
    out += m ? m[0] : ch;
  }
  // Remove any remaining combining diacritics (e.g. "v̀"), keep ü.
  return out
    .normalize("NFD")
    .replace(/[\u0300-\u0302\u0304\u030c]/g, "")
    .normalize("NFC")
    .replace(/[1-5]/g, "");
}

/** Tone number (1-5) of a single marked syllable; 5 = neutral. Also accepts numbered syllables. */
export function toneOf(syllable: string): 1 | 2 | 3 | 4 | 5 {
  const num = syllable.match(/([1-5])$/);
  if (num) return Number(num[1]) as 1 | 2 | 3 | 4 | 5;
  for (const ch of syllable.normalize("NFC")) {
    const m = TONE_MARKS[ch];
    if (m) return m[1] as 1 | 2 | 3 | 4;
  }
  const nfd = syllable.normalize("NFD");
  if (nfd.includes("\u0304")) return 1;
  if (nfd.includes("\u0301")) return 2;
  if (nfd.includes("\u030c")) return 3;
  if (nfd.includes("\u0300")) return 4;
  return 5;
}

/**
 * Search key for a reading: lower-case, toneless, no spaces/punctuation, ü -> v.
 * "Nǐ hǎo" -> "nihao", "lv̀" -> "lv", "lü4" -> "lv".
 */
export function readingKey(reading: string): string {
  return stripTones(reading.toLowerCase())
    .replace(/ü|u:/g, "v")
    .replace(/[^a-z]/g, "");
}

const MARK_TABLE: Record<string, string[]> = {
  a: ["ā", "á", "ǎ", "à", "a"],
  e: ["ē", "é", "ě", "è", "e"],
  i: ["ī", "í", "ǐ", "ì", "i"],
  o: ["ō", "ó", "ǒ", "ò", "o"],
  u: ["ū", "ú", "ǔ", "ù", "u"],
  ü: ["ǖ", "ǘ", "ǚ", "ǜ", "ü"],
};

/** Convert a numbered syllable ("hao3", "lv4") to a tone-marked one ("hǎo", "lǜ"). */
export function numberedToMarked(syllable: string): string {
  const m = syllable.match(/^([a-zü:]+)([1-5])$/i);
  if (!m) return syllable;
  let base = m[1].replace(/u:|v/gi, "ü");
  const tone = Number(m[2]);
  if (tone === 5) return base;
  const lower = base.toLowerCase();
  let idx = -1;
  if (lower.includes("a")) idx = lower.indexOf("a");
  else if (lower.includes("e")) idx = lower.indexOf("e");
  else if (lower.includes("ou")) idx = lower.indexOf("o");
  else {
    for (let i = lower.length - 1; i >= 0; i--) {
      if ("iouü".includes(lower[i])) {
        idx = i;
        break;
      }
    }
  }
  if (idx < 0) return base;
  const v = lower[idx];
  const marked = MARK_TABLE[v]?.[tone - 1];
  if (!marked) return base;
  base = base.slice(0, idx) + marked + base.slice(idx + 1);
  return base;
}

/**
 * Split a dictionary reading into its alternative readings.
 * "ā, yā" -> ["ā", "yā"]; "nǐ hǎo" -> ["nǐ hǎo"].
 */
export function splitAlternativeReadings(reading: string): string[] {
  return reading
    .split(/[,，;/]/)
    .map((r) => r.trim())
    .filter(Boolean);
}

/** Split a reading into syllables. Handles spaced ("nǐ hǎo") and joined ("lǎotàiyé") forms. */
export function splitSyllables(reading: string, expectedCount?: number): string[] {
  // "·de" (CEDICT neutral-tone dot) and apostrophes are display artifacts.
  reading = reading.replace(/[·•']/g, (m) => (m === "'" ? " " : ""));
  const spaced = reading.trim().split(/\s+/).filter(Boolean);
  if (expectedCount === undefined || spaced.length === expectedCount) return spaced;
  // Joined reading: segment greedily using a pinyin syllable regex.
  const joined = reading.replace(/\s+/g, "");
  const re =
    /(?:[bpmfdtnlgkhjqxrzcsyw]|zh|ch|sh)?(?:[āáǎàaēéěèeīíǐìiōóǒòoūúǔùuǖǘǚǜü]+)(?:ng|n(?![āáǎàaēéěèeīíǐìiōóǒòoūúǔùuǖǘǚǜü])|r(?![āáǎàaēéěèeīíǐìiōóǒòoūúǔùuǖǘǚǜü]))?/gi;
  const parts = joined.match(re);
  if (parts && parts.length === expectedCount) return parts;
  return spaced;
}

/** Equality on toneless + tone numbers (robust to dictionary formatting quirks). */
export function sameReading(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((syl) => `${readingKey(syl)}${toneOf(syl)}`)
      .join(" ");
  return norm(a) === norm(b);
}
