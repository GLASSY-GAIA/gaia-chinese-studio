import { EDITION } from "@/config/appEdition";
import { DB_NAMES } from "../storage/migrate";
import { activeWorkspace, type WorkspaceId } from "../workspace/workspace";
import { type DBSchema, type IDBPDatabase, openDB } from "idb";
import { readingKey } from "../nlp/pinyin-utils";
import type { DictionaryInfo, DictionaryRole, GlossLanguage, TermRecord } from "./types";

/**
 * zh-vi-core: the dictionary that ships inside the repository (public/dictionaries/zh-vi-core).
 *
 * Compiled by scripts/build-core-dictionary.mjs into prefix shards keyed by the first character's
 * code point, so every lookup for one hovered position touches exactly one shard. Shards are
 * cached in IndexedDB (keyed by manifest version) and kept in memory, so after first use lookups
 * are synchronous Map reads.
 *
 * Fast path: any text touches most of the ~66 shards (~10 MB compressed), which used to block the
 * first reading for seconds on a fresh device. Terms whose shard isn't in memory yet are answered
 * by one small POST /api/dict instead, and the shards download in the background (two at a time)
 * so later hovers become local. If the endpoint fails we fall back to downloading the shards.
 */

export const CORE_BASE_URL = "/dictionaries/zh-vi-core";
/** The bundled dictionary of each workspace: zh-vi-core (vi), CC-CEDICT (en), Wiktionary + CC-CEDICT fallback (ja/ko/fr/th/id/ms/de/it/ru/ar/es/pt/hi/zh/da/tl). */
const CORE_ZH: Record<WorkspaceId, { id: string; baseUrl: string; remote: string }> = {
  vi: { id: "zh-vi-core", baseUrl: "/dictionaries/zh-vi-core", remote: "/api/dict" },
  en: { id: "zh-en-yomitan", baseUrl: "/dictionaries/zh-en-yomitan", remote: "/api/dict?ws=en" },
  ja: { id: "zh-ja-yomitan", baseUrl: "/dictionaries/zh-ja-yomitan", remote: "/api/dict?ws=ja" },
  ko: { id: "zh-ko-yomitan", baseUrl: "/dictionaries/zh-ko-yomitan", remote: "/api/dict?ws=ko" },
  fr: { id: "zh-fr-yomitan", baseUrl: "/dictionaries/zh-fr-yomitan", remote: "/api/dict?ws=fr" },
  th: { id: "zh-th-yomitan", baseUrl: "/dictionaries/zh-th-yomitan", remote: "/api/dict?ws=th" },
  id: { id: "zh-id-yomitan", baseUrl: "/dictionaries/zh-id-yomitan", remote: "/api/dict?ws=id" },
  ms: { id: "zh-ms-yomitan", baseUrl: "/dictionaries/zh-ms-yomitan", remote: "/api/dict?ws=ms" },
  de: { id: "zh-de-yomitan", baseUrl: "/dictionaries/zh-de-yomitan", remote: "/api/dict?ws=de" },
  it: { id: "zh-it-yomitan", baseUrl: "/dictionaries/zh-it-yomitan", remote: "/api/dict?ws=it" },
  ru: { id: "zh-ru-yomitan", baseUrl: "/dictionaries/zh-ru-yomitan", remote: "/api/dict?ws=ru" },
  ar: { id: "zh-ar-yomitan", baseUrl: "/dictionaries/zh-ar-yomitan", remote: "/api/dict?ws=ar" },
  es: { id: "zh-es-yomitan", baseUrl: "/dictionaries/zh-es-yomitan", remote: "/api/dict?ws=es" },
  pt: { id: "zh-pt-yomitan", baseUrl: "/dictionaries/zh-pt-yomitan", remote: "/api/dict?ws=pt" },
  hi: { id: "zh-hi-yomitan", baseUrl: "/dictionaries/zh-hi-yomitan", remote: "/api/dict?ws=hi" },
  zh: { id: "zh-zh-yomitan", baseUrl: "/dictionaries/zh-zh-yomitan", remote: "/api/dict?ws=zh" },
  da: { id: "zh-da-yomitan", baseUrl: "/dictionaries/zh-da-yomitan", remote: "/api/dict?ws=da" },
  tl: { id: "zh-tl-yomitan", baseUrl: "/dictionaries/zh-tl-yomitan", remote: "/api/dict?ws=tl" },
};
/**
 * Japanese / Korean editions: one bundled dictionary (JMdict / KRDict + Kengdic, English glosses) for
 * every workspace; outside 🇬🇧 its senses are auto-translated into the workspace language.
 */
const JK_CORE = EDITION.target === "ja" ? "ja-en-core" : "ko-en-core";
export const CORE_BY_WORKSPACE: Record<WorkspaceId, { id: string; baseUrl: string; remote: string }> =
  EDITION.target === "zh"
    ? CORE_ZH
    : (Object.fromEntries(
        (Object.keys(CORE_ZH) as WorkspaceId[]).map((ws) => [ws, { id: JK_CORE, baseUrl: `/dictionaries/${JK_CORE}`, remote: `/api/dict?ws=${ws}` }]),
      ) as Record<WorkspaceId, { id: string; baseUrl: string; remote: string }>);
export const CORE_ID_PREFIX = "zh-vi-core:";

export interface CoreSource {
  id: string;
  title: string;
  role: DictionaryRole;
  glossLanguage: GlossLanguage;
  license?: string;
  /** Language the definitions are written in (same as glossLanguage; tagged by the build scripts). */
  lang?: string;
  /** English CC-CEDICT senses that stand in where the workspace's own dictionary has no entry. */
  isFallbackEnglish?: boolean;
}

/** Native-language sources first, the English stand-in last; manifest order otherwise. */
export function nativeFirst<T extends { isFallbackEnglish?: boolean }>(sources: T[]): T[] {
  return sources.map((s, i) => [s, i] as const).sort((a, b) => Number(!!a[0].isFallbackEnglish) - Number(!!b[0].isFallbackEnglish) || a[1] - b[1]).map(([s]) => s);
}

export interface CoreManifest {
  id: string;
  version: string;
  builtAt: string;
  shardCount: number;
  sources: CoreSource[];
  counts: Record<string, unknown> & { terms: number; perSource: Record<string, number> };
  files: Array<{ name: string; bytes: number; terms: number }>;
}

/** Per-term metadata compiled from HSK lists, jieba and mined example phrases. */
export interface CoreTermMeta {
  /** [HSK 3.0 level (7 = bands 7–9), HSK 2.0 level]; 0 = not listed. */
  h?: [number, number];
  /** Part-of-speech codes (ICTCLAS: v, n, a, d, …). */
  p?: string[];
  /** Frequency rank (1 = most common). */
  f?: number;
  /** Traditional form when it differs. */
  t?: string;
  /** Example phrases: [zh, pinyin, vi]. */
  x?: Array<[string, string, string]>;
}

interface RawShard {
  v: number;
  shard: number;
  terms: Record<string, { r: Array<[number, string, string]>; m?: CoreTermMeta }>;
  aliases: Record<string, string>;
}

interface CoreDB extends DBSchema {
  shards: { key: string; value: RawShard };
  files: { key: string; value: unknown };
}

const POS_VI: Record<string, string> = {
  n: "danh từ", nr: "tên người", ns: "địa danh", nt: "tổ chức", nz: "danh từ riêng", ng: "danh từ",
  v: "động từ", vn: "danh động từ", vd: "động từ", vg: "động từ", vi: "nội động từ",
  a: "tính từ", ad: "tính từ", an: "tính từ", ag: "tính từ",
  d: "phó từ", dg: "phó từ", m: "số từ", mq: "số lượng từ", q: "lượng từ", r: "đại từ", rr: "đại từ", rz: "đại từ",
  p: "giới từ", c: "liên từ", u: "trợ từ", uj: "trợ từ", ul: "trợ từ", uz: "trợ từ", ug: "trợ từ", uv: "trợ từ", ud: "trợ từ",
  y: "ngữ khí từ", e: "thán từ", o: "tượng thanh", i: "thành ngữ", l: "quán ngữ", t: "từ chỉ thời gian",
  f: "phương vị từ", s: "từ chỉ nơi chốn", b: "từ khu biệt", z: "từ trạng thái", j: "viết tắt", k: "hậu tố", h: "tiền tố",
  g: "ngữ tố", x: "khác", zg: "từ trạng thái", tg: "từ chỉ thời gian",
};

export function posLabelVi(code: string): string {
  return POS_VI[code] ?? POS_VI[code[0]] ?? code;
}

const POS_EN: Record<string, string> = {
  n: "noun", nr: "person name", ns: "place name", nt: "organization", nz: "proper noun", ng: "noun",
  v: "verb", vn: "verbal noun", vd: "verb", vg: "verb", vi: "intransitive verb",
  a: "adjective", ad: "adjective", an: "adjective", ag: "adjective",
  d: "adverb", dg: "adverb", m: "numeral", mq: "numeral-classifier", q: "classifier", r: "pronoun", rr: "pronoun", rz: "pronoun",
  p: "preposition", c: "conjunction", u: "particle", uj: "particle", ul: "particle", uz: "particle", ug: "particle", uv: "particle", ud: "particle",
  y: "modal particle", e: "interjection", o: "onomatopoeia", i: "idiom", l: "set phrase", t: "time word",
  f: "locative", s: "place word", b: "distinguishing word", z: "descriptive word", j: "abbreviation", k: "suffix", h: "prefix",
  g: "morpheme", x: "other", zg: "descriptive word", tg: "time word",
};

export function posLabelEn(code: string): string {
  return POS_EN[code] ?? POS_EN[code[0]] ?? code;
}

const POS_LOCAL: Record<Exclude<WorkspaceId, "vi" | "en">, Record<string, string>> = {
  ja: {
    noun: "名詞", "person name": "人名", "place name": "地名", organization: "組織名", "proper noun": "固有名詞",
    verb: "動詞", "verbal noun": "動名詞", "intransitive verb": "自動詞", adjective: "形容詞", adverb: "副詞",
    numeral: "数詞", "numeral-classifier": "数量詞", classifier: "量詞", pronoun: "代名詞", preposition: "介詞",
    conjunction: "接続詞", particle: "助詞", "modal particle": "語気助詞", interjection: "感動詞", onomatopoeia: "擬声語",
    idiom: "成語", "set phrase": "慣用句", "time word": "時間詞", locative: "方位詞", "place word": "場所詞",
    "distinguishing word": "区別詞", "descriptive word": "状態詞", abbreviation: "略語", suffix: "接尾辞", prefix: "接頭辞",
    morpheme: "形態素", other: "その他",
  },
  ko: {
    noun: "명사", "person name": "인명", "place name": "지명", organization: "기관명", "proper noun": "고유명사",
    verb: "동사", "verbal noun": "동명사", "intransitive verb": "자동사", adjective: "형용사", adverb: "부사",
    numeral: "수사", "numeral-classifier": "수량사", classifier: "양사", pronoun: "대명사", preposition: "개사",
    conjunction: "접속사", particle: "조사", "modal particle": "어기조사", interjection: "감탄사", onomatopoeia: "의성어",
    idiom: "성어", "set phrase": "관용구", "time word": "시간사", locative: "방위사", "place word": "장소사",
    "distinguishing word": "구별사", "descriptive word": "상태사", abbreviation: "약어", suffix: "접미사", prefix: "접두사",
    morpheme: "형태소", other: "기타",
  },
  fr: {
    noun: "nom", "person name": "nom de personne", "place name": "nom de lieu", organization: "organisation", "proper noun": "nom propre",
    verb: "verbe", "verbal noun": "nom verbal", "intransitive verb": "verbe intransitif", adjective: "adjectif", adverb: "adverbe",
    numeral: "numéral", "numeral-classifier": "numéral-classificateur", classifier: "classificateur", pronoun: "pronom", preposition: "préposition",
    conjunction: "conjonction", particle: "particule", "modal particle": "particule modale", interjection: "interjection", onomatopoeia: "onomatopée",
    idiom: "chengyu", "set phrase": "expression figée", "time word": "mot de temps", locative: "locatif", "place word": "mot de lieu",
    "distinguishing word": "mot distinctif", "descriptive word": "mot descriptif", abbreviation: "abréviation", suffix: "suffixe", prefix: "préfixe",
    morpheme: "morphème", other: "autre",
  },
  th: {
    noun: "คำนาม", "person name": "ชื่อบุคคล", "place name": "ชื่อสถานที่", organization: "องค์กร", "proper noun": "คำนามเฉพาะ",
    verb: "คำกริยา", "verbal noun": "กริยานาม", "intransitive verb": "อกรรมกริยา", adjective: "คำคุณศัพท์", adverb: "คำกริยาวิเศษณ์",
    numeral: "คำบอกจำนวน", "numeral-classifier": "จำนวน+ลักษณนาม", classifier: "ลักษณนาม", pronoun: "คำสรรพนาม", preposition: "คำบุพบท",
    conjunction: "คำสันธาน", particle: "คำช่วย", "modal particle": "คำลงท้าย", interjection: "คำอุทาน", onomatopoeia: "คำเลียนเสียง",
    idiom: "สำนวน (เฉิงอวี่)", "set phrase": "วลีตายตัว", "time word": "คำบอกเวลา", locative: "คำบอกทิศทาง", "place word": "คำบอกสถานที่",
    "distinguishing word": "คำจำแนก", "descriptive word": "คำบรรยาย", abbreviation: "คำย่อ", suffix: "ปัจจัย", prefix: "อุปสรรค",
    morpheme: "หน่วยคำ", other: "อื่น ๆ",
  },
  id: {
    noun: "nomina", "person name": "nama orang", "place name": "nama tempat", organization: "organisasi", "proper noun": "nama diri",
    verb: "verba", "verbal noun": "nomina verbal", "intransitive verb": "verba intransitif", adjective: "adjektiva", adverb: "adverbia",
    numeral: "numeralia", "numeral-classifier": "numeralia-penggolong", classifier: "kata penggolong", pronoun: "pronomina", preposition: "preposisi",
    conjunction: "konjungsi", particle: "partikel", "modal particle": "partikel modal", interjection: "interjeksi", onomatopoeia: "onomatope",
    idiom: "idiom (chengyu)", "set phrase": "frasa baku", "time word": "kata waktu", locative: "kata arah", "place word": "kata tempat",
    "distinguishing word": "kata pembeda", "descriptive word": "kata deskriptif", abbreviation: "singkatan", suffix: "sufiks", prefix: "prefiks",
    morpheme: "morfem", other: "lainnya",
  },
  ms: {
    noun: "kata nama", "person name": "nama orang", "place name": "nama tempat", organization: "organisasi", "proper noun": "kata nama khas",
    verb: "kata kerja", "verbal noun": "kata nama kerja", "intransitive verb": "kata kerja tak transitif", adjective: "kata adjektif", adverb: "kata keterangan",
    numeral: "kata bilangan", "numeral-classifier": "bilangan-penjodoh", classifier: "penjodoh bilangan", pronoun: "kata ganti nama", preposition: "kata sendi nama",
    conjunction: "kata hubung", particle: "partikel", "modal particle": "partikel modal", interjection: "kata seru", onomatopoeia: "onomatopia",
    idiom: "simpulan bahasa (chengyu)", "set phrase": "frasa tetap", "time word": "kata waktu", locative: "kata arah", "place word": "kata tempat",
    "distinguishing word": "kata pembeza", "descriptive word": "kata deskriptif", abbreviation: "singkatan", suffix: "akhiran", prefix: "awalan",
    morpheme: "morfem", other: "lain-lain",
  },
  de: {
    noun: "Substantiv", "person name": "Personenname", "place name": "Ortsname", organization: "Organisation", "proper noun": "Eigenname",
    verb: "Verb", "verbal noun": "Verbalsubstantiv", "intransitive verb": "intransitives Verb", adjective: "Adjektiv", adverb: "Adverb",
    numeral: "Numerale", "numeral-classifier": "Numerale + Zählwort", classifier: "Zählwort", pronoun: "Pronomen", preposition: "Präposition",
    conjunction: "Konjunktion", particle: "Partikel", "modal particle": "Modalpartikel", interjection: "Interjektion", onomatopoeia: "Lautmalerei",
    idiom: "Redewendung (Chengyu)", "set phrase": "feste Wendung", "time word": "Zeitwort", locative: "Richtungswort", "place word": "Ortswort",
    "distinguishing word": "Unterscheidungswort", "descriptive word": "beschreibendes Wort", abbreviation: "Abkürzung", suffix: "Suffix", prefix: "Präfix",
    morpheme: "Morphem", other: "Sonstiges",
  },
  it: {
    noun: "sostantivo", "person name": "nome di persona", "place name": "toponimo", organization: "organizzazione", "proper noun": "nome proprio",
    verb: "verbo", "verbal noun": "nome verbale", "intransitive verb": "verbo intransitivo", adjective: "aggettivo", adverb: "avverbio",
    numeral: "numerale", "numeral-classifier": "numerale + classificatore", classifier: "classificatore", pronoun: "pronome", preposition: "preposizione",
    conjunction: "congiunzione", particle: "particella", "modal particle": "particella modale", interjection: "interiezione", onomatopoeia: "onomatopea",
    idiom: "modo di dire (chengyu)", "set phrase": "espressione fissa", "time word": "parola di tempo", locative: "parola di luogo (direzione)", "place word": "parola di luogo",
    "distinguishing word": "parola distintiva", "descriptive word": "parola descrittiva", abbreviation: "abbreviazione", suffix: "suffisso", prefix: "prefisso",
    morpheme: "morfema", other: "altro",
  },
  ru: {
    noun: "сущ.", "person name": "имя", "place name": "топоним", organization: "организация", "proper noun": "имя собств.",
    verb: "гл.", "verbal noun": "отглаг. сущ.", "intransitive verb": "неперех. гл.", adjective: "прил.", adverb: "нареч.",
    numeral: "числ.", "numeral-classifier": "числ. + счётн. слово", classifier: "счётное слово", pronoun: "мест.", preposition: "предл.",
    conjunction: "союз", particle: "частица", "modal particle": "модальная частица", interjection: "межд.", onomatopoeia: "звукоподр.",
    idiom: "идиома (чэнъюй)", "set phrase": "устойч. выражение", "time word": "слово времени", locative: "слово направления", "place word": "слово места",
    "distinguishing word": "различит. слово", "descriptive word": "описат. слово", abbreviation: "сокр.", suffix: "суффикс", prefix: "префикс",
    morpheme: "морфема", other: "прочее",
  },
  ar: {
    noun: "اسم", "person name": "اسم شخص", "place name": "اسم مكان", organization: "منظمة", "proper noun": "اسم علم",
    verb: "فعل", "verbal noun": "مصدر", "intransitive verb": "فعل لازم", adjective: "صفة", adverb: "ظرف",
    numeral: "عدد", "numeral-classifier": "عدد + مُصنِّف", classifier: "مُصنِّف (كلمة عدّ)", pronoun: "ضمير", preposition: "حرف جر",
    conjunction: "حرف عطف", particle: "أداة", "modal particle": "أداة نغمية", interjection: "تعجب", onomatopoeia: "محاكاة صوتية",
    idiom: "تعبير اصطلاحي (تشنغيو)", "set phrase": "عبارة ثابتة", "time word": "كلمة زمن", locative: "كلمة اتجاه", "place word": "كلمة مكان",
    "distinguishing word": "كلمة مميِّزة", "descriptive word": "كلمة وصفية", abbreviation: "اختصار", suffix: "لاحقة", prefix: "سابقة",
    morpheme: "مورفيم", other: "أخرى",
  },
  es: {
    noun: "sustantivo", "person name": "nombre de persona", "place name": "topónimo", organization: "organización", "proper noun": "nombre propio",
    verb: "verbo", "verbal noun": "sustantivo verbal", "intransitive verb": "verbo intransitivo", adjective: "adjetivo", adverb: "adverbio",
    numeral: "numeral", "numeral-classifier": "numeral + clasificador", classifier: "clasificador", pronoun: "pronombre", preposition: "preposición",
    conjunction: "conjunción", particle: "partícula", "modal particle": "partícula modal", interjection: "interjección", onomatopoeia: "onomatopeya",
    idiom: "modismo (chengyu)", "set phrase": "frase hecha", "time word": "palabra de tiempo", locative: "palabra de dirección", "place word": "palabra de lugar",
    "distinguishing word": "palabra distintiva", "descriptive word": "palabra descriptiva", abbreviation: "abreviatura", suffix: "sufijo", prefix: "prefijo",
    morpheme: "morfema", other: "otro",
  },
  pt: {
    noun: "substantivo", "person name": "nome de pessoa", "place name": "topônimo", organization: "organização", "proper noun": "nome próprio",
    verb: "verbo", "verbal noun": "substantivo verbal", "intransitive verb": "verbo intransitivo", adjective: "adjetivo", adverb: "advérbio",
    numeral: "numeral", "numeral-classifier": "numeral + classificador", classifier: "classificador", pronoun: "pronome", preposition: "preposição",
    conjunction: "conjunção", particle: "partícula", "modal particle": "partícula modal", interjection: "interjeição", onomatopoeia: "onomatopeia",
    idiom: "expressão idiomática (chengyu)", "set phrase": "expressão fixa", "time word": "palavra de tempo", locative: "palavra de direção", "place word": "palavra de lugar",
    "distinguishing word": "palavra distintiva", "descriptive word": "palavra descritiva", abbreviation: "abreviação", suffix: "sufixo", prefix: "prefixo",
    morpheme: "morfema", other: "outro",
  },
  hi: {
    noun: "संज्ञा", "person name": "व्यक्तिवाचक नाम", "place name": "स्थान का नाम", organization: "संगठन", "proper noun": "व्यक्तिवाचक संज्ञा",
    verb: "क्रिया", "verbal noun": "क्रियार्थक संज्ञा", "intransitive verb": "अकर्मक क्रिया", adjective: "विशेषण", adverb: "क्रियाविशेषण",
    numeral: "संख्यावाचक", "numeral-classifier": "संख्या + परिमाणवाचक", classifier: "परिमाणवाचक शब्द", pronoun: "सर्वनाम", preposition: "संबंधबोधक",
    conjunction: "समुच्चयबोधक", particle: "निपात", "modal particle": "भाववाचक निपात", interjection: "विस्मयादिबोधक", onomatopoeia: "अनुकरणवाचक",
    idiom: "मुहावरा (चेंगयू)", "set phrase": "निश्चित वाक्यांश", "time word": "कालवाचक शब्द", locative: "दिशावाचक शब्द", "place word": "स्थानवाचक शब्द",
    "distinguishing word": "भेदक शब्द", "descriptive word": "वर्णनात्मक शब्द", abbreviation: "संक्षेप", suffix: "प्रत्यय", prefix: "उपसर्ग",
    morpheme: "रूपिम", other: "अन्य",
  },
  zh: {
    noun: "名词", "person name": "人名", "place name": "地名", organization: "机构名", "proper noun": "专有名词",
    verb: "动词", "verbal noun": "名动词", "intransitive verb": "不及物动词", adjective: "形容词", adverb: "副词",
    numeral: "数词", "numeral-classifier": "数量词", classifier: "量词", pronoun: "代词", preposition: "介词",
    conjunction: "连词", particle: "助词", "modal particle": "语气词", interjection: "叹词", onomatopoeia: "拟声词",
    idiom: "成语", "set phrase": "习用语", "time word": "时间词", locative: "方位词", "place word": "处所词",
    "distinguishing word": "区别词", "descriptive word": "状态词", abbreviation: "简称", suffix: "后缀", prefix: "前缀",
    morpheme: "语素", other: "其他",
  },
  da: {
    noun: "substantiv", "person name": "personnavn", "place name": "stednavn", organization: "organisation", "proper noun": "egennavn",
    verb: "verbum", "verbal noun": "verbalsubstantiv", "intransitive verb": "intransitivt verbum", adjective: "adjektiv", adverb: "adverbium",
    numeral: "talord", "numeral-classifier": "talord + klassifikator", classifier: "klassifikator", pronoun: "pronomen", preposition: "præposition",
    conjunction: "konjunktion", particle: "partikel", "modal particle": "modalpartikel", interjection: "interjektion", onomatopoeia: "lydord",
    idiom: "idiom (chengyu)", "set phrase": "fast udtryk", "time word": "tidsord", locative: "stedsord (retning)", "place word": "stedsord",
    "distinguishing word": "adskillende ord", "descriptive word": "beskrivende ord", abbreviation: "forkortelse", suffix: "suffiks", prefix: "præfiks",
    morpheme: "morfem", other: "andet",
  },
  tl: {
    noun: "pangngalan", "person name": "pangalan ng tao", "place name": "pangalan ng lugar", organization: "organisasyon", "proper noun": "pangngalang pantangi",
    verb: "pandiwa", "verbal noun": "pangngalang-diwa", "intransitive verb": "katawaning pandiwa", adjective: "pang-uri", adverb: "pang-abay",
    numeral: "pamilang", "numeral-classifier": "pamilang + panukat", classifier: "panukat na salita", pronoun: "panghalip", preposition: "pang-ukol",
    conjunction: "pangatnig", particle: "kataga", "modal particle": "katagang pandamdamin", interjection: "padamdam", onomatopoeia: "onomatopeya",
    idiom: "idyoma (chengyu)", "set phrase": "nakapirming parirala", "time word": "salitang pamanahon", locative: "salitang panlunan (direksiyon)", "place word": "salitang panlunan",
    "distinguishing word": "salitang pantangi", "descriptive word": "salitang naglalarawan", abbreviation: "daglat", suffix: "hulapi", prefix: "unlapi",
    morpheme: "morpema", other: "iba pa",
  },
};

/** Part-of-speech label in the active workspace's language. */
export function posLabel(code: string): string {
  const ws = activeWorkspace();
  if (ws === "vi") return posLabelVi(code);
  const en = posLabelEn(code);
  return ws === "en" ? en : (POS_LOCAL[ws][en] ?? en);
}

export function coreDictId(sourceId: string) {
  return `${CORE_ID_PREFIX}${sourceId}`;
}
export function isCoreDictId(id: string) {
  return id.startsWith(CORE_ID_PREFIX);
}

type Fetcher = (url: string) => Promise<unknown>;
const defaultFetcher: Fetcher = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

export class CoreDictionary {
  private manifestP: Promise<CoreManifest> | null = null;
  private manifest: CoreManifest | null = null;
  private shards = new Map<number, RawShard>();
  private loading = new Map<number, Promise<RawShard>>();
  private t2sP: Promise<Record<string, string>> | null = null;
  private t2s: Record<string, string> | null = null;
  private dbP: Promise<IDBPDatabase<CoreDB> | null> | null = null;
  /** Terms answered by /api/dict (null = no source lists it). */
  private remote = new Map<string, { term: string; rows: Array<[number, string, string]>; meta?: CoreTermMeta } | null>();
  private remoteOk = true;
  private warmQueue: number[] = [];
  private warming = 0;

  constructor(
    private readonly fetcher: Fetcher = defaultFetcher,
    private readonly baseUrl = CORE_BASE_URL,
    private readonly useIdb = typeof indexedDB !== "undefined",
    private readonly remoteUrl: string | null = fetcher === defaultFetcher && typeof window !== "undefined" ? "/api/dict" : null,
  ) {}

  private db() {
    if (!this.useIdb) return Promise.resolve(null);
    if (!this.dbP)
      this.dbP = openDB<CoreDB>(DB_NAMES.dictCore, 1, {
        upgrade(db) {
          db.createObjectStore("shards");
          db.createObjectStore("files");
        },
      }).catch(() => null);
    return this.dbP;
  }

  loadManifest(): Promise<CoreManifest> {
    if (!this.manifestP)
      this.manifestP = (this.fetcher(`${this.baseUrl}/manifest.json`) as Promise<CoreManifest>).then((m) => (this.manifest = m)).catch((err) => {
        this.manifestP = null;
        throw err;
      });
    return this.manifestP;
  }

  get ready() {
    return this.manifest !== null;
  }

  shardIndex(term: string, m: CoreManifest) {
    return (term.codePointAt(0) ?? 0) % m.shardCount;
  }

  private async loadShard(i: number): Promise<RawShard> {
    const hit = this.shards.get(i);
    if (hit) return hit;
    const inflight = this.loading.get(i);
    if (inflight) return inflight;
    const p = (async () => {
      const m = await this.loadManifest();
      const key = `${m.version}:${i}`;
      const db = await this.db();
      let shard = db ? await db.get("shards", key).catch(() => undefined) : undefined;
      if (!shard) {
        shard = (await this.fetcher(`${this.baseUrl}/${m.files[i]?.name ?? `shard_${String(i).padStart(2, "0")}.json`}?v=${m.version}`)) as RawShard;
        if (db) void db.put("shards", shard, key).catch(() => undefined);
      }
      this.shards.set(i, shard);
      return shard;
    })();
    this.loading.set(i, p);
    try {
      return await p;
    } finally {
      this.loading.delete(i);
    }
  }

  /** Make sure every shard needed for these terms is in memory. */
  async ensure(terms: Iterable<string>): Promise<void> {
    const m = await this.loadManifest();
    const need = new Set<number>();
    for (const t of terms) if (t) need.add(this.shardIndex(t, m));
    await Promise.all([...need].filter((i) => !this.shards.has(i)).map((i) => this.loadShard(i)));
  }

  /** Background warm-up: load the shards for every Han character in a text. */
  async warmForText(text: string): Promise<void> {
    const chars = new Set<string>();
    for (const c of text) if (/\p{Script=Han}/u.test(c)) chars.add(c);
    await this.ensure(chars);
  }

  /** Queue shards for a low-priority download (two at a time) without blocking anything. */
  warmInBackground(terms: Iterable<string>): void {
    const m = this.manifest;
    if (!m) return void this.loadManifest().then(() => this.warmInBackground(terms), () => undefined);
    for (const t of terms) {
      if (!/^\p{Script=Han}/u.test(t)) continue;
      const i = this.shardIndex(t, m);
      if (!this.shards.has(i) && !this.loading.has(i) && !this.warmQueue.includes(i)) this.warmQueue.push(i);
    }
    this.pumpWarm();
  }

  private pumpWarm() {
    while (this.warming < 2 && this.warmQueue.length) {
      const i = this.warmQueue.shift()!;
      if (this.shards.has(i)) continue;
      this.warming++;
      void this.loadShard(i)
        .catch(() => undefined)
        .finally(() => {
          this.warming--;
          this.pumpWarm();
        });
    }
  }

  /**
   * Make every key answerable by peek(): already-loaded shards, else the /api/dict fast path,
   * else (no endpoint / it failed) download the shards.
   */
  private async resolve(keys: readonly string[]): Promise<void> {
    const m = await this.loadManifest();
    const missing = keys.filter((k) => !this.shards.has(this.shardIndex(k, m)) && !this.remote.has(k));
    if (!missing.length) {
      await this.ensureAliases(keys);
      return;
    }
    if (this.remoteUrl && this.remoteOk) {
      try {
        for (let a = 0; a < missing.length; a += 5000) {
          const res = await fetch(this.remoteUrl, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ keys: missing.slice(a, a + 5000) }),
            // A stuck lookup never freezes the panel: after 3.5 s the local shards answer instead.
            signal: AbortSignal.timeout(3500),
          });
          if (!res.ok) throw new Error(`dict ${res.status}`);
          const json = (await res.json()) as { terms: Record<string, [string, Array<[number, string, string]>, CoreTermMeta?] | 0> };
          for (const [k, v] of Object.entries(json.terms)) this.remote.set(k, v ? { term: v[0], rows: v[1], meta: v[2] ?? undefined } : null);
        }
        this.warmInBackground(missing.map((k) => k[0] ?? k));
        return;
      } catch (err) {
        console.warn("[dictionary] /api/dict unavailable, downloading shards", err);
        // A one-off timeout keeps the fast path for the next lookup; a real failure turns it off.
        if ((err as Error)?.name !== "TimeoutError") this.remoteOk = false;
      }
    }
    await this.ensure(keys);
    await this.ensureAliases(keys);
  }

  /** Remove stale shard versions from IndexedDB. */
  async pruneCache(): Promise<void> {
    const db = await this.db();
    if (!db) return;
    const m = await this.loadManifest();
    const keys = await db.getAllKeys("shards");
    await Promise.all(keys.filter((k) => !k.startsWith(`${m.version}:`)).map((k) => db.delete("shards", k)));
  }

  private async loadT2s() {
    if (this.t2s) return this.t2s;
    if (!this.t2sP) this.t2sP = (this.fetcher(`${this.baseUrl}/t2s-chars.json`) as Promise<Record<string, string>>).catch(() => ({}));
    this.t2s = await this.t2sP;
    return this.t2s;
  }

  /** Traditional → Simplified, character by character (for compounds no source lists). */
  async toSimplified(text: string): Promise<string> {
    const map = await this.loadT2s();
    let out = "";
    for (const c of text) out += map[c] ?? c;
    return out;
  }

  /** Synchronous read of an already-loaded term (resolves traditional aliases). */
  peek(term: string): { term: string; rows: Array<[number, string, string]>; meta?: CoreTermMeta } | null {
    const m = this.manifest;
    if (!m || !term) return null;
    const shard = this.shards.get(this.shardIndex(term, m));
    if (!shard) {
      const r = this.remote.get(term);
      return r ? { term: r.term, rows: r.rows, meta: r.meta } : null;
    }
    const direct = shard.terms[term];
    if (direct) return { term, rows: direct.r, meta: direct.m };
    const alias = shard.aliases[term];
    if (alias) {
      const target = this.shards.get(this.shardIndex(alias, m))?.terms[alias];
      if (target) return { term: alias, rows: target.r, meta: target.m };
      const r = this.remote.get(term);
      if (r) return { term: r.term, rows: r.rows, meta: r.meta };
    }
    return null;
  }

  /** Alias targets live in another shard sometimes; load them too. */
  private async ensureAliases(keys: readonly string[]) {
    const m = await this.loadManifest();
    const extra: string[] = [];
    for (const k of keys) {
      const shard = this.shards.get(this.shardIndex(k, m));
      const a = shard?.aliases[k];
      if (a && !shard?.terms[k]) extra.push(a);
    }
    if (extra.length) await this.ensure(extra);
  }

  /** Synthesize Yomitan-style TermRecords so the rest of the pipeline treats core like any dictionary. */
  async getTerms(keys: readonly string[]): Promise<Map<string, TermRecord[]>> {
    const unique = [...new Set(keys)].filter(Boolean);
    const out = new Map<string, TermRecord[]>();
    if (!unique.length) return out;
    const m = await this.loadManifest();
    await this.resolve(unique);
    for (const k of unique) {
      const hit = this.peek(k);
      if (!hit) continue;
      out.set(
        k,
        hit.rows.map(([src, reading, gloss], i) => ({
          dictId: coreDictId(m.sources[src]?.id ?? String(src)),
          term: hit.term,
          reading,
          readingKey: readingKey(reading),
          definitionTags: [],
          rules: [],
          score: -i,
          glossary: [gloss],
          sequence: i,
          termTags: [],
        })),
      );
    }
    return out;
  }

  async getMeta(term: string): Promise<CoreTermMeta | undefined> {
    await this.resolve([term]);
    return this.peek(term)?.meta;
  }

  /** DictionaryInfo rows for the dictionary manager (enabled + priority are user-editable). */
  async infos(startPriority = 0): Promise<DictionaryInfo[]> {
    const m = await this.loadManifest();
    return nativeFirst(m.sources).map((s, i) => ({
      id: coreDictId(s.id),
      title: s.title,
      revision: `${m.id} ${m.version}`,
      format: 3,
      attribution: s.license,
      role: s.role,
      glossLanguage: s.glossLanguage,
      fallbackEnglish: !!s.isFallbackEnglish,
      priority: startPriority + i,
      enabled: true,
      termCount: m.counts.perSource?.[s.id] ?? 0,
      metaCount: 0,
      tagCount: 0,
      importedAt: m.builtAt,
      builtin: true,
    }));
  }
}

let singleton: CoreDictionary | null = null;
/** The active workspace's bundled dictionary. */
export function getCoreDictionary(): CoreDictionary {
  if (!singleton) {
    const c = CORE_BY_WORKSPACE[activeWorkspace()];
    singleton = new CoreDictionary(defaultFetcher, c.baseUrl, typeof indexedDB !== "undefined", typeof window !== "undefined" ? c.remote : null);
  }
  return singleton;
}

/** Search the en dictionary by pinyin ("nihao", "ni3hao3") or English ("hello"): simplified headwords. */
export async function searchCore(query: string): Promise<string[]> {
  const key = query
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, "")
    .toLowerCase()
    .trim()
    .replace(/^to /, "");
  if (!key) return [];
  const c = CORE_BY_WORKSPACE[activeWorkspace()];
  const m = (await defaultFetcher(`${c.baseUrl}/manifest.json`)) as CoreManifest & { searchShardCount?: number; version: string };
  if (!m.searchShardCount) return [];
  const candidates = [key, key.replace(/\s+/g, ""), key.replace(/[^a-z0-9]/g, "")];
  const out: string[] = [];
  for (const k of [...new Set(candidates)].filter(Boolean)) {
    const i = (k.codePointAt(0) ?? 0) % m.searchShardCount;
    const shard = (await searchShard(c.baseUrl, i, m.version)) as Record<string, string[]>;
    for (const t of shard[k] ?? []) if (!out.includes(t)) out.push(t);
  }
  return out.slice(0, 12);
}
const searchCache = new Map<string, Promise<unknown>>();
function searchShard(base: string, i: number, v: string) {
  const url = `${base}/search_${String(i).padStart(2, "0")}.json?v=${v}`;
  let p = searchCache.get(url);
  if (!p) {
    p = defaultFetcher(url).catch((e) => {
      searchCache.delete(url);
      throw e;
    });
    searchCache.set(url, p);
  }
  return p;
}
