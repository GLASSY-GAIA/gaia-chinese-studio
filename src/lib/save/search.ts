import { L } from "@/i18n/messages";
import { numberedToMarked, stripTones } from "../nlp/pinyin-utils";
import { itemSentence } from "../video/merge";
import { HAN_RE } from "../nlp/text";
import type { ContentSentence, SavedItem, SavedSearchDoc } from "../types/domain";

/*
 * SAVE multi-field search. Every saved item gets a search document whose fields are indexed
 * separately (same columns as public.saved_item_search): Han characters, tone-marked pinyin,
 * toneless pinyin, Vietnamese (with and without diacritics, including the per-word glosses),
 * Hán-Việt, tokenized words, source title, HSK levels, tags and notes.
 * So "yên tĩnh" finds sentences containing 安静 even before a sentence translation exists,
 * "anjing" / "an1 jing4" / "ān jìng" find them by sound, and "#hsk3" or "hsk:3" filter.
 */

/** Vietnamese without diacritics, lower-case: "Yên tĩnh" → "yen tinh". */
export function viPlain(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .normalize("NFC");
}

const squash = (s: string) => s.replace(/\s+/g, " ").trim();
const compactPinyin = (s: string) => stripTones(s.toLowerCase()).replace(/ü|u:/g, "v").replace(/[^a-z]/g, "");

export function buildSearchDoc(item: SavedItem, sentence?: ContentSentence | null): SavedSearchDoc {
  const isVocab = item.itemType === "vocab";
  const allTokens = sentence?.tokens.filter((t) => t.isHan) ?? [];
  const tokens = isVocab ? allTokens.filter((t) => t.text === item.headword) : allTokens;
  const words = isVocab ? [item.headword ?? ""].filter(Boolean) : [...new Set(tokens.map((t) => t.text))];
  const pinyinMarked = squash(
    (isVocab ? item.pinyin : item.pinyin || sentence?.pinyinText || tokens.map((t) => t.pinyin.join(" ")).join(" ")).toLowerCase(),
  );
  const toneless = squash(stripTones(pinyinMarked).replace(/[^a-zü\s]/g, " "));
  const vi = squash(
    [item.viTranslation ?? "", isVocab ? "" : (sentence?.viTranslation ?? ""), ...tokens.map((t) => t.viGloss ?? "")]
      .filter(Boolean)
      .join(" | ")
      .toLowerCase(),
  );
  const hskFromTags = item.tags.map((t) => /^hsk([1-7])$/i.exec(t)?.[1]).filter(Boolean).map(Number);
  return {
    hanzi: isVocab ? `${item.headword ?? ""} ${item.rawText}` : item.rawText,
    pinyinMarked,
    pinyinToneless: toneless,
    pinyinCompact: compactPinyin(pinyinMarked),
    viText: vi,
    viPlain: viPlain(vi),
    hanViet: squash(tokens.map((t) => (t.hanViet ?? []).join(" ")).join(" ").toLowerCase()),
    tokens: words,
    sourceTitle: item.sourceTitle ?? "",
    hskLevels: [...new Set([...tokens.map((t) => t.hsk).filter((h): h is NonNullable<typeof h> => h != null), ...hskFromTags])].sort(),
    tags: item.tags.map((t) => t.toLowerCase()),
    notes: item.notes.toLowerCase(),
  };
}

/** Keep tags / notes / title in step with the item; the linguistic fields come from the source sentence. */
export function refreshSearchDoc(item: SavedItem, sentence?: ContentSentence | null): SavedSearchDoc {
  if (sentence || !item.search) return { ...buildSearchDoc(item, sentence), viDict: item.search?.viDict };
  return { ...item.search, tags: item.tags.map((t) => t.toLowerCase()), notes: item.notes.toLowerCase(), sourceTitle: item.sourceTitle ?? "" };
}

export type SearchField = "hanzi" | "word" | "pinyin" | "vi" | "hanViet" | "tag" | "source" | "notes";

export const SEARCH_FIELD_LABEL: Record<SearchField, string> = {
  hanzi: L("Chữ Hán", "Characters"),
  word: L("Từ", "Word"),
  pinyin: "Pinyin",
  vi: L("Tiếng Việt", "English"),
  hanViet: L("Hán Việt", "Hán Việt"),
  tag: L("Thẻ", "Tag"),
  source: L("Nguồn", "Source"),
  notes: L("Ghi chú", "Notes"),
};

export interface ParsedQuery {
  text: string;
  tags: string[];
  hsk: number[];
}

/** "#ôn-thi hsk3 yên tĩnh" → { text: "yên tĩnh", tags: ["ôn-thi"], hsk: [3] } */
export function parseQuery(q: string): ParsedQuery {
  const tags: string[] = [];
  const hsk: number[] = [];
  const rest: string[] = [];
  for (const part of q.trim().split(/\s+/).filter(Boolean)) {
    const tag = /^#(.+)$/.exec(part);
    const level = /^hsk:?([1-7])$/i.exec(part);
    if (tag) tags.push(tag[1].toLowerCase());
    else if (level) hsk.push(Number(level[1]));
    else rest.push(part);
  }
  return { text: rest.join(" "), tags, hsk };
}

/** "an1 jing4" / "an1jing4" → "ān jìng" (null when the query is not numbered pinyin). */
function numberedQuery(q: string): string | null {
  const syl = q.toLowerCase().match(/[a-zü:]+[1-5]/g);
  if (!syl || syl.join("") !== q.toLowerCase().replace(/\s+/g, "")) return null;
  return syl.map(numberedToMarked).join(" ");
}

const HAS_TONE_MARK = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
const HAS_VI_MARK = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/;

export interface SearchHit {
  item: SavedItem;
  score: number;
  field: SearchField | null;
}

/** Best matching field for one document (score 0 = no match). */
function matchDoc(doc: SavedSearchDoc, q: string): { score: number; field: SearchField | null } {
  const lower = q.toLowerCase().trim();
  if (!lower) return { score: 1, field: null };
  if (HAN_RE.test(lower)) {
    if (doc.tokens.includes(lower)) return { score: 110, field: "word" };
    if (doc.hanzi.includes(lower)) return { score: 100, field: "hanzi" };
    return { score: 0, field: null };
  }
  const hits: Array<[number, SearchField]> = [];
  if (doc.viText.includes(lower)) hits.push([HAS_VI_MARK.test(lower) ? 95 : 85, "vi"]);
  const numbered = numberedQuery(lower);
  if (numbered && doc.pinyinMarked.includes(numbered)) hits.push([92, "pinyin"]);
  if (HAS_TONE_MARK.test(lower) && doc.pinyinMarked.includes(squash(lower))) hits.push([90, "pinyin"]);
  if (doc.hanViet && doc.hanViet.includes(lower)) hits.push([75, "hanViet"]);
  const compact = compactPinyin(lower);
  if (!HAS_VI_MARK.test(lower) && compact.length >= 2 && (doc.pinyinToneless.includes(lower) || doc.pinyinCompact.includes(compact)))
    hits.push([doc.pinyinToneless.split(" ").includes(lower) || doc.pinyinCompact === compact ? 80 : 65, "pinyin"]);
  if (doc.viDict?.includes(lower)) hits.push([HAS_VI_MARK.test(lower) ? 72 : 62, "vi"]);
  const plain = viPlain(lower);
  if (plain.length >= 2 && doc.viPlain.includes(plain)) hits.push([55, "vi"]);
  if (plain.length >= 3 && doc.viDict && viPlain(doc.viDict).includes(plain)) hits.push([45, "vi"]);
  if (doc.tags.some((t) => t.includes(lower))) hits.push([50, "tag"]);
  if (doc.sourceTitle.toLowerCase().includes(lower)) hits.push([40, "source"]);
  if (doc.notes.includes(lower)) hits.push([35, "notes"]);
  if (!hits.length) return { score: 0, field: null };
  hits.sort((a, b) => b[0] - a[0]);
  return { score: hits[0][0], field: hits[0][1] };
}

/**
 * Rank saved items for a query. Items without a stored document get one built on the fly
 * (`sentences` supplies their tokens / glosses). Empty query → everything, newest first.
 */
export function searchSaved(items: SavedItem[], query: string, sentences: Record<string, ContentSentence> = {}): SearchHit[] {
  const { text, tags, hsk } = parseQuery(query);
  const out: SearchHit[] = [];
  for (const item of items) {
    const doc = item.search ?? buildSearchDoc(item, itemSentence(item, sentences) ?? null);
    if (tags.length && !tags.every((t) => doc.tags.includes(t))) continue;
    if (hsk.length && !hsk.some((h) => doc.hskLevels.includes(h))) continue;
    const { score, field } = matchDoc(doc, text);
    if (score > 0) out.push({ item, score, field });
  }
  return out.sort((a, b) => b.score - a.score || b.item.createdAt.localeCompare(a.item.createdAt));
}
