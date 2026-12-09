import { TARGET_RE } from "@/lib/lang/script";
import { normalizeChineseText } from "../chinese/normalizeChineseText";
import { simplifyCues } from "../chinese/t2sConverter";
import { cleanSubtitleCues } from "./cleanSubtitles";
import type { SubtitleCue } from "./subtitles";
import { mergeFragments, tidyCues } from "./youtube";

/*
 * Subtitle cleaning shared by every Chinese track (YouTube, Bilibili, uploaded files):
 *   1. formatting removed: <font>, <i>, <b>, <u>, {\an8}, {\pos(…)} and other tags
 *   2. non-speech cues dropped: [音乐], [掌声], （笑声）, ♪…♪, (Music) — inline ones are cut out
 *   3. stacked bilingual cues split: "大王说了 / Our king has commanded" → Chinese line + a
 *      secondary line kept as a candidate translation
 *   4. Traditional → Simplified (forced for a Traditional track, otherwise only when the text looks Traditional)
 *   5. line breaks kept exactly as in the source (one cue = one line; merging is opt-in only)
 */

export { stripFormatting, stripSoundEffects } from "./cleanSubtitles";

const HAN = TARGET_RE;
const KANA_HANGUL = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const isChineseLine = (l: string) => HAN.test(l) && !KANA_HANGUL.test(l);

/**
 * A cue holding Chinese and another language: { zh, other }. Works on separate lines and on lines
 * a parser already joined ("大王说了Our king has commanded": a run of ≥ 3 Latin words before the
 * first or after the last Chinese character). Repeated identical Chinese lines collapse to one.
 */
export function splitStacked(text: string): { zh: string; other: string | null } {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length > 1) {
    const zh = [...new Set(lines.filter(isChineseLine))];
    const other = lines.filter((l) => !isChineseLine(l));
    if (zh.length && other.length) return { zh: zh.join(""), other: other.join(" ") };
    if (zh.length) return { zh: zh.join(""), other: null };
  }
  const one = lines.join(" ");
  if (!HAN.test(one)) return { zh: one, other: null };
  // Joined already: Latin/Hangul/Kana tail after the last Han character (or head before the first).
  const tail = one.match(/^(.*[\p{Script=Han}。！？，、；：”」』）)])\s*((?:[^\p{Script=Han}\s]+\s+){2,}[^\p{Script=Han}\s]+)$/u);
  if (tail && /[A-Za-zÀ-ỹ\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(tail[2])) return { zh: dedupe(tail[1].trim()), other: tail[2].trim() };
  const head = one.match(/^((?:[^\p{Script=Han}\s]+\s+){2,}[^\p{Script=Han}\s]*?)\s*([\p{Script=Han}“「『（(].*)$/u);
  if (head && /[A-Za-zÀ-ỹ]/.test(head[1]) && !/[，。！？]/.test(head[1])) return { zh: dedupe(head[2].trim()), other: head[1].trim() };
  return { zh: dedupe(one), other: null };
}

/** "大王说了大王说了" (a line YouTube stacked twice) → "大王说了". */
function dedupe(s: string): string {
  const n = s.length;
  if (n % 2 === 0 && n >= 4 && s.slice(0, n / 2) === s.slice(n / 2)) return s.slice(0, n / 2);
  return s;
}

/** Deep clean (formatting, sound effects, pinyin, speaker labels); cues left empty are dropped. */
export function cleanCues(cues: SubtitleCue[]): SubtitleCue[] {
  return cleanSubtitleCues(cues);
}

export interface PreparedCues {
  cues: SubtitleCue[];
  /** True when Traditional characters were converted to Simplified. */
  converted: boolean;
  /** The other language of stacked bilingual cues (original timing), when most cues had one. */
  secondary: SubtitleCue[] | null;
}

/** The full Chinese-track pipeline: clean → split stacked lines → Simplified. Cue boundaries match the source. */
export function prepareChineseCues(cues: SubtitleCue[], opts: { traditional?: boolean; merge?: boolean } = {}): PreparedCues {
  const secondary: SubtitleCue[] = [];
  const zh: SubtitleCue[] = [];
  // Kangxi radicals, compatibility ideographs and zero-width characters → standard text first.
  const normal = cues.map((c) => ({ ...c, text: normalizeChineseText(c.text, { simplify: false }) }));
  for (const c of cleanCues(normal)) {
    const { zh: z, other } = splitStacked(c.text);
    if (other) secondary.push({ ...c, text: other });
    if (z && HAN.test(z)) zh.push({ ...c, text: z });
  }
  // Never lose a whole track to over-eager cleaning: no line left → keep every Han line, formatting stripped.
  if (!zh.length)
    for (const c of normal) {
      const text = c.text.replace(/<[^>]+>|\{\\[^}]*\}/g, "").trim();
      if (HAN.test(text)) zh.push({ ...c, text });
    }
  const { cues: simple, converted } = simplifyCues(zh, opts.traditional);
  return {
    cues: opts.merge ? mergeFragments(simple) : tidyCues(simple),
    converted,
    secondary: secondary.length >= Math.max(2, zh.length * 0.3) ? secondary : null,
  };
}

/** Rough language of a secondary (stacked) line set, to use it only when it is the workspace language. */
export function guessLang(cues: SubtitleCue[]): "en" | "vi" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "da" | "tl" | null {
  const t = cues.map((c) => c.text).join(" ");
  if (/\p{Script=Thai}/u.test(t)) return "th";
  if (/\p{Script=Cyrillic}/u.test(t)) return "ru";
  if (/\p{Script=Arabic}/u.test(t)) return "ar";
  if (/\p{Script=Devanagari}/u.test(t)) return "hi";
  if (/\p{Script=Hangul}/u.test(t)) return "ko";
  if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(t)) return "ja";
  // Only letters Vietnamese alone uses (â / ê / ô also appear in Portuguese and French).
  if (/[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t)) return "vi";
  const words = t.toLowerCase().split(/[^a-zàâçéèêëîïôûùüÿœæøåäößáíóúñãõ']+/).filter(Boolean);
  if (!words.length) return null;
  const fr = words.filter((w) => /^(le|la|les|des|est|une|et|je|tu|nous|vous|pas|que|qui|ce|c'est|du|au|avec|pour|dans)$/.test(w)).length;
  const en = words.filter((w) => /^(the|and|is|are|you|i|we|to|of|it|that|this|with|for|in|not|what|my|your)$/.test(w)).length;
  // Indonesian / Malay share most function words; a few everyday words tell them apart.
  const malay = words.filter((w) => /^(yang|dan|ini|itu|tidak|saya|aku|kamu|dengan|untuk|ada|akan|sudah|dia|kita|kami|mereka|apa|juga)$/.test(w)).length;
  if (malay > en && malay > fr) {
    const ms = words.filter((w) => /^(kerana|boleh|nak|ialah|tak|awak|sahaja|betul|cakap|kenapa|macam|pun)$/.test(w)).length;
    const id = words.filter((w) => /^(karena|bisa|nggak|gak|enggak|banget|saja|kok|dong|sih|gimana|bilang)$/.test(w)).length;
    return ms > id ? "ms" : "id";
  }
  const de = words.filter((w) => /^(der|die|das|und|ist|ich|du|nicht|ein|eine|mit|zu|auf|wir|sie|was|wie|ja|nein|auch)$/.test(w)).length;
  const it = words.filter((w) => /^(il|lo|gli|che|non|sono|è|una|uno|per|con|del|della|io|tu|noi|voi|ma|anche|perché|come)$/.test(w)).length;
  const es = words.filter((w) => /^(el|los|las|y|es|está|yo|tú|nosotros|pero|porque|qué|cómo|muy|también|una|del|con|por|para|sí)$/.test(w)).length;
  const pt = words.filter((w) => /^(o|os|as|e|é|está|eu|você|nós|mas|porque|que|como|muito|também|uma|do|da|com|para|não|sim|não)$/.test(w)).length;
  const da = words.filter((w) => /^(og|ikke|det|er|jeg|du|en|et|at|på|med|har|vi|hvad|hvor|men|også|nej|meget|kan)$/.test(w)).length;
  const tl = words.filter((w) => /^(ang|ng|mga|sa|na|ay|hindi|ako|ikaw|siya|ko|mo|ka|po|naman|lang|kasi|ito|iyan|talaga)$/.test(w)).length;
  const best = Math.max(fr, en, de, it, es, pt, da, tl);
  if (!best) return null;
  return best === tl ? "tl" : best === da ? "da" : best === de ? "de" : best === it ? "it" : best === fr ? "fr" : best === es ? "es" : best === pt ? "pt" : "en";
}

/** A guessed subtitle language fits the workspace (Indonesian and Malay stand in for each other). */
export function sameLang(guess: string | null, ws: string): boolean {
  if (!guess) return false;
  if (guess === ws) return true;
  return (guess === "id" || guess === "ms") && (ws === "id" || ws === "ms");
}
