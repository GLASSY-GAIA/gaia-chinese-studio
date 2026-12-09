import { TARGET_RE } from "@/lib/lang/script";
import type { SubtitleCue } from "./subtitles";

/*
 * Deep subtitle cleaning, run on every track (YouTube, Bilibili, uploaded SRT/VTT/ASS) before
 * segmentation:
 *   1. formatting tags out (<font>, <i>, {\an8}, …)
 *   2. sound effects and CC tags out: [音乐] [笑声] [掌声] （笑） 【音效】 (Music) [SFX] ♪ ♫
 *   3. pinyin out: pinyin-only lines (tone marks or tone numbers), a romanized line paired with a
 *      Chinese line, and inline readings such as 妖怪(yāoguài) / 妖怪（yao1 guai4）
 *   4. leading speaker labels out: 【小猪妖】 [旁白]： （熊教头）
 *   5. cues left with no text dropped
 */

const SFX_WORDS =
  /^(音乐|音樂|背景音乐|背景音樂|音效|掌声|掌聲|鼓掌|笑声|笑聲|笑|大笑|欢呼|歡呼|欢呼声|叹气|歎氣|嘆氣|咳嗽|哭声|哭聲|哭|喘气|喘氣|尖叫|枪声|槍聲|爆炸声|爆炸聲|敲门声|敲門聲|铃声|鈴聲|风声|風聲|雨声|雨聲|音樂聲|音乐声|脚步声|腳步聲|开门声|開門聲|关门声|關門聲|电话铃声|電話鈴聲|鸟叫声|鳥叫聲|狗叫声|狗叫聲|雷声|雷聲|水声|水聲|片头曲|片頭曲|片尾曲|主题曲|主題曲|插曲|music|applause|laughter|laughs|laughing|cheering|cheers|sighs?|coughs?|noise|inaudible|silence|crying|screams?|gasps?|sfx|sound|effects?|footsteps|instrumental|musique|rires|applaudissements|音楽|拍手|笑い声|음악|박수|웃음|âm nhạc|nhạc|tiếng cười|vỗ tay)$/i;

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
      return words.length && words.every((w) => SFX_WORDS.test(w)) ? "" : /^[\s♪♫♬~～]*$/.test(inner) ? "" : m;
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
  t = stripSpeakerLabel(t);
  t = t
    .split("\n")
    .map((l) => stripGluedPinyin(l.trim()))
    .filter(Boolean)
    .join("\n");
  t = stripSoundEffects(t); // a label can hide a tag behind it: 【旁白】（笑）
  return /[\p{L}\p{N}]/u.test(t) ? t.trim() : "";
}

const HAN_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

/**
 * Every cue deep-cleaned; cues left empty are dropped. Timing is untouched.
 * Guard: the pinyin / glued-romanisation passes must never eat real Chinese dialogue. When the deep
 * clean leaves a cue with no Han characters but a light clean (tags, sound effects, speaker label)
 * still has some, the light clean wins.
 */
export function cleanSubtitleCues<C extends SubtitleCue>(cues: C[]): C[] {
  return cues.flatMap((c) => {
    let text = cleanSubtitleText(c.text);
    if (!HAN_RE.test(text)) {
      const light = stripSoundEffects(stripSpeakerLabel(stripFormatting(c.text)))
        .split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean)
        .join("\n");
      if (HAN_RE.test(light)) text = light;
    }
    return text ? [{ ...c, text }] : [];
  });
}
