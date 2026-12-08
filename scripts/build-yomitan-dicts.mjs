#!/usr/bin/env node
/**
 * Compiles the wty (Wiktionary → Yomitan) Chinese → Japanese / Korean / French / Thai / Indonesian / Malay / German / Italian / Russian /
 * Arabic / Spanish / Portuguese / Hindi / Chinese (monolingual) / Danish / Tagalog archives into the
 * same shard layout as zh-vi-core and zh-en-yomitan, so one lookup engine reads every workspace.
 *
 *   node scripts/build-yomitan-dicts.mjs --lang ja --main <wty-zh-ja.zip|dir> [--gloss <wty-zh-ja-gloss>] [--ipa <wty-zh-ja-ipa>]
 *
 * Output: public/dictionaries/zh-<lang>-yomitan/ (manifest.json, shard_XX.json, search_XX.json, t2s-chars.json)
 *
 *  - Headwords: wty lists Simplified and Traditional forms as separate entries; both are folded onto
 *    the Simplified headword (Traditional → Simplified from the bundled CC-CEDICT build) and the
 *    Traditional form is kept as an alias + m.t.
 *  - Readings: CC-CEDICT pinyin when the word is there (wty main banks carry none), else the
 *    Wiktionary pinyin from the -ipa meta bank, else pinyin-pro.
 *  - Glosses: the numbered sense list of each entry, flattened to plain text (etymology, examples,
 *    related words and backlinks dropped; topic tags kept as "(anat)" style prefixes). The -gloss
 *    archive's short translations are added as a second source.
 *  - Coverage: common words (HSK or frequency rank < 30k) missing from Wiktionary fall back to their
 *    CC-CEDICT English senses as a third source, so the panel is never empty for core vocabulary.
 *  - HSK / part of speech / frequency come from zh-vi-core, keyed by the Simplified headword.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { pinyin as pinyinPro } from "pinyin-pro";

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .reduce(
      (acc, a, i, all) =>
        a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc,
      [],
    ),
);
const LANG = args.lang;
// Russian, Arabic, Spanish and Hindi have only the -gloss archive: --main is optional when --gloss is given.
if (
  ![
    "ja",
    "ko",
    "fr",
    "th",
    "id",
    "ms",
    "de",
    "it",
    "ru",
    "ar",
    "es",
    "pt",
    "hi",
    "zh",
    "da",
    "tl",
  ].includes(LANG) ||
  !(args.main || args.gloss)
) {
  console.error(
    "usage: build-yomitan-dicts.mjs --lang ja|ko|fr|th|id|ms|de|it|ru|ar|es|pt|hi|zh|da|tl --main <archive> [--gloss <archive>] [--ipa <archive>]",
  );
  process.exit(1);
}
const ID = `zh-${LANG}-yomitan`;
const OUT = path.resolve(args.out ?? `public/dictionaries/${ID}`);
const CORE = path.resolve("public/dictionaries/zh-vi-core");
const CEDICT = path.resolve("public/dictionaries/zh-en-yomitan");
const SHARDS = LANG === "ru" || LANG === "zh" ? 128 : 64; // Russian is ~6× larger: keep each shard small
const SEARCH_SHARDS = LANG === "ru" || LANG === "zh" ? 64 : 32;
const HAN = /\p{Script=Han}/u;
const LANG_NAME = {
  ja: "日本語",
  ko: "한국어",
  fr: "français",
  th: "ไทย",
  id: "Indonesia",
  ms: "Melayu",
  de: "Deutsch",
  it: "italiano",
  ru: "русский",
  ar: "العربية",
  es: "español",
  pt: "português",
  hi: "हिन्दी",
  zh: "中文",
  da: "dansk",
  tl: "Tagalog",
}[LANG];
/** Alphabetic glosses: index single words too (French, Indonesian, Malay, German, Italian, Russian, Arabic, Spanish, Portuguese, Hindi). */
const LATIN = [
  "fr",
  "id",
  "ms",
  "de",
  "it",
  "ru",
  "ar",
  "es",
  "pt",
  "hi",
  "da",
  "tl",
].includes(LANG);

async function readBanks(src) {
  if (!src) return { index: {}, terms: [], tags: [], meta: [] };
  const files = new Map();
  if (fs.statSync(src).isDirectory()) {
    for (const n of fs.readdirSync(src))
      if (n.endsWith(".json"))
        files.set(n, () => fs.readFileSync(path.join(src, n), "utf8"));
  } else {
    const zip = await JSZip.loadAsync(fs.readFileSync(src));
    for (const n of Object.keys(zip.files))
      if (n.endsWith(".json"))
        files.set(path.basename(n), () => zip.file(n).async("string"));
  }
  const bank = async (re) => {
    const names = [...files.keys()]
      .filter((n) => re.test(n))
      .sort(
        (a, b) =>
          Number(a.match(/(\d+)\.json$/)[1]) -
          Number(b.match(/(\d+)\.json$/)[1]),
      );
    const rows = [];
    for (const n of names)
      for (const r of JSON.parse(await files.get(n)())) rows.push(r);
    return rows;
  };
  const index = files.has("index.json")
    ? JSON.parse(await files.get("index.json")())
    : {};
  return {
    index,
    terms: await bank(/^term_bank_\d+\.json$/),
    tags: await bank(/^tag_bank_\d+\.json$/),
    meta: await bank(/^term_meta_bank_\d+\.json$/),
  };
}

// ------------------------------------------------------------------ structured content → text
const SKIP = new Set([
  "backlink",
  "preamble",
  "related-words",
  "extra-info",
  "example-sentence",
  "details-entry-examples",
  "Etymology-content",
]);
function text(node) {
  if (node == null) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(text).join("");
  if (typeof node === "object") {
    if (node.tag === "br") return "\n";
    if (node.tag === "rt" || node.tag === "details" || node.tag === "summary")
      return "";
    if (SKIP.has(node.data?.content)) return "";
    if (node.data?.content === "tags") {
      const t = find(node.content, (x) => x.data?.content === "tag")
        .map((x) => text(x.content).trim())
        .filter(Boolean);
      return t.length ? `(${t.join(", ")}) ` : "";
    }
    if (node.tag === "ol" || node.tag === "ul")
      return ` ${find(node.content, (x) => x.tag === "li", [], true)
        .map((li) => text(li.content).trim())
        .filter(Boolean)
        .join("; ")}`;
    return text(node.content);
  }
  return String(node);
}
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
const tidy = (s) =>
  s
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\s+([,;:.。、])/g, "$1")
    .replace(/\^/g, "")
    .replace(/[。.]$/, "")
    .trim();
const JUNK = /HSK|^\*|^Étymologie manquante|^\(?\s*\)?$/;

/**
 * German Wiktionary character entries arrive as raw wikitext ("==== Herkunft ====", ": …" lines):
 * keep only the meaning lines ("Allgemeine Bedeutung:", "Bedeutungen:").
 */
function wikitextMeaning(d) {
  if (!/====|\n:/.test(d)) return [d];
  const out = [];
  let on = false;
  for (const line of d.split("\n")) {
    if (/^=+/.test(line.trim()) || /^[^:].*:$/.test(line.trim()))
      on = /Bedeutung/i.test(line);
    else if (on && /^:\s*\S/.test(line))
      out.push(line.replace(/^:\s*(\[\d+\]\s*)?/, "").trim());
  }
  return out;
}

/** French Wiktionary writes some senses as "* (Calligraphie) …" bullets: keep them, but not pronunciation tables. */
const unbullet = (d) =>
  /Pinyin|Jyutping|Zhuyin|mandarin\s/.test(d)
    ? d
    : d.replace(/^\*+\s+(?=\S)/, "");
/** Main wty entry: the top-level sense list (ol.glosses > li). */
function mainDefs(glossary) {
  const defs = [];
  for (const g of glossary) {
    if (typeof g === "string") {
      defs.push(tidy(g));
      continue;
    }
    const root = g?.type === "structured-content" ? g.content : g;
    for (const ol of find(
      root,
      (x) => x.data?.content === "glosses",
      [],
      true,
    )) {
      for (const li of find(ol.content, (x) => x.tag === "li", [], true))
        for (const d of wikitextMeaning(text(li.content)))
          defs.push(tidy(unbullet(d)));
    }
  }
  return [...new Set(defs.filter((d) => d && !JUNK.test(d)))];
}
/** -gloss entry: "(sense label) item, item". */
function glossDefs(glossary) {
  const out = [];
  // Plain-string glosses (wty-zh-ru-gloss): one short translation per string.
  const plain = glossary
    .filter((g) => typeof g === "string")
    .map((g) => tidy(g))
    .filter(Boolean);
  if (plain.length) out.push(plain.join(", "));
  for (const g of glossary) {
    if (typeof g === "string") continue;
    const root = g?.type === "structured-content" ? g.content : g;
    const items = find(root, (x) => x.data?.content === "glossary").flatMap(
      (ul) =>
        find(ul.content, (x) => x.tag === "li").map((li) =>
          tidy(text(li.content)),
        ),
    );
    if (items.length) out.push(items.join(LANG === "ja" ? "、" : ", "));
  }
  return out;
}

// ------------------------------------------------------------------ CC-CEDICT helpers (readings, Trad → Simp, English fallback)
const cedict = new Map();
const cedictAlias = new Map();
const em = JSON.parse(
  fs.readFileSync(path.join(CEDICT, "manifest.json"), "utf8"),
);
for (const f of em.files) {
  const sh = JSON.parse(fs.readFileSync(path.join(CEDICT, f.name), "utf8"));
  for (const [t, v] of Object.entries(sh.terms)) cedict.set(t, v);
  for (const [a, s] of Object.entries(sh.aliases)) cedictAlias.set(a, s);
}
const t2s = JSON.parse(
  fs.readFileSync(path.join(CEDICT, "t2s-chars.json"), "utf8"),
);
const toSimp = (w) => {
  if (cedict.has(w)) return w;
  if (cedictAlias.has(w)) return cedictAlias.get(w);
  const conv = [...w].map((c) => t2s[c] ?? c).join("");
  return conv;
};
const coreMeta = new Map();
const cm = JSON.parse(
  fs.readFileSync(path.join(CORE, "manifest.json"), "utf8"),
);
for (const f of cm.files) {
  const sh = JSON.parse(fs.readFileSync(path.join(CORE, f.name), "utf8"));
  for (const [t, v] of Object.entries(sh.terms)) if (v.m) coreMeta.set(t, v.m);
}

const plainOf = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ü/g, "v").toLowerCase();
const MARKS = { "̄": 1, "́": 2, "̌": 3, "̀": 4 };
const numericPinyin = (spaced) =>
  spaced
    .split(" ")
    .map((s) => {
      const d = s.normalize("NFD");
      let tone = 5;
      for (const ch of d) if (MARKS[ch]) tone = MARKS[ch];
      const base = d.replace(/[̀-ͯ]/g, "").replace(/ü/g, "v").toLowerCase();
      return /^[a-zv]+$/.test(base) ? `${base}${tone}` : s;
    })
    .join(" ");

// ------------------------------------------------------------------ build
const main = await readBanks(args.main);
const gloss = await readBanks(args.gloss);
const ipa = await readBanks(args.ipa);
console.log(
  ID,
  "main",
  main.terms.length,
  "gloss",
  gloss.terms.length,
  "ipa",
  ipa.meta.length,
);

/** Wiktionary pinyin (tone-marked latin, zh_pron) per headword. */
const ipaPinyin = new Map();
for (const m of ipa.meta) {
  if (m[1] !== "ipa") continue;
  const t = (m[2]?.transcriptions ?? []).find(
    (x) =>
      (x.tags ?? []).includes("zh_pron") &&
      /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(x.ipa) &&
      /^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü' ]+$/.test(x.ipa),
  );
  if (t && !ipaPinyin.has(m[0])) ipaPinyin.set(m[0], t.ipa);
}
const glossReading = new Map();
for (const r of gloss.terms)
  if (r[1] && !glossReading.has(r[0])) glossReading.set(r[0], r[1]);

const readingOf = (simp, expr) => {
  const c = cedict.get(simp);
  if (c?.r?.length)
    return (c.r.find((x) => x[1] === x[1].toLowerCase()) ?? c.r[0])[1];
  const w =
    ipaPinyin.get(expr) ??
    ipaPinyin.get(simp) ??
    glossReading.get(expr) ??
    glossReading.get(simp);
  const syl = pinyinPro(simp, { type: "array", toneType: "symbol" });
  if (
    w &&
    plainOf(w).replace(/[^a-z]/g, "") ===
      plainOf(syl.join("")).replace(/[^a-z]/g, "")
  )
    return syl.join(" ") === w
      ? w
      : syl.join(" ").length
        ? alignTones(w, syl)
        : w;
  return syl.join(" ");
};
/** Use pinyin-pro's syllable boundaries with Wiktionary's tones ("nǐhǎo" + [nǐ, hǎo]). */
function alignTones(w, syl) {
  const chars = [...w.replace(/[' ]/g, "")];
  const out = [];
  let i = 0;
  for (const s of syl) {
    const n = [...plainOf(s).replace(/v/g, "u")].length;
    out.push(chars.slice(i, i + n).join(""));
    i += n;
  }
  return out.join(" ");
}

const tagNames = new Map(main.tags.map((t) => [t[0], t[3] || t[0]]));
/** simp -> { rows: Map(source -> defs[]), trad:Set, pos:Set, expr } */
const terms = new Map();
const aliases = new Map();
/** Thai Wiktionary leaves some senses untranslated (English): keep only lines with Thai script. */
const SCRIPT = {
  th: /\p{Script=Thai}/u,
  ar: /\p{Script=Arabic}/u,
  hi: /\p{Script=Devanagari}/u,
  zh: HAN,
}[LANG];
/** Thai / Arabic / Hindi / Chinese glosses: keep lines in that script (Arabic presentation forms folded to plain letters; Chinese definitions shown in Simplified). */
const nativeOnly = (defs) =>
  SCRIPT
    ? defs
        .map((d) =>
          LANG === "ar"
            ? d.normalize("NFKC")
            : LANG === "zh"
              ? [...d].map((c) => t2s[c] ?? c).join("")
              : d,
        )
        .filter((d) => SCRIPT.test(d))
    : defs;
const add = (expr, src, defs0, pos) => {
  const defs = nativeOnly(defs0);
  if (!defs.length || !HAN.test(expr)) return;
  const simp = toSimp(expr);
  let e = terms.get(simp);
  if (!e)
    terms.set(
      simp,
      (e = { rows: new Map(), trad: new Set(), pos: new Set(), expr }),
    );
  if (expr !== simp) {
    e.trad.add(expr);
    aliases.set(expr, simp);
  }
  const list = e.rows.get(src) ?? [];
  for (const d of defs) if (!list.includes(d)) list.push(d);
  e.rows.set(src, list);
  for (const p of pos)
    if (p && p !== "non-lemma") e.pos.add(tagNames.get(p) ?? p);
};
for (const r of main.terms)
  add(r[0], 0, mainDefs(r[5]), String(r[2] ?? "").split(/\s+/));
for (const r of gloss.terms) add(r[0], 1, glossDefs(r[5]), []);
// Form-of rows ("alternative", "Simplified-Chinese", "redirected from …") carry [target, tags] instead of senses:
// index them as aliases of their target so every headword of the archive resolves.
let formOf = 0;
// A few passes so chains resolve (早儿 → 早兒 → 早).
for (let pass = 0, before = -1; pass < 4 && before !== formOf; pass++) {
  before = formOf;
  for (const r of [...main.terms, ...gloss.terms]) {
    if (terms.has(toSimp(r[0])) || aliases.has(r[0]) || !HAN.test(r[0]))
      continue;
    const target = (r[5] ?? []).find(
      (g) => Array.isArray(g) && typeof g[0] === "string" && HAN.test(g[0]),
    )?.[0];
    if (!target) continue;
    const to = terms.has(target)
      ? target
      : (aliases.get(target) ?? toSimp(target));
    if (!terms.has(to)) continue;
    aliases.set(r[0], to);
    const s = toSimp(r[0]);
    if (s !== r[0] && !terms.has(s) && !aliases.has(s)) aliases.set(s, to);
    formOf++;
  }
}
console.log("form-of aliases", formOf);
const native = terms.size;
// English fallback for common words Wiktionary doesn't cover.
let fallback = 0;
for (const [simp, v] of cedict) {
  if (terms.has(simp)) continue;
  const m = coreMeta.get(simp);
  const f = v.m?.f ?? m?.f;
  if (!(m?.h || v.m?.h || (f && f < 30000))) continue;
  terms.set(simp, {
    rows: new Map([[2, v.r.flatMap((x) => x[2].split("\n")).slice(0, 8)]]),
    trad: new Set(v.m?.t ? v.m.t.split("|") : []),
    pos: new Set(),
    expr: simp,
    reading: (v.r.find((x) => x[1] === x[1].toLowerCase()) ?? v.r[0])[1],
  });
  fallback++;
}
for (const [t] of aliases) if (terms.has(t)) aliases.delete(t);
console.log(
  "terms",
  terms.size,
  "native",
  native,
  "english fallback",
  fallback,
  "aliases",
  aliases.size,
);

const shardOf = (t, n) => (t.codePointAt(0) ?? 0) % n;
const shards = Array.from({ length: SHARDS }, (_, i) => ({
  v: 1,
  shard: i,
  terms: {},
  aliases: {},
}));
const search = Array.from({ length: SEARCH_SHARDS }, () => ({}));
// Search keys drop Latin accents and Arabic short vowels (tashkeel, tatweel), so "cafe" finds café and سائق finds سَائِق.
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .toLowerCase()
    .trim();
const addSearch = (key, term, rank) => {
  if (!key || [...key].length < 2) return;
  const s = search[shardOf(key, SEARCH_SHARDS)];
  (s[key] ??= []).push([term, rank]);
};
const STOP = new Set(
  "a an the of to in on at for by and or as is be with from that this it its sb sth one used also see variant old form le la les un une des de du et en au aux pour par sur dans qui que se ne pas est yang dan di ke dari untuk dengan atau ini itu sebuah suatu satu adalah oleh pada dalam bagi akan tidak juga der die das den dem des ein eine einer eines und oder zu von mit auf fur sich etwas jemand il lo gli le di da con per su che una uno del della qualcosa qualcuno и в во на с со к по из от для что как не это или кто-то что-то el los las del al por para con una uno unos unas algo alguien o os as do da dos das em no na nos nas um uma com algo alguém من في على إلى عن مع أو هذا هذه شيء का की के में से और या को पर एक है en et af til i på for med som er at noget nogen eller ang mga ng sa na ay at para isang ito iyan".split(
    " ",
  ),
);
let withHsk = 0;
let withFreq = 0;
for (const [simp, e] of [...terms.entries()].sort((a, b) =>
  a[0] < b[0] ? -1 : 1,
)) {
  const c = cedict.get(simp);
  const core = coreMeta.get(simp);
  const m = {};
  const h = core?.h ?? c?.m?.h;
  if (h) m.h = h;
  if (core?.p) m.p = core.p;
  const f = core?.f ?? c?.m?.f;
  if (f) m.f = f;
  const trad = new Set([...e.trad, ...(c?.m?.t ? c.m.t.split("|") : [])]);
  trad.delete(simp);
  if (trad.size) m.t = [...trad].join("|");
  if (e.pos.size) m.g = [...e.pos].slice(0, 4);
  if (m.h) withHsk++;
  if (m.f) withFreq++;
  const reading = e.reading ?? readingOf(simp, e.expr);
  const r = [...e.rows.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([src, defs]) => [src, reading, defs.slice(0, 12).join("\n")]);
  shards[shardOf(simp, SHARDS)].terms[simp] = Object.keys(m).length
    ? { r, m }
    : { r };
  const rank = (m.h ? 0 : 1e6) + (m.f ?? 5e5) + (e.rows.has(2) ? 2e6 : 0);
  addSearch(plainOf(reading).replace(/[^a-z]/g, ""), simp, rank);
  addSearch(numericPinyin(reading).replace(/\s+/g, ""), simp, rank);
  // Target-language search: the head phrase of the first senses (and French words).
  for (const [src, defs] of LANG === "zh" ? [] : e.rows) {
    if (src === 2 && !(m.h || (m.f && m.f < 30000))) continue;
    for (const d of defs.slice(0, 3)) {
      const head = norm(
        d
          .replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, " ")
          .split(/[;,、。；，]/)[0],
      );
      if (head && [...head].length <= 24)
        addSearch(head.replace(/^(to|se|s') /, ""), simp, rank + 1);
      if (src === 2 || LATIN)
        for (const w of head.split(/[^\p{L}\p{M}']+/u))
          if (w.length > 2 && !STOP.has(w)) addSearch(w, simp, rank + 5);
    }
  }
}
for (const [trad, simp] of [...aliases.entries()].sort())
  shards[shardOf(trad, SHARDS)].aliases[trad] = simp;
for (const s of search)
  for (const k of Object.keys(s))
    s[k] = [
      ...new Map(s[k].sort((a, b) => a[1] - b[1]).map(([t]) => [t, 1])).keys(),
    ].slice(0, 12);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const hash = createHash("sha1");
const files = shards.map((s, i) => {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  hash.update(body);
  fs.writeFileSync(path.join(OUT, name), body);
  return {
    name,
    bytes: Buffer.byteLength(body),
    terms: Object.keys(s.terms).length,
    sha1: createHash("sha1").update(body).digest("hex").slice(0, 12),
  };
});
const searchFiles = search.map((s, i) => {
  const name = `search_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  hash.update(body);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: Buffer.byteLength(body), keys: Object.keys(s).length };
});
const t2sOut = {};
for (const [trad, simp] of Object.entries(t2s)) t2sOut[trad] = simp;
fs.writeFileSync(path.join(OUT, "t2s-chars.json"), JSON.stringify(t2sOut));
const idx = Object.keys(main.index).length ? main.index : gloss.index;
const manifest = {
  id: ID,
  title: `Wiktionary 中文 → ${LANG_NAME} (wty ${idx.revision ?? ""})`.trim(),
  version: hash.digest("hex").slice(0, 10),
  builtAt: new Date().toISOString().slice(0, 10),
  shardCount: SHARDS,
  shardKey: "codePointAt(0) % shardCount",
  searchShardCount: SEARCH_SHARDS,
  source: {
    title: idx.title,
    revision: idx.revision,
    author: idx.author,
    attribution: idx.attribution,
    url: idx.url,
  },
  sources: [
    {
      id: `wty-${LANG}`,
      title: `Wiktionary (${LANG_NAME})`,
      role: "lexicon",
      glossLanguage: LANG,
      lang: LANG,
      isFallbackEnglish: false,
      license: "CC BY-SA 4.0, Wiktionary via kaikki.org / wty",
    },
    {
      id: `wty-${LANG}-gloss`,
      title: `Wiktionary glosses (${LANG_NAME})`,
      role: "lexicon",
      glossLanguage: LANG,
      lang: LANG,
      isFallbackEnglish: false,
      license: "CC BY-SA 4.0, Wiktionary via kaikki.org / wty",
    },
    {
      id: "cedict-en",
      title: "CC-CEDICT",
      role: "lexicon",
      glossLanguage: "en",
      lang: "en",
      isFallbackEnglish: true,
      license: "CC BY-SA 4.0, MDBG CC-CEDICT",
    },
  ],
  counts: {
    terms: terms.size,
    native,
    englishFallback: fallback,
    aliases: aliases.size,
    withHsk,
    withFreq,
    perSource: {},
  },
  files,
  searchFiles,
};
// Terms per source (the dictionary manager shows them).
for (const sh of shards)
  for (const t of Object.values(sh.terms))
    for (const src of new Set(t.r.map((r) => r[0]))) {
      const id = manifest.sources[src].id;
      manifest.counts.perSource[id] = (manifest.counts.perSource[id] ?? 0) + 1;
    }
fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 2),
);
console.log(
  JSON.stringify(manifest.counts),
  "MB",
  (
    (files.reduce((a, f) => a + f.bytes, 0) +
      searchFiles.reduce((a, f) => a + f.bytes, 0)) /
    1e6
  ).toFixed(1),
);
