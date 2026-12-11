import { TARGET_RE } from "@/lib/lang/script";
import type { SubtitleCue } from "./subtitles";

/*
 * Deep subtitle cleaning, run on every track (YouTube, Bilibili, uploaded SRT/VTT/ASS) before
 * segmentation:
 *   1. formatting tags out (<font>, <i>, {\an8}, …)
 *   2. sound effects and CC tags out: [音乐] [笑声] [掌声] （笑） 【音效】 (Music) [SFX] ♪ ♫
 *   3. pinyin out: pinyin-only lines (tone marks or tone numbers), a romanized line paired with a
 *      Chinese line, and inline readings such as 妖怪(yāoguài) / 妖怪（yao1 guai4）
 *      and inline readings in kana or hanja: 木之本（きのもと）桜（さくら） → 木之本桜, 학교(學校) → 학교
 *   4. orphan halves of a reading split across lines or cues: ") さくらさーん", "木之本（きの"
 *   5. leading speaker labels out: 【小猪妖】 [旁白]： （熊教头）
 *   6. cues left with no text dropped
 */

const SFX_WORDS =
  /^(音乐|音樂|背景音乐|背景音樂|音效|掌声|掌聲|鼓掌|笑声|笑聲|笑|大笑|欢呼|歡呼|欢呼声|叹气|歎氣|嘆氣|咳嗽|哭声|哭聲|哭|喘气|喘氣|尖叫|枪声|槍聲|爆炸声|爆炸聲|敲门声|敲門聲|铃声|鈴聲|风声|風聲|雨声|雨聲|音樂聲|音乐声|脚步声|腳步聲|开门声|開門聲|关门声|關門聲|电话铃声|電話鈴聲|鸟叫声|鳥叫聲|狗叫声|狗叫聲|雷声|雷聲|水声|水聲|片头曲|片頭曲|片尾曲|主题曲|主題曲|插曲|music|applause|laughter|laughs|laughing|cheering|cheers|sighs?|coughs?|noise|inaudible|silence|crying|screams?|gasps?|sfx|sound|effects?|footsteps|instrumental|musique|rires|applaudissements|音楽|拍手|笑い声|笑い|ため息|溜息|溜め息|泣き声|泣く|歓声|悲鳴|足音|物音|咳|咳払い|息|吐息|鳴き声|ざわめき|どよめき|チャイム|着信音|爆発音|銃声|雷鳴|風の音|雨の音|鐘の音|ドアの音|ノック|効果音|BGM|一同|叹息|歎息|음악|박수|웃음|웃음소리|한숨|기침|비명|발소리|노크|효과음|울음|환호|âm nhạc|nhạc|tiếng cười|vỗ tay)$/i;

/** Japanese / Chinese SDH descriptions that name a sound: （ドアが開く音） （電話の着信音） （敲门声）. */
const SFX_SOUND_TAIL = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー・]{1,14}(音|声|聲)$/u;
/** The last word of an English SDH caption: (dramatic music) (phone rings) [door creaks]. */
const SFX_TAIL = /^(music|playing|rings?|ringing|buzz(es|ing)?|beeps?|beeping|creaks?|creaking|knocks?|knocking|thuds?|bangs?|chimes?|whirs?|whooshes?|growls?|barks?|barking|sighs?|laughs?|chuckles?|giggles?|groans?|grunts?|sniffles?|sobs?|sobbing|screams?|shouts?|yells?|whispers?|gasps?|panting|breathing|clears throat|applause|cheering|laughter|crying)$/i;

/** Formatting tags and SSA override blocks out; entities left to the parsers. */
export function stripFormatting(s: string): string {
  return s
    .replace(/\{\\[^}]*\}/g, "")
    .replace(/<\/?(font|i|b|u|s|c|v|ruby|rt|span|em|strong)\b[^>]*>/gi, "")
    .replace(/<[a-z][^>]*>|<\/[a-z]+>/gi, "")
    .replace(/\\[Nn]/g, "\n")
    .replace(/\\h/g, " ");
}

/** Bracketed sound effects ([音乐], 【掌声】, （笑声）, (Music), [SFX]) and music notes cut out. */
export function stripSoundEffects(s: string): string {
  return s
    .replace(/[[【［(（]\s*([^\]】］)）]{1,24}?)\s*[\]】］)）]/g, (m, inner: string) => {
      const words = inner
        .replace(/[♪♫♬~～…]/g, "")
        .split(/[\s,，、/]+/)
        .filter(Boolean);
      if (words.length && words.every((w) => SFX_WORDS.test(w))) return "";
      if (/^[\s♪♫♬~～]*$/.test(inner)) return "";
      if (words.length === 1 && SFX_SOUND_TAIL.test(words[0])) return "";
      // English SDH: "(dramatic music)", "[phone rings]" — a short Latin caption ending in a sound word.
      if (words.length <= 4 && words.every((w) => /^[a-z'’-]+$/i.test(w)) && (SFX_TAIL.test(words[words.length - 1]) || SFX_WORDS.test(words[words.length - 1]))) return "";
      // [door creaks] style: a lower-case Latin description in square brackets is never spoken text.
      if (/^[[［]/.test(m) && words.length <= 5 && words.every((w) => /^[a-z'’-]+$/.test(w))) return "";
      return m;
    })
    .replace(/[♪♫♬]+/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

// ---------------------------------------------------------------- pinyin

const TONED = "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ";
const TONE_BASE: Record<string, string> = {};
for (const [base, marks] of [["a", "āáǎà"], ["e", "ēéěè"], ["i", "īíǐì"], ["o", "ōóǒò"], ["u", "ūúǔù"], ["v", "ǖǘǚǜü"], ["n", "ńňǹ"], ["m", "ḿ"]] as const)
  for (const ch of marks) TONE_BASE[ch] = base;

const SYLLABLE =
  "(?:(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|er|a|o|e|i|u|v)|ng|m|n)r?[1-5]?";
const PINYIN_WORD = new RegExp(`^(?:${SYLLABLE})(?:'?(?:${SYLLABLE}))*$`);

function baseOf(word: string): string {
  return [...word.toLowerCase()].map((c) => TONE_BASE[c] ?? c).join("").replace(/u:/g, "v");
}

/** One word written in pinyin (tone marks, tone numbers or none). */
export function isPinyinWord(word: string): boolean {
  const w = word.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, "");
  if (!w || /[^a-zA-Z0-9'’:üÜ\u00c0-\u024f\u1e3f]/.test(w)) return false;
  return PINYIN_WORD.test(baseOf(w).replace(/’/g, "'"));
}

const hasToneMark = (s: string) => new RegExp(`[${TONED}ǖǘǚǜ]`, "i").test(s);
const hasToneNumber = (s: string) => /[a-zü:][1-5](?=$|[\s',.!?;:，。！？])/i.test(s);
const HAN = TARGET_RE;

function words(line: string): string[] {
  return line
    .replace(/[,.!?;:"“”'‘’()（），。！？；：、…—\-–]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const SYL_STICKY = new RegExp(SYLLABLE, "y");
/** Syllables in a pinyin line (greedy split; xi'an counts 2). */
function syllableCount(line: string): number {
  let n = 0;
  for (const w of words(line)) {
    for (const part of baseOf(w).split(/['’]/)) {
      let i = 0;
      while (i < part.length) {
        SYL_STICKY.lastIndex = i;
        const m = SYL_STICKY.exec(part);
        if (!m || !m[0]) return -1;
        i += m[0].length;
        n++;
      }
    }
  }
  return n;
}

const hanCount = (s: string) => (s.match(/\p{Script=Han}/gu) ?? []).length;

/**
 * True for a romanized line: every word is pinyin, and either it carries tone marks / numbers, or
 * it sits beside Chinese text with as many syllables as that text has characters (so "Hey man" under
 * 你好 stays an English line, while "ni hao" under 你好 is a reading).
 */
export function isPinyinLine(line: string, pairedHan = 0): boolean {
  const t = line.trim();
  if (!t || HAN.test(t)) return false;
  const ws = words(t);
  if (!ws.length || !ws.every(isPinyinWord)) return false;
  if (hasToneMark(t) || hasToneNumber(t)) return true;
  if (!pairedHan) return false;
  const n = syllableCount(t);
  return n > 0 && Math.abs(n - pairedHan) <= Math.max(1, Math.round(pairedHan * 0.15));
}

/** Lines of one cue with the pinyin lines removed (used by the parsers before lines are joined). */
export function dropPinyinLines(lines: string[]): string[] {
  const han = hanCount(lines.filter((l) => HAN.test(l)).join(""));
  return lines.filter((l) => !isPinyinLine(l, han));
}

/** 妖怪(yāoguài) / 妖怪（yao1 guai4） → 妖怪. Non-pinyin brackets are left alone. */
export function stripInlinePinyin(s: string): string {
  return s.replace(/([\p{Script=Han}])\s*[(（]\s*([^()（）]{1,60}?)\s*[)）]/gu, (m, han: string, inner: string) =>
    words(inner).length && words(inner).every(isPinyinWord) && (hasToneMark(inner) || hasToneNumber(inner) || syllableCount(inner) >= 2) ? han : m,
  );
}

/** A pinyin run a parser glued onto Chinese text ("妖怪来了yāo guài lái le") removed. */
function stripGluedPinyin(s: string): string {
  if (!HAN.test(s)) return s;
  const tail = s.match(/^(.*[\p{Script=Han}。！？，、；：”」』）)!?.,])\s*([A-Za-z\u00c0-\u024f][A-Za-z0-9\u00c0-\u024f'’:\s,.!?]*)$/u);
  if (tail && isPinyinLine(tail[2], hanCount(tail[1]))) return tail[1];
  const head = s.match(/^([A-Za-z\u00c0-\u024f][A-Za-z0-9\u00c0-\u024f'’:\s,.!?]*?)\s*([\p{Script=Han}“「『（(].*)$/u);
  if (head && isPinyinLine(head[1], hanCount(head[2]))) return head[2];
  return s;
}

// ---------------------------------------------------------------- kana / hanja readings

const KANA_READING = "[\\p{Script=Hiragana}\\p{Script=Katakana}ー・ 　]{1,24}";
/** 木之本（きのもと）桜（さくら） → 木之本桜: a kana reading in brackets right after kanji. */
export function stripInlineReadings(s: string): string {
  return s
    .replace(new RegExp(`([\\p{Script=Han}々〆ヶ])\\s*[(（]\\s*${KANA_READING}?\\s*[)）]`, "gu"), (m, han: string) => (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(m.slice(han.length)) ? han : m))
    .replace(/([\p{Script=Hangul}])\s*[(（]\s*[\p{Script=Han}]{1,12}\s*[)）]/gu, "$1");
}

/**
 * Halves of a reading that a line break or a cue boundary cut off: a line that opens with the tail
 * of a reading ("きのもと) さくら…", or a bare ")") and a line that ends with its head ("木之本（きの").
 */
export function stripOrphanParens(s: string): string {
  return s
    .split("\n")
    .map((line) => {
      let l = line;
      const lead = l.match(/^\s*([\p{Script=Hiragana}\p{Script=Katakana}ー・\s]{0,24})[)）]\s*/u);
      if (lead && !/[(（]/.test(lead[0])) l = l.slice(lead[0].length);
      const tail = l.match(/[(（]\s*[\p{Script=Hiragana}\p{Script=Katakana}ー・\s]{0,24}$/u);
      if (tail && /[\p{Script=Han}々]$/u.test(l.slice(0, tail.index).trimEnd())) l = l.slice(0, tail.index);
      return l.trim();
    })
    .filter(Boolean)
    .join("\n");
}

/**
 * A bracket a caption track split across two cues that the reading pass above leaves (the text
 * before it is kana, not kanji): "さくらさーん（" / "） 待って" → the spoken text only. Balanced
 * brackets are left alone.
 */
export function stripOrphanBrackets(line: string): string {
  let t = line;
  const opens = (x: string) => (x.match(/[(（【［[]/g) ?? []).length;
  const closes = (x: string) => (x.match(/[)）】］\]]/g) ?? []).length;
  if (closes(t) > opens(t)) t = t.replace(/^\s*[)）】］\]]+\s*/u, "");
  if (opens(t) > closes(t)) t = t.replace(/\s*[(（【［[]+\s*$/u, "");
  return t.trim();
}

// ---------------------------------------------------------------- speaker labels

/** 【小猪妖】你好 / [旁白]：从前 / （熊教头）站好 / [Narrator]: Once → the spoken text only. */
export function stripSpeakerLabel(s: string): string {
  return s
    .split("\n")
    .map((line) => {
      const m = line.match(/^\s*[【[［(（]\s*([^\]】］)）\n]{1,12}?)\s*[\]】］)）]\s*[:：]?\s*(.*)$/u);
      if (!m) return line;
      // A label sits before the line; a bracket that is the whole line is kept unless it reads like a name.
      if (m[2].trim()) return m[2];
      return /^[\p{Script=Han}A-Za-z·\s]{1,12}$/u.test(m[1]) && /[:：]/.test(line) ? "" : line;
    })
    .join("\n");
}

// ---------------------------------------------------------------- pipeline

/** One cue's text, deep-cleaned. Empty string when nothing spoken is left. */
export function cleanSubtitleText(text: string): string {
  let t = stripSpeakerLabel(stripFormatting(text));
  t = stripSoundEffects(t);
  const lines = t
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  t = dropPinyinLines(lines).join("\n");
  t = stripInlinePinyin(t);
  t = stripInlineReadings(t);
  t = stripOrphanParens(t);
  t = stripSpeakerLabel(t);
  t = t
    .split("\n")
    .map((l) => stripGluedPinyin(l.trim()))
    .filter(Boolean)
    .join("\n");
  t = stripSoundEffects(t); // a label can hide a tag behind it: 【旁白】（笑）
  t = t
    .split("\n")
    .map(stripOrphanBrackets)
    .filter(Boolean)
    .join("\n");
  return /[\p{L}\p{N}]/u.test(t) ? t.trim() : "";
}

/** Every cue deep-cleaned; cues left empty are dropped. Timing is untouched. */
export function cleanSubtitleCues<C extends SubtitleCue>(cues: C[]): C[] {
  return cues.flatMap((c) => {
    const text = cleanSubtitleText(c.text);
    return text ? [{ ...c, text }] : [];
  });
}
