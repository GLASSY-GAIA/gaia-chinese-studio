import { JK, sentenceReading } from "@/lib/lang/engine";
import { activeWorkspace } from "@/lib/workspace/workspace";
import { pinyin as pinyinPro } from "pinyin-pro";
import { hanVietReading, shortGloss } from "../dictionary/gloss";
import type { Token } from "../types/domain";
import type { EnrichedEntry, Span } from "./refine";
import { sameReading, splitAlternativeReadings, splitSyllables } from "./pinyin-utils";
import { isHan } from "./text";
import { normalizeSameLength } from "../chinese/normalizeChineseText";
import { fallbackPinyin } from "./pinyin-fallback";

const HAN_CHAR = /^\p{Script=Han}$/u;
import { hskLevelOf } from "./hsk";

/**
 * Stage 4: build the non-destructive layers for each token (pinyin, Hán-Việt,
 * Vietnamese word gloss). Reading choice is deterministic:
 *
 *  1. If the lexicon dictionaries agree on one reading -> use it.
 *  2. If they disagree (polyphone like 行 xíng/háng), use pinyin-pro's
 *     context-aware reading when it matches one of the candidates.
 *  3. Otherwise mark the token ambiguous so the LLM tie-breaker can decide.
 */

/**
 * Function words whose dictionary entries open with grammatical descriptions
 * rather than a usable gloss. Deterministic, learner-friendly overrides.
 */
const PARTICLE_GLOSS_VI: Record<string, string> = {
  的: "của", 地: "(một cách)", 得: "(bổ ngữ)", 了: "(rồi)", 着: "(đang)", 过: "(đã từng)",
  吗: "(không?)", 呢: "(nhỉ)", 吧: "(nhé)", 啊: "(à)", 呀: "(nhỉ)", 们: "(các)", 把: "(đem)", 被: "bị",
  在: "ở; đang", 是: "là", 和: "và", 也: "cũng", 都: "đều", 就: "thì; liền", 去: "đi", 来: "đến",
};
const PARTICLE_GLOSS_EN: Record<string, string> = {
  的: "(possessive) 's", 地: "(-ly adverb)", 得: "(complement)", 了: "(completed)", 着: "(-ing)", 过: "(have ever)",
  吗: "(yes/no ?)", 呢: "(and…?)", 吧: "(let's / right?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(plural)", 把: "(object marker)", 被: "(by; passive)",
  在: "at; in the middle of", 是: "to be", 和: "and", 也: "also", 都: "all; both", 就: "then; right away", 去: "to go", 来: "to come",
};
const PARTICLE_GLOSS_JA: Record<string, string> = {
  的: "〜の", 地: "（〜に：副詞化）", 得: "（補語）", 了: "（完了）", 着: "（〜している）", 过: "（〜したことがある）",
  吗: "（〜か？）", 呢: "（〜は？）", 吧: "（〜しよう／〜でしょう）", 啊: "（ああ）", 呀: "（ああ）", 们: "（〜たち）", 把: "（目的語を前に）", 被: "（〜される）",
  在: "〜で；〜している", 是: "〜である", 和: "〜と", 也: "〜も", 都: "みな；すべて", 就: "すぐ；それなら", 去: "行く", 来: "来る",
};
const PARTICLE_GLOSS_KO: Record<string, string> = {
  的: "~의", 地: "(~하게: 부사화)", 得: "(보어)", 了: "(완료)", 着: "(~하고 있는)", 过: "(~한 적 있다)",
  吗: "(~까?)", 呢: "(~는?)", 吧: "(~하자/~죠?)", 啊: "(아!)", 呀: "(아!)", 们: "(~들)", 把: "(목적어 전치)", 被: "(~당하다: 피동)",
  在: "~에서; ~하는 중", 是: "~이다", 和: "~와/과", 也: "~도", 都: "모두", 就: "곧; 바로", 去: "가다", 来: "오다",
};
const PARTICLE_GLOSS_FR: Record<string, string> = {
  的: "(possessif) de", 地: "(-ment, adverbe)", 得: "(complément)", 了: "(accompli)", 着: "(en train de)", 过: "(avoir déjà)",
  吗: "(question oui/non ?)", 呢: "(et… ?)", 吧: "(allons / n'est-ce pas ?)", 啊: "(ah !)", 呀: "(ah !)", 们: "(pluriel)", 把: "(marque de l'objet)", 被: "(par ; passif)",
  在: "à ; en train de", 是: "être", 和: "et", 也: "aussi", 都: "tous ; tout", 就: "alors ; tout de suite", 去: "aller", 来: "venir",
};
const PARTICLE_GLOSS_TH: Record<string, string> = {
  的: "(ของ)", 地: "(อย่าง~: ทำให้เป็นกริยาวิเศษณ์)", 得: "(ส่วนเสริม)", 了: "(แล้ว)", 着: "(กำลัง~อยู่)", 过: "(เคย)",
  吗: "(ไหม?)", 呢: "(ล่ะ?)", 吧: "(กันเถอะ / ใช่ไหม?)", 啊: "(อา!)", 呀: "(อา!)", 们: "(พหูพจน์: พวก~)", 把: "(ยกกรรมไว้หน้า)", 被: "(ถูก~)",
  在: "ที่; กำลัง", 是: "เป็น; คือ", 和: "และ; กับ", 也: "ก็; ด้วย", 都: "ทั้งหมด; ล้วน", 就: "ก็; ทันที", 去: "ไป", 来: "มา",
};
const PARTICLE_GLOSS_ID: Record<string, string> = {
  的: "(milik) -nya", 地: "(dengan ~: adverbia)", 得: "(pelengkap)", 了: "(sudah)", 着: "(sedang)", 过: "(pernah)",
  吗: "(tanya: apakah?)", 呢: "(bagaimana dengan…?)", 吧: "(ayo / kan?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(jamak: para)", 把: "(penanda objek)", 被: "(di-: pasif)",
  在: "di; sedang", 是: "adalah", 和: "dan; dengan", 也: "juga", 都: "semua", 就: "langsung; maka", 去: "pergi", 来: "datang",
};
const PARTICLE_GLOSS_MS: Record<string, string> = {
  的: "(milik) -nya", 地: "(dengan ~: kata keterangan)", 得: "(pelengkap)", 了: "(sudah)", 着: "(sedang)", 过: "(pernah)",
  吗: "(soalan: adakah?)", 呢: "(bagaimana pula…?)", 吧: "(jom / kan?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(jamak: para)", 把: "(penanda objek)", 被: "(di-: pasif)",
  在: "di; sedang", 是: "ialah; adalah", 和: "dan; dengan", 也: "juga", 都: "semua", 就: "terus; maka", 去: "pergi", 来: "datang",
};
const PARTICLE_GLOSS_DE: Record<string, string> = {
  的: "(Attribut: von / -s)", 地: "(Adverb: ~ auf … Weise)", 得: "(Ergänzung: so …, dass)", 了: "(abgeschlossen)", 着: "(Verlauf: gerade)", 过: "(Erfahrung: schon einmal)",
  吗: "(Frage: …?)", 呢: "(und …? / Nachfrage)", 吧: "(lass uns / oder?)", 啊: "(ach!)", 呀: "(ach!)", 们: "(Plural)", 把: "(Objekt nach vorn)", 被: "(Passiv: von)",
  在: "in, an; gerade", 是: "sein", 和: "und; mit", 也: "auch", 都: "alle", 就: "sofort; dann", 去: "gehen", 来: "kommen",
};
const PARTICLE_GLOSS_IT: Record<string, string> = {
  的: "(di: attributo)", 地: "(avverbio: in modo …)", 得: "(complemento: così … che)", 了: "(azione compiuta)", 着: "(in corso)", 过: "(esperienza: già)",
  吗: "(domanda: …?)", 呢: "(e …? / domanda)", 吧: "(dai / vero?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(plurale)", 把: "(oggetto anteposto)", 被: "(passivo: da)",
  在: "a, in; stare + gerundio", 是: "essere", 和: "e; con", 也: "anche", 都: "tutti", 就: "subito; allora", 去: "andare", 来: "venire",
};
const PARTICLE_GLOSS_RU: Record<string, string> = {
  的: "(притяж./определ.)", 地: "(наречие: как?)", 得: "(дополнение степени)", 了: "(завершено)", 着: "(длительность)", 过: "(опыт: уже бывало)",
  吗: "(вопрос: ли?)", 呢: "(а …? / вопрос)", 吧: "(давай / ведь?)", 啊: "(ах!)", 呀: "(ах!)", 们: "(мн. число)", 把: "(вынос дополнения)", 被: "(пассив)",
  在: "в, на; сейчас", 是: "быть, являться", 和: "и; с", 也: "тоже", 都: "все", 就: "сразу; тогда", 去: "идти", 来: "приходить",
};
const PARTICLE_GLOSS_AR: Record<string, string> = {
  的: "(أداة إضافة/وصف)", 地: "(حال: بطريقة …)", 得: "(مكمّل درجة)", 了: "(فعل مكتمل)", 着: "(استمرار)", 过: "(تجربة سابقة)",
  吗: "(سؤال: هل…؟)", 呢: "(وماذا عن…؟)", 吧: "(هيا / أليس كذلك؟)", 啊: "(آه!)", 呀: "(آه!)", 们: "(جمع)", 把: "(تقديم المفعول)", 被: "(مبني للمجهول)",
  在: "في؛ يفعل الآن", 是: "يكون", 和: "و؛ مع", 也: "أيضًا", 都: "كلّ", 就: "حالًا؛ إذن", 去: "يذهب", 来: "يأتي",
};
const PARTICLE_GLOSS_ES: Record<string, string> = {
  的: "(de: posesivo/atributo)", 地: "(adverbio: de forma …)", 得: "(complemento de grado)", 了: "(acción completada)", 着: "(en curso)", 过: "(experiencia: ya)",
  吗: "(pregunta: ¿…?)", 呢: "(¿y …? / pregunta)", 吧: "(vamos / ¿verdad?)", 啊: "(¡ah!)", 呀: "(¡ah!)", 们: "(plural)", 把: "(objeto antepuesto)", 被: "(pasiva: por)",
  在: "en; estar + gerundio", 是: "ser", 和: "y; con", 也: "también", 都: "todos", 就: "enseguida; entonces", 去: "ir", 来: "venir",
};
const PARTICLE_GLOSS_PT: Record<string, string> = {
  的: "(de: posse/atributo)", 地: "(advérbio: de modo …)", 得: "(complemento de grau)", 了: "(ação concluída)", 着: "(em andamento)", 过: "(experiência: já)",
  吗: "(pergunta: …?)", 呢: "(e …? / pergunta)", 吧: "(vamos / né?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(plural)", 把: "(objeto anteposto)", 被: "(passiva: por)",
  在: "em; estar + gerúndio", 是: "ser", 和: "e; com", 也: "também", 都: "todos", 就: "logo; então", 去: "ir", 来: "vir",
};
const PARTICLE_GLOSS_HI: Record<string, string> = {
  的: "(का/की/के)", 地: "(क्रियाविशेषण: … से)", 得: "(मात्रा पूरक)", 了: "(पूर्ण क्रिया)", 着: "(जारी क्रिया)", 过: "(पहले का अनुभव)",
  吗: "(प्रश्न: क्या…?)", 呢: "(और …? / प्रश्न)", 吧: "(चलो / है न?)", 啊: "(अरे!)", 呀: "(अरे!)", 们: "(बहुवचन)", 把: "(कर्म आगे)", 被: "(कर्मवाच्य: द्वारा)",
  在: "में, पर; रहा है", 是: "होना", 和: "और; के साथ", 也: "भी", 都: "सब", 就: "तुरंत; तो", 去: "जाना", 来: "आना",
};
const PARTICLE_GLOSS_ZH: Record<string, string> = {
  的: "（结构助词：定语）", 地: "（结构助词：状语）", 得: "（结构助词：补语）", 了: "（动态助词：完成）", 着: "（动态助词：持续）", 过: "（动态助词：经历）",
  吗: "（语气词：疑问）", 呢: "（语气词：追问）", 吧: "（语气词：建议/推测）", 啊: "（语气词：感叹）", 呀: "（语气词：感叹）", 们: "（复数）", 把: "（介词：提前宾语）", 被: "（介词：被动）",
  在: "在；正在", 是: "判断动词", 和: "连词：和；跟", 也: "副词：也", 都: "副词：全部", 就: "副词：就", 去: "趋向动词：去", 来: "趋向动词：来",
};
const PARTICLE_GLOSS_DA: Record<string, string> = {
  的: "(genitiv: -s / som)", 地: "(adverbiel: -t)", 得: "(komplement)", 了: "(afsluttet handling)", 着: "(vedvarende handling)", 过: "(har prøvet)",
  吗: "(spørgsmål: …?)", 呢: "(og …? / spørgsmål)", 吧: "(lad os / ikke?)", 啊: "(åh!)", 呀: "(åh!)", 们: "(flertal)", 把: "(objekt foran)", 被: "(passiv: af)",
  在: "i, på; er ved at", 是: "være", 和: "og; med", 也: "også", 都: "alle", 就: "så; straks", 去: "gå", 来: "komme",
};
const PARTICLE_GLOSS_TL: Record<string, string> = {
  的: "(pag-aari: ng / na)", 地: "(pang-abay: nang)", 得: "(komplemento)", 了: "(tapos na)", 着: "(patuloy)", 过: "(naranasan na)",
  吗: "(tanong: ba?)", 呢: "(e …? / tanong)", 吧: "(tara / di ba?)", 啊: "(ah!)", 呀: "(ah!)", 们: "(maramihan: mga)", 把: "(layon sa unahan)", 被: "(balintiyak: ni/ng)",
  在: "sa; kasalukuyang", 是: "ay", 和: "at; kasama", 也: "din", 都: "lahat", 就: "agad; kung gayon", 去: "pumunta", 来: "dumating",
};
export const PARTICLE_GLOSS: Record<string, string> = {
  vi: PARTICLE_GLOSS_VI,
  en: PARTICLE_GLOSS_EN,
  ja: PARTICLE_GLOSS_JA,
  ko: PARTICLE_GLOSS_KO,
  fr: PARTICLE_GLOSS_FR,
  th: PARTICLE_GLOSS_TH,
  id: PARTICLE_GLOSS_ID,
  ms: PARTICLE_GLOSS_MS,
  de: PARTICLE_GLOSS_DE,
  it: PARTICLE_GLOSS_IT,
  ru: PARTICLE_GLOSS_RU,
  ar: PARTICLE_GLOSS_AR,
  es: PARTICLE_GLOSS_ES,
  pt: PARTICLE_GLOSS_PT,
  hi: PARTICLE_GLOSS_HI,
  zh: PARTICLE_GLOSS_ZH,
  da: PARTICLE_GLOSS_DA,
  tl: PARTICLE_GLOSS_TL,
}[activeWorkspace()];

export interface AmbiguousToken {
  tokenIndex: number;
  text: string;
  candidates: Array<{ reading: string; gloss: string }>;
  contextualReading: string;
}

export interface AnnotateResult {
  tokens: Token[];
  ambiguous: AmbiguousToken[];
}

/** Contextual pinyin for each UTF-16 offset of the sentence (pinyin-pro handles 一/不 sandhi + common polyphones). */
export function contextualPinyin(sentence: string): Map<number, string> {
  // Look-alike code points (Kangxi ⼯ for 工) are read as the standard character; offsets stay put.
  const res = pinyinPro(normalizeSameLength(sentence), { type: "all", toneSandhi: true });
  const map = new Map<number, string>();
  let offset = 0;
  for (const r of res) {
    if (r.isZh && r.pinyin) map.set(offset, r.pinyin);
    else if (r.origin.length <= 2 && HAN_CHAR.test(r.origin)) {
      // Rare characters (CJK Extension A, …) that pinyin-pro doesn't know.
      const p = fallbackPinyin(r.origin);
      if (p) map.set(offset, p);
    }
    offset += r.origin.length;
  }
  return map;
}

function distinctReadings(entries: EnrichedEntry[]): string[] {
  const out: string[] = [];
  for (const e of entries) {
    for (const r of splitAlternativeReadings(e.reading)) {
      if (!r) continue;
      if (!out.some((o) => sameReading(o.replace(/\s+/g, " "), r))) out.push(r);
    }
  }
  return out;
}

/** Glosses in the workspace language win; ja/ko/fr fall back to the English (CC-CEDICT) entries. */
const GLOSS = activeWorkspace();

export function pickGloss(entries: EnrichedEntry[] | undefined): { gloss?: string; dict?: string } {
  if (!entries?.length) return {};
  const order: Array<(e: EnrichedEntry) => boolean> = [
    (e) => e.glossLanguage === GLOSS && e.role === "lexicon",
    (e) => e.glossLanguage === GLOSS && e.role === "phrase",
    (e) => e.glossLanguage === GLOSS && e.role === "character",
    (e) => e.role === "lexicon",
    () => true,
  ];
  for (const pred of order) {
    for (const e of entries.filter(pred)) {
      const g = shortGloss(e, { role: e.role });
      if (g) return { gloss: g, dict: e.dictId };
    }
  }
  return {};
}

export function annotateTokens(
  sentence: string,
  spans: Span[],
  entries: Map<string, EnrichedEntry[]>,
): AnnotateResult {
  const ctx = contextualPinyin(sentence);
  const tokens: Token[] = [];
  const ambiguous: AmbiguousToken[] = [];

  spans.forEach((s, tokenIndex) => {
    const han = isHan(s.text);
    const token: Token = { text: s.text, start: s.start, end: s.end, isHan: han, pinyin: [] };
    if (!han) {
      tokens.push(token);
      return;
    }
    const chars = [...s.text];
    const ctxSyllables: string[] = [];
    let off = s.start;
    for (const c of chars) {
      ctxSyllables.push(ctx.get(off) ?? "");
      off += c.length;
    }
    const contextual = ctxSyllables.join(" ");
    const tokenEntries = entries.get(s.text);
    const lexEntries = (tokenEntries ?? []).filter((e) => e.role !== "phrase" && e.reading.trim());
    const readings = distinctReadings(lexEntries).filter(
      (r) => splitSyllables(r, chars.length).length === chars.length,
    );

    let chosen = contextual;
    token.readingSource = contextual.trim() ? "contextual" : "none";
    // A lone character whose bundled entry lists only one (often the rarer) reading, e.g. 说 shuì or 要 yāo
    // when the native-gloss dictionary only glossed that sense: trust pinyin-pro's contextual reading instead.
    const loneCharMismatch = readings.length === 1 && chars.length === 1 && contextual.trim() !== "" && !sameReading(readings[0], contextual);
    if (readings.length === 1 && !loneCharMismatch) {
      chosen = readings[0];
      token.readingSource = "dictionary";
    } else if (loneCharMismatch) {
      token.readingSource = "contextual";
    } else if (readings.length > 1) {
      const match = readings.find((r) => sameReading(r, contextual));
      if (match) {
        chosen = match;
        token.readingSource = "contextual";
      } else {
        ambiguous.push({
          tokenIndex,
          text: s.text,
          contextualReading: contextual,
          candidates: readings.map((r) => ({
            reading: r,
            gloss: pickGloss(lexEntries.filter((e) => splitAlternativeReadings(e.reading).some((x) => sameReading(x, r)))).gloss ?? "",
          })),
        });
      }
    }
    // pinyin-pro applies 一/不 sandhi; keep its surface tones for those characters.
    const syllables = splitSyllables(chosen.toLowerCase(), chars.length);
    token.pinyin = syllables.length === chars.length ? syllables : ctxSyllables;
    chars.forEach((c, i) => {
      if ((c === "一" || c === "不") && ctxSyllables[i]) token.pinyin[i] = ctxSyllables[i];
    });

    // Hán-Việt per character.
    const hv: string[] = [];
    for (const c of chars) {
      const charEntries = (entries.get(c) ?? []).filter((e) => e.glossLanguage === "vi");
      let reading: string | null = null;
      for (const e of charEntries.sort((a, b) => (a.role === "character" ? -1 : 1) - (b.role === "character" ? -1 : 1))) {
        reading = hanVietReading(e);
        if (reading) break;
      }
      hv.push(reading ?? "");
    }
    if (hv.some(Boolean)) token.hanViet = hv;

    const { gloss, dict } = PARTICLE_GLOSS[s.text] ? { gloss: PARTICLE_GLOSS[s.text], dict: "builtin" } : pickGloss(tokenEntries);
    if (gloss) {
      token.viGloss = gloss;
      token.dictSource = dict;
    }
    const hsk = hskLevelOf(s.text);
    if (hsk) token.hsk = hsk;
    tokens.push(token);
  });

  return { tokens, ambiguous };
}

/** Apply an LLM tie-break decision to a token. */
export function applyReadingChoice(token: Token, reading: string, gloss?: string): Token {
  const chars = [...token.text];
  const syl = splitSyllables(reading.toLowerCase(), chars.length);
  return {
    ...token,
    pinyin: syl.length === chars.length ? syl : token.pinyin,
    viGloss: gloss || token.viGloss,
    readingSource: "llm",
  };
}

export function sentencePinyin(tokens: Token[]): string {
  if (JK) return sentenceReading(tokens);
  return tokens
    .map((t) => (t.isHan ? t.pinyin.join("") : t.text.trim()))
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([，。！？、；：,.!?;:])/g, "$1");
}
