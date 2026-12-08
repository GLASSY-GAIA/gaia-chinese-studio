import { EDITION, type EditionId } from "@/config/appEdition";

/**
 * UI copy is written once, for the Chinese edition. The Japanese and Korean apps reuse every
 * string through `editionize`, which swaps the words that name the target language, its reading
 * aid and its proficiency test ("Chinese" → "Japanese", "pinyin" → "furigana", "HSK" → "JLPT") in
 * each of the eighteen UI languages. The Chinese edition passes text through untouched.
 */

type Ws = "vi" | "en" | "ja" | "ko" | "fr" | "th" | "id" | "ms" | "de" | "it" | "ru" | "ar" | "es" | "pt" | "hi" | "zh" | "da" | "tl";
/** [Chinese-edition word, Japanese-edition word, Korean-edition word] */
type Rule = [string, string, string];

const COMMON: Rule[] = [
  ["Gaia Chinese Studio", "Gaia Japanese Studio", "Gaia Korean Studio"],
  ["GAIA CHINESE STUDIO", "GAIA JAPANESE STUDIO", "GAIA KOREAN STUDIO"],
  ["Gaia Chinese", "Gaia Japanese", "Gaia Korean"],
  ["CC-CEDICT", "JMdict", "KRDict"],
  ["HSK 3.0", "JLPT", "TOPIK"],
  ["HSK", "JLPT", "TOPIK"],
  // Sample text in placeholders and search hints.
  ["在这里粘贴中文文章", "ここに日本語の文章を貼り付け", "여기에 한국어 글을 붙여넣기"],
  ["你好, nihao", "食べる, taberu", "먹다, meokda"],
  ["你好，nihao", "食べる、taberu", "먹다, meokda"],
  ["你好、nihao", "食べる、taberu", "먹다、meokda"],
  ["你好", "食べる", "먹다"],
  ["nihao", "taberu", "meokda"],
];

const RULES: Record<Ws, Rule[]> = {
  en: [
    ["CHINESE", "JAPANESE", "KOREAN"],
    ["Mandarin Chinese", "Japanese", "Korean"],
    ["Chinese characters", "kanji", "Hangul syllables"],
    ["Chinese character", "kanji", "Hangul syllable"],
    ["Simplified Chinese", "Japanese", "Korean"],
    ["Chinese", "Japanese", "Korean"],
    ["Mandarin", "Japanese", "Korean"],
    ["Pinyin", "Furigana", "Romanization"],
    ["pinyin", "furigana", "romanization"],
    ["Hanzi", "Kanji", "Hangul"],
    ["hanzi", "kanji", "Hangul"],
    ["chengyu", "yojijukugo", "idioms"],
  ],
  vi: [
    ["HOA–VIỆT", "NHẬT–VIỆT", "HÀN–VIỆT"],
    ["HOA – VIỆT", "NHẬT – VIỆT", "HÀN – VIỆT"],
    ["Hoa–Việt", "Nhật–Việt", "Hàn–Việt"],
    ["Hoa – Việt", "Nhật – Việt", "Hàn – Việt"],
    ["tiếng Trung", "tiếng Nhật", "tiếng Hàn"],
    ["Tiếng Trung", "Tiếng Nhật", "Tiếng Hàn"],
    ["TIẾNG TRUNG", "TIẾNG NHẬT", "TIẾNG HÀN"],
    ["tiếng Hoa", "tiếng Nhật", "tiếng Hàn"],
    ["Tiếng Hoa", "Tiếng Nhật", "Tiếng Hàn"],
    ["chữ Hán", "chữ Kanji", "chữ Hangul"],
    ["Chữ Hán", "Chữ Kanji", "Chữ Hangul"],
    ["Pinyin", "Furigana", "Phiên âm La-tinh"],
    ["pinyin", "furigana", "phiên âm La-tinh"],
    ["thành ngữ 4 chữ", "thành ngữ 4 chữ", "thành ngữ"],
  ],
  zh: [
    ["现代汉语词典", "日汉词典", "韩汉词典"],
    ["普通话", "日语", "韩语"],
    ["中文", "日语", "韩语"],
    ["汉语", "日语", "韩语"],
    ["汉字", "汉字", "韩文字"],
    ["拼音", "假名注音", "罗马字注音"],
  ],
  ja: [
    ["中日辞典", "国語辞典", "韓日辞典"],
    ["中国語", "日本語", "韓国語"],
    ["ピンイン", "ふりがな", "ローマ字"],
    ["簡体字", "日本語", "ハングル"],
    ["漢字", "漢字", "ハングル"],
  ],
  ko: [
    ["중한 사전", "일한 사전", "국어사전"],
    ["중국어", "일본어", "한국어"],
    ["병음", "후리가나", "로마자 표기"],
    ["간체자", "일본어", "한글"],
    ["한자", "한자", "한글"],
  ],
  fr: [
    ["caractères chinois", "kanji", "syllabes hangeul"],
    ["chinois", "japonais", "coréen"],
    ["Chinois", "Japonais", "Coréen"],
    ["chinoise", "japonaise", "coréenne"],
    ["mandarin", "japonais", "coréen"],
    ["Pinyin", "Furigana", "Romanisation"],
    ["pinyin", "furigana", "romanisation"],
  ],
  th: [
    ["ภาษาจีนกลาง", "ภาษาญี่ปุ่น", "ภาษาเกาหลี"],
    ["อักษรจีน", "คันจิ", "อักษรฮันกึล"],
    ["จีน", "ญี่ปุ่น", "เกาหลี"],
    ["พินอิน", "ฟุริงานะ", "อักษรโรมัน"],
  ],
  id: [
    ["bahasa Mandarin", "bahasa Jepang", "bahasa Korea"],
    ["Bahasa Mandarin", "Bahasa Jepang", "Bahasa Korea"],
    ["aksara Han", "kanji", "Hangul"],
    ["Hanzi", "Kanji", "Hangul"],
    ["Mandarin", "Jepang", "Korea"],
    ["Tionghoa", "Jepang", "Korea"],
    ["Pinyin", "Furigana", "Romanisasi"],
    ["pinyin", "furigana", "romanisasi"],
  ],
  ms: [
    ["bahasa Mandarin", "bahasa Jepun", "bahasa Korea"],
    ["Bahasa Mandarin", "Bahasa Jepun", "Bahasa Korea"],
    ["aksara Cina", "kanji", "Hangul"],
    ["Mandarin", "Jepun", "Korea"],
    ["Cina", "Jepun", "Korea"],
    ["Pinyin", "Furigana", "Romanisasi"],
    ["pinyin", "furigana", "romanisasi"],
  ],
  de: [
    ["chinesische Schriftzeichen", "Kanji", "Hangul-Silben"],
    ["Chinesisch", "Japanisch", "Koreanisch"],
    ["chinesisch", "japanisch", "koreanisch"],
    ["Pinyin", "Furigana", "Romanisierung"],
  ],
  it: [
    ["caratteri cinesi", "kanji", "sillabe hangul"],
    ["cinese", "giapponese", "coreano"],
    ["Cinese", "Giapponese", "Coreano"],
    ["Pinyin", "Furigana", "Romanizzazione"],
    ["pinyin", "furigana", "romanizzazione"],
  ],
  ru: [
    ["китайские иероглифы", "кандзи", "хангыль"],
    ["Китайск", "Японск", "Корейск"],
    ["китайск", "японск", "корейск"],
    ["Пиньинь", "Фуригана", "Романизация"],
    ["пиньинь", "фуригана", "романизация"],
  ],
  ar: [
    ["الصينية", "اليابانية", "الكورية"],
    ["الصيني", "الياباني", "الكوري"],
    ["صينية", "يابانية", "كورية"],
    ["صيني", "ياباني", "كوري"],
    ["البينيين", "الفوريغانا", "الحروف اللاتينية"],
    ["بينيين", "فوريغانا", "الحروف اللاتينية"],
  ],
  es: [
    ["caracteres chinos", "kanji", "sílabas hangul"],
    ["chino", "japonés", "coreano"],
    ["Chino", "Japonés", "Coreano"],
    ["china", "japonesa", "coreana"],
    ["Pinyin", "Furigana", "Romanización"],
    ["pinyin", "furigana", "romanización"],
  ],
  pt: [
    ["caracteres chineses", "kanji", "sílabas hangul"],
    ["chinês", "japonês", "coreano"],
    ["Chinês", "Japonês", "Coreano"],
    ["chinesa", "japonesa", "coreana"],
    ["chineses", "japoneses", "coreanos"],
    ["Pinyin", "Furigana", "Romanização"],
    ["pinyin", "furigana", "romanização"],
  ],
  hi: [
    ["चीनी अक्षर", "कांजी", "हंगुल"],
    ["चीनी", "जापानी", "कोरियाई"],
    ["पिनयिन", "फ़ुरिगाना", "रोमनीकरण"],
    ["Pinyin", "Furigana", "Romanization"],
  ],
  da: [
    ["kinesiske tegn", "kanji", "hangul-stavelser"],
    ["Kinesisk", "Japansk", "Koreansk"],
    ["kinesisk", "japansk", "koreansk"],
    ["Pinyin", "Furigana", "Romanisering"],
    ["pinyin", "furigana", "romanisering"],
  ],
  tl: [
    ["Tsino", "Hapon", "Koreano"],
    ["Intsik", "Hapon", "Koreano"],
    ["Mandarin", "Hapon", "Koreano"],
    ["Pinyin", "Furigana", "Romanisasyon"],
    ["pinyin", "furigana", "romanisasyon"],
  ],
};

const cache = new Map<string, Array<[string, string]>>();

function pairsFor(ws: Ws, ed: EditionId): Array<[string, string]> {
  const key = `${ws}:${ed}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const col = ed === "ja" ? 1 : 2;
  const out = [...COMMON, ...(RULES[ws] ?? []), ...(ws === "en" ? [] : RULES.en)]
    .map((r) => [r[0], r[col]] as [string, string])
    // Titles are often upper-case ("DICTIONNAIRE CHINOIS–FRANÇAIS"): every rule also matches in capitals.
    .flatMap(([a, b]) => (a.toUpperCase() !== a ? [[a, b], [a.toUpperCase(), b.toUpperCase()]] : [[a, b]]) as Array<[string, string]>)
    .filter(([a, b]) => a !== b)
    // Longest first, so "Chinese characters" wins over "Chinese".
    .sort((a, b) => b[0].length - a[0].length);
  cache.set(key, out);
  return out;
}

/** Rewrite Chinese-edition UI copy for the running edition (identity in the Chinese app). */
export function editionize(text: string, ws: Ws, ed: EditionId = EDITION.id): string {
  if (ed === "zh" || !text) return text;
  let out = text;
  for (const [a, b] of pairsFor(ws, ed)) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}
