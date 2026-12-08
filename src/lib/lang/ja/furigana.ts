import { KANJI_RE, toHiragana } from "./kana";

/** One piece of a written word: kanji with the kana that read them, or kana written as they are. */
export interface RubyPart {
  text: string;
  /** Hiragana over the piece (kanji pieces only). */
  ruby?: string;
}

/**
 * Split a word into kanji runs (with their reading) and kana runs (no ruby), by matching the
 * word's kana against its reading: 食べる/たべる → 食(た) べる, お茶/おちゃ → お 茶(ちゃ),
 * 飲み物/のみもの → 飲(の) み 物(もの). When the kana can't be matched (大人/おとな is read as a
 * whole) the whole word gets the whole reading. Pure kana words come back as one bare piece.
 */
export function furiganaParts(written: string, reading: string): RubyPart[] {
  const chars = [...written];
  if (!chars.some((c) => KANJI_RE.test(c))) return [{ text: written }];
  const read = toHiragana(reading);
  if (!read) return [{ text: written }];
  // Runs of kanji / kana.
  const runs: Array<{ text: string; kanji: boolean }> = [];
  for (const c of chars) {
    const k = KANJI_RE.test(c);
    const last = runs[runs.length - 1];
    if (last && last.kanji === k) last.text += c;
    else runs.push({ text: c, kanji: k });
  }
  // Regex: kanji runs → (.+?), kana runs → literal hiragana.
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^${runs.map((r) => (r.kanji ? "(.+?)" : esc(toHiragana(r.text)))).join("")}$`, "u");
  const m = re.exec(read);
  if (!m) return [{ text: written, ruby: read }];
  let g = 1;
  return runs.map((r) => (r.kanji ? { text: r.text, ruby: m[g++] } : { text: r.text }));
}

/**
 * Ruby for a conjugated surface form from its dictionary form and reading: 食べました from
 * 食べる/たべる → 食(た) べました. The kanji stem the two share carries the base form's ruby.
 */
export function furiganaOfSurface(surface: string, base: string, baseReading: string): RubyPart[] {
  if (surface === base) return furiganaParts(surface, baseReading);
  const baseParts = furiganaParts(base, baseReading);
  // Longest common prefix that ends on a whole base piece boundary or inside the last kana piece.
  const out: RubyPart[] = [];
  let pos = 0;
  for (const p of baseParts) {
    if (surface.startsWith(p.text, pos)) {
      out.push(p);
      pos += p.text.length;
      continue;
    }
    break;
  }
  if (!out.some((p) => p.ruby)) return [{ text: surface }];
  // Kana pieces at the end that didn't match exactly are replaced by the rest of the surface.
  while (out.length && !out[out.length - 1].ruby && !surface.startsWith(out.map((p) => p.text).join(""), 0)) out.pop();
  const rest = surface.slice(pos);
  if (rest) {
    const last = out[out.length - 1];
    if (last && !last.ruby) last.text += rest;
    else out.push({ text: rest });
  }
  return out;
}
