#!/usr/bin/env node
/**
 * Japanese app: compiles Yomitan archives (Jitendex for English, wty Wiktionary dictionaries for the
 * other languages) into the shard layout the lookup engine reads, one dictionary per workspace:
 *
 *   GAIA_OUT=../gaia-japanese-studio node scripts/build-ja-yomitan.mjs --ws vi \
 *     --main wty-ja-vi.zip --gloss wty-ja-vi-gloss.zip [--extra wty-ja-yue-gloss.zip --extra-lang yue]
 *
 * Output: public/dictionaries/ja-<ws>-yomitan/ (manifest.json, shard_XX.json, search_XX.json)
 *
 *  - Readings, JLPT level, frequency and part of speech come from ja-en-core (JMdict), which must be
 *    built first (scripts/build-ja-data.mjs).
 *  - Sources in order: the main archive, the -gloss archive, an optional extra archive (Cantonese in
 *    the Chinese workspace), then JMdict English as a stand-in for common words the native
 *    dictionaries lack (shown auto-translated in the app, like the Chinese app's CC-CEDICT fallback).
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";

const args = {};
for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
const WS = args.ws;
if (!WS || !args.main) {
  console.error("usage: build-ja-yomitan.mjs --ws en|vi|zh|ko|fr|de|it --main <archive> [--gloss <archive>] [--extra <archive> --extra-lang <lang>]");
  process.exit(1);
}
const OUT_ROOT = path.resolve(process.env.GAIA_OUT ?? ".");
const ID = `ja-${WS}-yomitan`;
const OUT = path.join(OUT_ROOT, "public/dictionaries", ID);
const CORE = path.join(OUT_ROOT, "public/dictionaries/ja-en-core");
const SHARDS = 64;
const SEARCH_SHARDS = 32;
const MAX_DEFS = 8;
const LANG_TITLE = { en: "English", vi: "Tiếng Việt", zh: "中文", ko: "한국어", fr: "Français", de: "Deutsch", it: "Italiano", yue: "粵語" };

// ------------------------------------------------------------------ archives
async function readBank(src) {
  if (!src) return null;
  const zip = await JSZip.loadAsync(fs.readFileSync(src));
  const names = Object.keys(zip.files).filter((n) => /term_bank_\d+\.json$/.test(n));
  names.sort((a, b) => Number(a.match(/(\d+)\.json$/)[1]) - Number(b.match(/(\d+)\.json$/)[1]));
  const rows = [];
  for (const n of names) for (const r of JSON.parse(await zip.file(n).async("string"))) rows.push(r);
  const idx = zip.file(/index\.json$/)[0];
  const index = idx ? JSON.parse(await idx.async("string")) : {};
  return { rows, index };
}

// ------------------------------------------------------------------ structured content → text
const SKIP = new Set(["backlink", "preamble", "related-words", "extra-info", "example-sentence", "examples", "details-entry-examples", "Etymology-content", "attribution", "forms", "xref", "antonym", "notes"]);
function find(node, pred, out = [], shallow = false) {
  if (Array.isArray(node)) node.forEach((n) => find(n, pred, out, shallow));
  else if (node && typeof node === "object") {
    if (pred(node)) {
      out.push(node);
      if (shallow) return out;
    }
    find(node.content, pred, out, shallow);
  }
  return out;
}
function text(node) {
  if (node == null) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(text).join("");
  if (typeof node === "object") {
    if (node.tag === "br") return "\n";
    if (node.tag === "rt" || node.tag === "details" || node.tag === "summary") return "";
    if (SKIP.has(node.data?.content)) return "";
    if (node.tag === "ol" || node.tag === "ul")
      return ` ${find(node.content, (x) => x.tag === "li", [], true)
        .map((li) => text(li.content).trim())
        .filter(Boolean)
        .join("; ")}`;
    return text(node.content);
  }
  return String(node);
}
const tidy = (s) =>
  s
    .replace(/[ \t　]+/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\s+([,;:.。、])/g, "$1")
    .replace(/[。.]$/, "")
    .trim();

/** Jitendex: one line per sense ("(noun) Black Africa"). */
function jitendexDefs(glossary) {
  const out = [];
  for (const g of glossary) {
    if (typeof g === "string") {
      out.push(tidy(g));
      continue;
    }
    const root = g?.type === "structured-content" ? g.content : g;
    for (const grp of find(root, (x) => x.data?.content === "sense-group", [], true)) {
      const pos = find(grp.content, (x) => x.data?.content === "part-of-speech-info").map((x) => text(x.content).trim()).filter(Boolean);
      for (const sense of find(grp.content, (x) => x.data?.content === "sense", [], true)) {
        const items = find(sense.content, (x) => x.data?.content === "glossary", [], true).flatMap((ul) => find(ul.content, (x) => x.tag === "li").map((li) => tidy(text(li.content))));
        const line = items.filter(Boolean).slice(0, 5).join("; ");
        if (line) out.push(pos.length && !out.length ? `(${pos.slice(0, 2).join(", ")}) ${line}` : line);
      }
    }
  }
  return [...new Set(out.filter(Boolean))];
}
/** wty main archive: the top-level sense list (ol.glosses > li). */
function wtyDefs(glossary) {
  const out = [];
  for (const g of glossary) {
    if (typeof g === "string") {
      out.push(tidy(g));
      continue;
    }
    const root = g?.type === "structured-content" ? g.content : g;
    for (const ol of find(root, (x) => x.data?.content === "glosses", [], true))
      for (const li of find(ol.content, (x) => x.tag === "li", [], true)) out.push(tidy(text(li.content)));
  }
  return [...new Set(out.filter((d) => d && !/^\(?\s*\)?$/.test(d)))];
}
/** wty -gloss archive: "(sense label) item, item". */
function wtyGlossDefs(glossary, sep) {
  const out = [];
  for (const g of glossary) {
    if (typeof g === "string") {
      if (tidy(g)) out.push(tidy(g));
      continue;
    }
    const root = g?.type === "structured-content" ? g.content : g;
    const label = find(root, (x) => x.data?.content === "sense-label").map((x) => tidy(text(x.content)).replace(/\s*語義\d+$/, "")).find(Boolean);
    const items = find(root, (x) => x.data?.content === "glossary").flatMap((ul) => find(ul.content, (x) => x.tag === "li").map((li) => tidy(text(li.content))));
    if (items.length) out.push(`${label ? `(${label}) ` : ""}${[...new Set(items)].join(sep)}`);
  }
  return out;
}

// ------------------------------------------------------------------ JMdict meta (readings, levels)
const coreManifest = JSON.parse(fs.readFileSync(path.join(CORE, "manifest.json"), "utf8"));
const core = new Map();
for (const f of coreManifest.files) {
  const s = JSON.parse(fs.readFileSync(path.join(CORE, f.name), "utf8"));
  for (const [t, v] of Object.entries(s.terms)) core.set(t, v);
}
const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const KANA_ONLY = /^[\p{Script=Hiragana}\p{Script=Katakana}ー・]+$/u;
// JMdict's commonest reading wins (冬 → ふゆ, not the on-reading とう a single-kanji entry may carry).
const readingOf = (term, given) => {
  const c = core.get(term);
  if (c?.r?.[0]?.[1]) return c.r[0][1];
  if (given) return toHira(given);
  return KANA_ONLY.test(term) ? toHira(term) : "";
};

// ------------------------------------------------------------------ collect
const sources = [];
/** term → { reading, perSource: Map<srcIdx, defs[]>, rank } */
const terms = new Map();
const add = (src, term, reading, defs) => {
  if (!term || !defs.length || [...term].length > 16) return;
  let e = terms.get(term);
  if (!e) terms.set(term, (e = { reading: "", per: new Map() }));
  if (!e.reading && reading) e.reading = reading;
  const list = e.per.get(src) ?? [];
  for (const d of defs) if (!list.includes(d)) list.push(d);
  e.per.set(src, list);
};

const LANG = WS;
const sep = LANG === "zh" || LANG === "yue" ? "、" : ", ";
const main = await readBank(args.main);
const isJitendex = /jitendex/i.test(main.index.title ?? args.main);
sources.push({ id: isJitendex ? "jitendex" : `wty-ja-${LANG}`, title: main.index.title ?? `wty-ja-${LANG}`, role: "lexicon", glossLanguage: LANG, lang: LANG, license: isJitendex ? "CC BY-SA 4.0 (Jitendex, JMdict/EDRDG)" : "CC BY-SA 4.0 (Wiktionary, via kaikki.org / wty)", isFallbackEnglish: false });
for (const r of main.rows) add(0, r[0], readingOf(r[0], r[1]), isJitendex ? jitendexDefs(r[5]) : wtyDefs(r[5]));

if (args.gloss) {
  const g = await readBank(args.gloss);
  sources.push({ id: `wty-ja-${LANG}-gloss`, title: g.index.title ?? `wty-ja-${LANG}-gloss`, role: "lexicon", glossLanguage: LANG, lang: LANG, license: "CC BY-SA 4.0 (Wiktionary, via kaikki.org / wty)", isFallbackEnglish: false });
  for (const r of g.rows) add(sources.length - 1, r[0], readingOf(r[0], r[1]), wtyGlossDefs(r[5], sep));
}
if (args.extra) {
  const x = await readBank(args.extra);
  const xl = args["extra-lang"] ?? "other";
  // GlossLanguage has no "yue": Cantonese senses are tagged as Chinese-script text.
  sources.push({ id: `wty-ja-${xl}-gloss`, title: `${x.index.title ?? xl} (${LANG_TITLE[xl] ?? xl})`, role: "lexicon", glossLanguage: xl === "yue" ? "zh" : xl, lang: xl, license: "CC BY-SA 4.0 (Wiktionary, via kaikki.org / wty)", isFallbackEnglish: false });
  for (const r of x.rows) add(sources.length - 1, r[0], readingOf(r[0], r[1]), wtyGlossDefs(r[5], "、"));
}
const native = terms.size;
// English stand-in for common words (JLPT or frequent) with no native entry.
if (LANG !== "en") {
  const fb = sources.length;
  sources.push({ id: "jmdict-en", title: "JMdict (English)", role: "lexicon", glossLanguage: "en", lang: "en", license: "CC BY-SA 4.0, EDRDG", isFallbackEnglish: true });
  for (const [t, c] of core) {
    if (terms.has(t)) continue;
    if (!c.m?.h && !(c.m?.f < 30000)) continue;
    add(fb, t, c.r[0][1], [c.r[0][2]]);
  }
}

// ------------------------------------------------------------------ shards + search
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/^to /, "");
const STOP = new Set("a an the of to in on at for by and or as is be with from that this it sb sth one le la les un une des de du et en au pour par sur der die das den dem ein eine und oder zu von mit il lo gli di da con per che una uno del cua va la mot nhung cac".split(" "));
const search = Array.from({ length: SEARCH_SHARDS }, () => Object.create(null));
const addSearch = (key, term, rank) => {
  key = norm(key);
  if (!key || [...key].length < 2 || key.length > 40 || STOP.has(key)) return;
  const s = search[(key.codePointAt(0) ?? 0) % SEARCH_SHARDS];
  (s[key] ??= []).push([term, rank]);
};
const shards = Array.from({ length: SHARDS }, (_, i) => ({ v: 1, shard: i, terms: {}, aliases: {} }));
let rows = 0;
for (const [t, e] of terms) {
  const c = core.get(t);
  const r = [];
  for (const [src, defs] of [...e.per].sort((a, b) => a[0] - b[0])) {
    r.push([src, e.reading || c?.r?.[0]?.[1] || "", defs.slice(0, MAX_DEFS).join("\n")]);
    rows++;
  }
  const m = c?.m ? { ...c.m } : { p: ["n"] };
  shards[(t.codePointAt(0) ?? 0) % SHARDS].terms[t] = { r, m };
  const rank = m.f ?? 50000;
  if (e.reading) addSearch(e.reading, t, rank);
  // Reverse search by the first native gloss ("ăn" → 食べる); Latin-script glosses only split on words.
  const first = (e.per.get(0) ?? e.per.values().next().value ?? [])[0] ?? "";
  for (const piece of first.replace(/\([^)]*\)/g, " ").split(/[;,、；，]/).slice(0, 3)) addSearch(piece, t, rank + 1);
}
for (const s of search) for (const k of Object.keys(s)) s[k] = [...new Map(s[k].sort((a, b) => a[1] - b[1]).map(([t]) => [t, 1])).keys()].slice(0, 12);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = shards.map((s, i) => {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: body.length, terms: Object.keys(s.terms).length, sha1: createHash("sha1").update(body).digest("hex").slice(0, 12) };
});
const searchFiles = search.map((s, i) => {
  const name = `search_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: body.length, keys: Object.keys(s).length };
});
const version = createHash("sha1").update(files.map((f) => f.sha1).join("")).digest("hex").slice(0, 10);
const title = isJitendex ? "Jitendex (English)" : `Wiktionary 日本語 → ${LANG_TITLE[LANG] ?? LANG}`;
fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(
    {
      id: ID,
      title,
      version,
      builtAt: new Date().toISOString().slice(0, 10),
      shardCount: SHARDS,
      shardKey: "codePointAt(0) % shardCount",
      searchShardCount: SEARCH_SHARDS,
      source: {
        title,
        author: isJitendex ? "Stephen Kraus (Jitendex), EDRDG (JMdict)" : "Wiktionary contributors, via kaikki.org and wty",
        attribution: isJitendex
          ? "Jitendex (jitendex.org), CC BY-SA 4.0, built on JMdict by the Electronic Dictionary Research and Development Group."
          : "Wiktionary (CC BY-SA 4.0), extracted by kaikki.org and converted by wiktionary-to-yomitan (wty). English stand-in: JMdict (EDRDG, CC BY-SA 4.0).",
        url: isJitendex ? "https://jitendex.org" : "https://github.com/yomidevs/wiktionary-to-yomitan",
      },
      sources,
      counts: { terms: terms.size, native, rows, perSource: Object.fromEntries(sources.map((s, i) => [s.id, [...terms.values()].filter((e) => e.per.has(i)).length])) },
      files,
      searchFiles,
    },
    null,
    2,
  ),
);
console.log(ID, { terms: terms.size, native, rows }, "bytes", files.reduce((a, f) => a + f.bytes, 0));
