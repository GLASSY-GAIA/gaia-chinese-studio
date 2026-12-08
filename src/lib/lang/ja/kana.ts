/**
 * Kana helpers for the Japanese edition: script tests, hiragana ⇄ katakana and modified Hepburn
 * romaji (for the optional Romaji line and the dictionary search box).
 */

export const KANJI_RE = /[\p{Script=Han}々〆ヶ]/u;
export const KANA_RE = /[\p{Script=Hiragana}\p{Script=Katakana}ー]/u;
/** A Japanese word character: kanji, kana, the long-vowel mark or the iteration marks. */
export const JA_WORD_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〆ヶ]/u;

export const hasKanji = (s: string) => KANJI_RE.test(s);
export const isKanaOnly = (s: string) => /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(s);

/** Katakana → hiragana (ー is kept). */
export function toHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
/** Hiragana → katakana. */
export function toKatakana(s: string): string {
  return s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

const DIGRAPH: Record<string, string> = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo", しゃ: "sha", しゅ: "shu", しょ: "sho", ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo", ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo", みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo", ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo", じゃ: "ja", じゅ: "ju", じょ: "jo",
  ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo", びゃ: "bya", びゅ: "byu", びょ: "byo", ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
  しぇ: "she", ちぇ: "che", じぇ: "je", てぃ: "ti", でぃ: "di", とぅ: "tu", どぅ: "du", ふぁ: "fa", ふぃ: "fi", ふぇ: "fe",
  ふぉ: "fo", うぃ: "wi", うぇ: "we", うぉ: "wo", ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", つぁ: "tsa", いぇ: "ye",
};
const MONO: Record<string, string> = {
  あ: "a", い: "i", う: "u", え: "e", お: "o", か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko", さ: "sa", し: "shi", す: "su",
  せ: "se", そ: "so", た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to", な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho", ま: "ma", み: "mi", む: "mu", め: "me", も: "mo", や: "ya", ゆ: "yu",
  よ: "yo", ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro", わ: "wa", ゐ: "wi", ゑ: "we", を: "o", ん: "n", が: "ga",
  ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go", ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo", だ: "da", ぢ: "ji", づ: "zu",
  で: "de", ど: "do", ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo", ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o", ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa", ゔ: "vu", ゕ: "ka", ゖ: "ke",
};

/**
 * Modified Hepburn romaji of a kana string: しんぶん → shinbun, がっこう → gakkou, きって → kitte,
 * コーヒー → kōhī (ー lengthens the vowel with a macron). Non-kana characters pass through.
 */
export function toRomaji(kana: string): string {
  const s = toHiragana(kana);
  let out = "";
  let geminate = false;
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    let r: string | undefined;
    if (DIGRAPH[two]) {
      r = DIGRAPH[two];
      i++;
    } else if (s[i] === "っ") {
      geminate = true;
      continue;
    } else if (s[i] === "ー") {
      const v = out.slice(-1);
      const macron: Record<string, string> = { a: "ā", i: "ī", u: "ū", e: "ē", o: "ō" };
      if (macron[v]) out = out.slice(0, -1) + macron[v];
      continue;
    } else r = MONO[s[i]];
    if (r === undefined) {
      out += s[i];
      geminate = false;
      continue;
    }
    if (geminate) out += r.startsWith("ch") ? "t" : r[0];
    geminate = false;
    // ん before a vowel or y: n' (kan'i), so it isn't read as な行.
    if (out.endsWith("n") && s[i - 1] === "ん" && /^[aiueoy]/.test(r)) out += "'";
    out += r;
  }
  return out;
}
