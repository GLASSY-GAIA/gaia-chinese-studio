import { L } from "@/i18n/messages";
import { activeWorkspace } from "@/lib/workspace/workspace";
import JSZip from "jszip";
import type {
  DictionaryInfo,
  DictionaryRole,
  DictionaryTag,
  GlossLanguage,
  TermMetaRecord,
  TermRecord,
} from "../types";
import { readingKey } from "../../nlp/pinyin-utils";
import {
  type GlossaryItem,
  type StructuredContent,
  tagRowSchema,
  termMetaRowSchema,
  termRowV3Schema,
  yomitanIndexSchema,
} from "./schema";

/**
 * Streaming Yomitan ZIP parser.
 *
 * Works in the browser and in Node (JSZip accepts Blob/ArrayBuffer/Uint8Array).
 * Banks are parsed one file at a time and emitted as batches so the caller can
 * write to IndexedDB incrementally without holding every row in memory twice.
 */

export class YomitanImportError extends Error {}

export type ParsedBatch =
  | { kind: "terms"; rows: TermRecord[] }
  | { kind: "meta"; rows: TermMetaRecord[] }
  | { kind: "tags"; rows: DictionaryTag[] };

export interface ParseProgress {
  file: string;
  fileIndex: number;
  fileCount: number;
}

export interface OpenedDictionary {
  info: DictionaryInfo;
  /** Iterate all banks as batches. */
  batches(onProgress?: (p: ParseProgress) => void): AsyncGenerator<ParsedBatch>;
}

const BANK_ORDER = (name: string) => {
  const m = name.match(/_(\d+)\.json$/);
  return m ? Number(m[1]) : 0;
};

function baseName(path: string) {
  return path.split("/").pop() ?? path;
}

/** Render Yomitan structured content into plain text, preserving line breaks for block tags. */
export function structuredToText(node: StructuredContent | undefined): string {
  if (node === undefined || node === null) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(structuredToText).join("");
  const tag = typeof node.tag === "string" ? node.tag : "";
  if (tag === "br") return "\n";
  const inner = structuredToText(node.content as StructuredContent | undefined);
  if (["div", "li", "p", "tr", "ol", "ul", "details", "summary"].includes(tag)) return `${inner}\n`;
  if (tag === "td" || tag === "th") return `${inner}\t`;
  return inner;
}

export function flattenGlossary(items: readonly unknown[]): string[] {
  const out: string[] = [];
  for (const raw of items) {
    const item = raw as GlossaryItem;
    if (typeof item === "string") out.push(item);
    else if (Array.isArray(item)) {
      // Deinflection form [uninflected, rules] – not meaningful for Chinese.
      continue;
    } else if (item && typeof item === "object") {
      const t = (item as { type?: unknown }).type;
      if (t === "text") out.push(String((item as { text: unknown }).text ?? ""));
      else if (t === "structured-content")
        out.push(structuredToText((item as { content: StructuredContent }).content).trim());
      else if (t === "image") {
        const desc = (item as { description?: string; alt?: string }).description ?? (item as { alt?: string }).alt;
        if (desc) out.push(`[${desc}]`);
      }
    }
  }
  return out.map((s) => s.replace(/\r/g, "")).filter((s) => s.trim().length > 0);
}

const VI_DIACRITICS = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;

export function detectGlossLanguage(samples: string[]): GlossLanguage {
  if (samples.length === 0) return "other";
  const vi = samples.filter((s) => VI_DIACRITICS.test(s)).length;
  if (vi / samples.length > 0.3) return "vi";
  const share = (re: RegExp) => samples.filter((s) => re.test(s)).length / samples.length;
  if (share(/[\u3040-\u30ff]/) > 0.3) return "ja";
  if (share(/[\uac00-\ud7af]/) > 0.3) return "ko";
  if (share(/[\u0e00-\u0e7f]/) > 0.3) return "th";
  if (share(/[\u0400-\u04ff]/) > 0.3) return "ru";
  if (share(/[\u0600-\u06ff]/) > 0.3) return "ar";
  if (share(/[\u0900-\u097f]/) > 0.3) return "hi";
  // Monolingual Chinese dictionaries: definitions written in Han characters.
  if (share(/^[\s\p{P}\d]*\p{Script=Han}/u) > 0.6) return "zh";
  if (share(/[æøå]|\b(og|ikke|noget|nogen|eller|af|til|med|være)\b/i) > 0.25) return "da";
  if (share(/\b(ang|ng|mga|sa|na|isang|pag|ay)\b/i) > 0.3) return "tl";
  if (share(/[ãõç]|\b(uma?|não|para|algo|alguém|ser|estar)\b/i) > 0.25) return "pt";
  if (share(/[ñ¿¡]|\b(una?|algo|alguien|para|ser|estar|del)\b/i) > 0.25) return "es";
  if (share(/[äöüß]|\b(der|die|das|ein|eine|und|von|sich|etwas)\b/i) > 0.25) return "de";
  if (share(/\b(il|lo|gli|di|della|una?|qualcosa|qualcuno|essere)\b/i) > 0.25) return "it";
  if (share(/\b(yang|dan|untuk|dengan|tidak|orang|sesuatu|seseorang|kata)\b/i) > 0.2) return activeWorkspace() === "ms" ? "ms" : "id";
  if (share(/[àâçéèêëîïôûùüÿœ]|\b(le|la|les|une?|des|du)\b/i) > 0.3) return "fr";
  const latin = samples.filter((s) => /^[\x20-\x7E\s]+$/.test(s.slice(0, 80))).length;
  if (latin / samples.length > 0.5) return "en";
  return "other";
}

/**
 * Role heuristic. Single-character-only banks are "character"; titles hinting at
 * phrase tables or names are "phrase"; everything else is a word "lexicon".
 * Users can override this in the dictionary manager.
 */
export function detectRole(title: string, sampleTerms: string[]): DictionaryRole {
  const t = title.toLowerCase();
  if (/phrase|name|名/.test(t)) return "phrase";
  const han = sampleTerms.filter((s) => /\p{Script=Han}/u.test(s));
  if (han.length > 0 && han.filter((s) => [...s].length === 1).length / han.length > 0.9) return "character";
  if (/han\s*-?viet|hán việt/.test(t)) return "character";
  return "lexicon";
}

function parseTermRow(row: unknown, dictId: string, version: number): TermRecord | null {
  if (!Array.isArray(row) || row.length < 5) return null;
  if (version >= 3) {
    const parsed = termRowV3Schema.safeParse(row);
    if (!parsed.success) return null;
    const [term, reading, defTags, rules, score, glossary, sequence, termTags] = parsed.data;
    return {
      dictId,
      term,
      reading,
      readingKey: readingKey(reading.split(/[,，]/)[0] ?? reading),
      definitionTags: (defTags ?? "").split(/\s+/).filter(Boolean),
      rules: rules.split(/\s+/).filter(Boolean),
      score,
      glossary: flattenGlossary(glossary),
      sequence,
      termTags: termTags.split(/\s+/).filter(Boolean),
    };
  }
  // Format 1: [term, reading, defTags, rules, score, ...glossary]
  const [term, reading, defTags, rules, score, ...gloss] = row as unknown[];
  if (typeof term !== "string") return null;
  const r = typeof reading === "string" ? reading : "";
  return {
    dictId,
    term,
    reading: r,
    readingKey: readingKey(r),
    definitionTags: String(defTags ?? "").split(/\s+/).filter(Boolean),
    rules: String(rules ?? "").split(/\s+/).filter(Boolean),
    score: typeof score === "number" ? score : 0,
    glossary: flattenGlossary(gloss),
    sequence: 0,
    termTags: [],
  };
}

function parseMetaRow(row: unknown, dictId: string): TermMetaRecord | null {
  const parsed = termMetaRowSchema.safeParse(row);
  if (!parsed.success) return null;
  const [term, mode, data] = parsed.data;
  if (mode !== "freq" && mode !== "pitch" && mode !== "ipa") return null;
  const rec: TermMetaRecord = { dictId, term, mode, raw: data };
  if (mode === "freq") {
    // data: number | string | {value, displayValue} | {reading, frequency}
    let d: unknown = data;
    if (d && typeof d === "object" && "reading" in d && "frequency" in d) {
      rec.reading = String((d as { reading: unknown }).reading);
      d = (d as { frequency: unknown }).frequency;
    }
    if (typeof d === "number") rec.frequency = d;
    else if (typeof d === "string") {
      const n = parseFloat(d);
      if (!Number.isNaN(n)) rec.frequency = n;
      rec.displayValue = d;
    } else if (d && typeof d === "object" && "value" in d) {
      const v = (d as { value: unknown; displayValue?: unknown }).value;
      if (typeof v === "number") rec.frequency = v;
      const dv = (d as { displayValue?: unknown }).displayValue;
      if (typeof dv === "string") rec.displayValue = dv;
    }
  }
  return rec;
}

const BATCH_SIZE = 5000;

/** Open a Yomitan dictionary ZIP and read its metadata. Banks are parsed lazily by `batches()`. */
export async function openYomitanZip(
  data: Blob | ArrayBuffer | Uint8Array,
  opts: { priority?: number } = {},
): Promise<OpenedDictionary> {
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(data);
  } catch {
    throw new YomitanImportError(L("Không đọc được file ZIP (not a valid ZIP archive).", "Not a valid ZIP archive."));
  }

  const files = Object.values(zip.files).filter((f) => !f.dir);
  const indexFile = files.find((f) => baseName(f.name) === "index.json");
  if (!indexFile) throw new YomitanImportError(L("Thiếu index.json — not a Yomitan dictionary.", "Missing index.json: not a Yomitan dictionary."));

  let indexJson: unknown;
  try {
    indexJson = JSON.parse(await indexFile.async("string"));
  } catch {
    throw new YomitanImportError("index.json is not valid JSON.");
  }
  const idx = yomitanIndexSchema.safeParse(indexJson);
  if (!idx.success) throw new YomitanImportError("index.json is missing a title.");
  const index = idx.data;
  const version = index.format ?? index.version ?? 3;
  const dictId = `${index.title}::${index.revision}`;

  const byPrefix = (prefix: string) =>
    files
      .filter((f) => baseName(f.name).startsWith(prefix) && f.name.endsWith(".json"))
      .sort((a, b) => BANK_ORDER(a.name) - BANK_ORDER(b.name));
  const termBanks = byPrefix("term_bank_");
  const metaBanks = byPrefix("term_meta_bank_");
  const tagBanks = byPrefix("tag_bank_");
  if (termBanks.length === 0 && metaBanks.length === 0)
    throw new YomitanImportError("Dictionary has no term_bank_*.json or term_meta_bank_*.json files.");

  // Sample the first bank for role / language detection.
  let sampleTerms: string[] = [];
  let sampleGloss: string[] = [];
  if (termBanks[0]) {
    const text = await termBanks[0].async("string");
    const rows = JSON.parse(text) as unknown[];
    const step = Math.max(1, Math.floor(rows.length / 200));
    for (let i = 0; i < rows.length; i += step) {
      const r = parseTermRow(rows[i], dictId, version);
      if (r) {
        sampleTerms.push(r.term);
        sampleGloss.push(...r.glossary.slice(0, 1));
      }
    }
  }

  const info: DictionaryInfo = {
    id: dictId,
    title: index.title,
    revision: index.revision,
    format: version,
    author: index.author,
    description: index.description,
    attribution: index.attribution,
    sourceLanguage: index.sourceLanguage,
    targetLanguage: index.targetLanguage,
    role: detectRole(index.title, sampleTerms),
    glossLanguage: detectGlossLanguage(sampleGloss),
    priority: opts.priority ?? 100,
    enabled: true,
    termCount: 0,
    metaCount: 0,
    tagCount: 0,
    importedAt: new Date().toISOString(),
  };
  sampleTerms = [];
  sampleGloss = [];

  const all = [...tagBanks, ...termBanks, ...metaBanks];

  async function* batches(onProgress?: (p: ParseProgress) => void): AsyncGenerator<ParsedBatch> {
    for (let fi = 0; fi < all.length; fi++) {
      const file = all[fi];
      onProgress?.({ file: baseName(file.name), fileIndex: fi, fileCount: all.length });
      let rows: unknown;
      try {
        rows = JSON.parse(await file.async("string"));
      } catch {
        throw new YomitanImportError(`${baseName(file.name)} is not valid JSON.`);
      }
      if (!Array.isArray(rows)) throw new YomitanImportError(`${baseName(file.name)} must be a JSON array.`);
      const name = baseName(file.name);
      if (name.startsWith("tag_bank_")) {
        const out: DictionaryTag[] = [];
        for (const row of rows) {
          const p = tagRowSchema.safeParse(row);
          if (p.success) {
            const [tname, category, order, notes, score] = p.data;
            out.push({ dictId, name: tname, category, order, notes, score });
          }
        }
        if (out.length) yield { kind: "tags", rows: out };
      } else if (name.startsWith("term_bank_")) {
        let buf: TermRecord[] = [];
        for (const row of rows) {
          const r = parseTermRow(row, dictId, version);
          if (r) buf.push(r);
          if (buf.length >= BATCH_SIZE) {
            yield { kind: "terms", rows: buf };
            buf = [];
          }
        }
        if (buf.length) yield { kind: "terms", rows: buf };
      } else {
        let buf: TermMetaRecord[] = [];
        for (const row of rows) {
          const r = parseMetaRow(row, dictId);
          if (r) buf.push(r);
          if (buf.length >= BATCH_SIZE) {
            yield { kind: "meta", rows: buf };
            buf = [];
          }
        }
        if (buf.length) yield { kind: "meta", rows: buf };
      }
    }
  }

  return { info, batches };
}
