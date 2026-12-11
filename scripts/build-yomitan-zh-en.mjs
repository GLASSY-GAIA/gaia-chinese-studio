#!/usr/bin/env node
/**
 * Compiles the Yomitan CC-CEDICT (Chinese → English) archive into public/dictionaries/zh-en-yomitan/.
 *
 *   node scripts/build-yomitan-zh-en.mjs --src <CC-CEDICT.zip or an extracted folder> [--out dir] [--shards 64]
 *
 * Input: Yomitan format 3 (index.json + term_bank_*.json, optional tag_bank_* / term_meta_bank_*).
 * Each term row is [expression, reading, defTags, rules, score, glossary[], sequence, termTags]; the
 * glossary is structured content ({ tag, content, data } trees) which is flattened into plain
 * English definition lines.
 *
 * Output (same shard layout as zh-vi-core, so the same lookup engine reads it):
 *   manifest.json            sources, counts, shard list
 *   shard_XX.json            { v, shard, terms: { simp: { r: [[0, "nǐ hǎo", "def1\ndef2"]], m } }, aliases: { trad: simp } }
 *   search_XX.json           pinyin + English reverse index: { key: [simp, …] } (XX = first letter's code % 32)
 *   t2s-chars.json           Traditional → Simplified, per character
 *
 * HSK levels, part of speech and frequency ranks are copied from the bundled zh-vi-core metadata
 * (drkameleon/complete-hsk-vocabulary + jieba), which is keyed by the same simplified headwords.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { pinyin as pinyinPro } from "pinyin-pro";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []));
const SRC = args.src;
if (!SRC) {
  console.error("usage: build-yomitan-zh-en.mjs --src <CC-CEDICT.zip | folder>");
  process.exit(1);
}
const OUT = path.resolve(args.out ?? "public/dictionaries/zh-en-yomitan");
const CORE = path.resolve(args.core ?? "public/dictionaries/zh-vi-core");
const SHARDS = Number(args.shards ?? 64);
const SEARCH_SHARDS = 32;
const HAN = /\p{Script=Han}/u;

// ------------------------------------------------------------------ read the archive
async function readBanks() {
  const files = new Map();
  if (fs.statSync(SRC).isDirectory()) {
    for (const n of fs.readdirSync(SRC)) if (n.endsWith(".json")) files.set(n, () => fs.readFileSync(path.join(SRC, n), "utf8"));
  } else {
    const zip = await JSZip.loadAsync(fs.readFileSync(SRC));
    for (const n of Object.keys(zip.files)) if (n.endsWith(".json")) files.set(path.basename(n), () => zip.file(n).async("string"));
  }
  const bank = async (re) => {
    const names = [...files.keys()].filter((n) => re.test(n)).sort((a, b) => Number(a.match(/(\d+)\.json$/)[1]) - Number(b.match(/(\d+)\.json$/)[1]));
    const rows = [];
    for (const n of names) for (const r of JSON.parse(await files.get(n)())) rows.push(r);
    return rows;
  };
  const index = files.has("index.json") ? JSON.parse(await files.get("index.json")()) : {};
  return { index, terms: await bank(/^term_bank_\d+\.json$/), tags: await bank(/^tag_bank_\d+\.json$/), meta: await bank(/^term_meta_bank_\d+\.json$/) };
}

// ------------------------------------------------------------------ structured content → text
/** Concatenate the text of a node tree (strings, arrays, { content } objects). */
function text(node) {
  if (node == null) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(text).join("");
  if (typeof node === "object") {
    if (node.tag === "br") return "\n";
    if (node.tag === "rt") return "";
    if (node.data?.cccedict === "classifier-label") return `${text(node.content).trim()} `;
    // Cross-reference: "个 [gè]" (simplified form when both forms are linked).
    if (node.data?.cccedict === "reference") {
      const links = find(node.content, (x) => x.tag === "a");
      const pick = links.find((a) => a.lang === "zh-Hans") ?? links[links.length - 1] ?? node;
      const word = text(pick.content);
      const reading = find(pick.content, (x) => x.tag === "rt").map((r) => text(r.content)).join(" ");
      return reading ? `${word} [${reading}]` : word;
    }
    return text(node.content);
  }
  return String(node);
}
/** Find nodes matching a predicate (depth-first). */
function find(node, pred, out = []) {
  if (Array.isArray(node)) node.forEach((n) => find(n, pred, out));
  else if (node && typeof node === "object") {
    if (pred(node)) out.push(node);
    find(node.content, pred, out);
  }
  return out;
}
const tidy = (s) =>
  s
    .replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\s+([,;:.])/g, "$1")
    .replace(/,(?=\p{Script=Han})/gu, ", ")
    .trim();

/** One Yomitan glossary → { defs, simp, trad }. */
function flatten(glossary) {
  const defs = [];
  let simp = null;
  let trad = null;
  for (const g of glossary) {
    if (typeof g === "string") {
      defs.push(...g.split(/\n|\//).map(tidy).filter(Boolean));
      continue;
    }
    if (g?.type === "text") {
      defs.push(tidy(g.text));
      continue;
    }
    const root = g?.type === "structured-content" ? g.content : g;
    for (const n of find(root, (x) => x.data?.cccedict === "headword-simp")) simp = text(n).trim();
    for (const n of find(root, (x) => x.data?.cccedict === "headword-trad")) trad = text(n).trim();
    const lis = find(root, (x) => x.tag === "li");
    if (lis.length) defs.push(...lis.map((li) => tidy(text(li))).filter(Boolean));
    else {
      // No list: take the text of everything except the headword line.
      const body = find(root, (x) => x.data?.cccedict === "definition").map((d) => tidy(text(d)));
      defs.push(...body.filter(Boolean));
    }
  }
  return { defs: [...new Set(defs)], simp, trad };
}

// ------------------------------------------------------------------ pinyin
const MARKS = { "̄": 1, "́": 2, "̌": 3, "̀": 4 };
const plainOf = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ü/g, "v").toLowerCase();
/** Valid toneless syllables, collected from pinyin-pro over every Han character in the data. */
const SYLLABLES = new Set(["r", "m", "n", "ng", "hm", "hng", "e", "ei", "o", "a", "ai", "ao", "an", "ang", "ou", "er", "en", "eng"]);
function learnSyllables(chars) {
  for (const c of chars) for (const s of pinyinPro(c, { type: "array", toneType: "none", multiple: true })) if (/^[a-zü]+$/.test(s)) SYLLABLES.add(s.replace(/ü/g, "v"));
}
/**
 * "nǐhǎo" + 你好 → "nǐ hǎo". Splits a run of tone-marked letters into valid syllables, preferring
 * one syllable per Han character; anything that isn't pinyin (digits, latin) passes through.
 */
function spaceReading(term, reading) {
  const raw = reading.normalize("NFC").replace(/[·・]/g, " ").replace(/'/g, " ");
  const hanCount = [...term].filter((c) => HAN.test(c)).length;
  const out = [];
  for (const chunk of raw.split(/\s+/).filter(Boolean)) {
    const chars = [...chunk];
    const plain = chars.map((c) => plainOf(c));
    const n = chars.length;
    // best[i] = fewest pieces covering chars[i..] (null = impossible)
    const best = Array(n + 1).fill(null);
    const next = Array(n + 1).fill(-1);
    best[n] = 0;
    for (let i = n - 1; i >= 0; i--) {
      for (let j = Math.min(n, i + 6); j > i; j--) {
        const p = plain.slice(i, j).join("");
        if (!SYLLABLES.has(p) || best[j] === null) continue;
        if (best[i] === null || best[j] + 1 < best[i] || (best[j] + 1 === best[i] && j > next[i])) {
          best[i] = best[j] + 1;
          next[i] = j;
        }
      }
    }
    if (best[0] === null) {
      out.push(chunk);
      continue;
    }
    for (let i = 0; i < n; i = next[i]) out.push(chars.slice(i, next[i]).join(""));
  }
  // Prefer the count that matches the characters when the greedy split disagrees.
  return hanCount && out.length !== hanCount && raw.includes(" ") ? raw.replace(/\s+/g, " ").trim() : out.join(" ");
}
/** "nǐ hǎo" → "ni3 hao3" (neutral tone 5, ü → v). */
export function numericPinyin(spaced) {
  return spaced
    .split(" ")
    .map((s) => {
      const d = s.normalize("NFD");
      let tone = 5;
      for (const ch of d) if (MARKS[ch]) tone = MARKS[ch];
      const base = d.replace(/[̀-ͯ]/g, "").replace(/ü|ü/g, "v").toLowerCase();
      return /^[a-zv]+$/.test(base) ? `${base}${tone}` : s;
    })
    .join(" ");
}

// ------------------------------------------------------------------ build
console.time("read");
const { index, terms: rows, tags, meta: metaRows } = await readBanks();
console.timeEnd("read");
console.log("rows", rows.length, "tags", tags.length, "meta", metaRows.length);

const allChars = new Set();
for (const r of rows) for (const c of r[0]) if (HAN.test(c)) allChars.add(c);
learnSyllables(allChars);

// Optional Yomitan frequency meta (term_meta_bank: [term, "freq", value]).
const freqMeta = new Map();
for (const m of metaRows) if (m[1] === "freq") freqMeta.set(m[0], typeof m[2] === "number" ? m[2] : (m[2]?.value ?? m[2]?.frequency));
const tagNames = new Map(tags.map((t) => [t[0], t[3] || t[0]]));

/** simp -> { readings: Map(reading -> defs[]), trad:Set, seq, tags:Set } */
const terms = new Map();
const aliases = new Map();
let rowCount = 0;
for (const r of rows) {
  const [expr, reading, defTags, , , glossary, sequence, termTags] = r;
  const { defs, simp: s0, trad } = flatten(glossary);
  if (!defs.length) continue;
  const simp = s0 || expr;
  // Each CEDICT entry appears once under its simplified and once under its traditional form: keep simplified.
  if (expr !== simp) {
    if (!aliases.has(expr) && expr !== simp) aliases.set(expr, simp);
    continue;
  }
  rowCount++;
  let e = terms.get(simp);
  if (!e) terms.set(simp, (e = { readings: new Map(), trad: new Set(), seq: sequence ?? 0, tags: new Set() }));
  if (trad && trad !== simp) {
    e.trad.add(trad);
    if (!aliases.has(trad)) aliases.set(trad, simp);
  }
  for (const t of `${defTags ?? ""} ${termTags ?? ""}`.split(/\s+/).filter(Boolean)) e.tags.add(tagNames.get(t) ?? t);
  const spaced = spaceReading(simp, reading);
  const list = e.readings.get(spaced) ?? [];
  for (const d of defs) if (!list.includes(d)) list.push(d);
  e.readings.set(spaced, list);
}
for (const [t] of aliases) if (terms.has(t)) aliases.delete(t);
console.log("terms", terms.size, "aliases", aliases.size, "rows", rowCount);

// HSK / part of speech / frequency from zh-vi-core.
const coreMeta = new Map();
if (fs.existsSync(path.join(CORE, "manifest.json"))) {
  const cm = JSON.parse(fs.readFileSync(path.join(CORE, "manifest.json"), "utf8"));
  for (const f of cm.files) {
    const sh = JSON.parse(fs.readFileSync(path.join(CORE, f.name), "utf8"));
    for (const [t, v] of Object.entries(sh.terms)) if (v.m) coreMeta.set(t, v.m);
  }
}

const shardOf = (t, n) => (t.codePointAt(0) ?? 0) % n;
const shards = Array.from({ length: SHARDS }, (_, i) => ({ v: 1, shard: i, terms: {}, aliases: {} }));
const search = Array.from({ length: SEARCH_SHARDS }, () => ({}));
const addSearch = (key, term, rank) => {
  if (!key || key.length < 2) return;
  const s = search[shardOf(key, SEARCH_SHARDS)];
  (s[key] ??= []).push([term, rank]);
};
const STOP = new Set("a an the of to in on at for by and or as is be with from that this it its sb sth one used also see variant old form".split(" "));
let withHsk = 0;
let withFreq = 0;
for (const [simp, e] of [...terms.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
  const cm = coreMeta.get(simp);
  const m = {};
  if (cm?.h) m.h = cm.h;
  if (cm?.p) m.p = cm.p;
  const freq = freqMeta.get(simp) ?? cm?.f;
  if (freq) m.f = freq;
  if (e.trad.size) m.t = [...e.trad].join("|");
  if (e.tags.size) m.g = [...e.tags];
  if (m.h) withHsk++;
  if (m.f) withFreq++;
  const r = [...e.readings.entries()].map(([reading, defs]) => [0, reading, defs.join("\n")]);
  shards[shardOf(simp, SHARDS)].terms[simp] = Object.keys(m).length ? { r, m } : { r };
  // Search: toneless pinyin ("nihao"), numeric ("ni3hao3"), and English headwords of the first senses.
  const rank = (m.h ? 0 : 1e6) + (m.f ?? 5e5);
  for (const [reading, defs] of e.readings) {
    const toneless = plainOf(reading).replace(/[^a-z]/g, "");
    addSearch(toneless, simp, rank);
    addSearch(numericPinyin(reading).replace(/\s+/g, ""), simp, rank);
    if (m.h || (m.f && m.f < 30000)) {
      for (const d of defs.slice(0, 3)) {
        const core = d.replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ").split(/[;,]/)[0].trim().toLowerCase();
        if (core && core.length <= 24 && /^[a-z][a-z' -]*$/.test(core)) addSearch(core.replace(/^to /, ""), simp, rank + 1);
        for (const w of core.split(/[^a-z']+/)) if (w.length > 2 && !STOP.has(w)) addSearch(w, simp, rank + 5);
      }
    }
  }
}
for (const [trad, simp] of [...aliases.entries()].sort()) shards[shardOf(trad, SHARDS)].aliases[trad] = simp;
for (const s of search) for (const k of Object.keys(s)) s[k] = [...new Map(s[k].sort((a, b) => a[1] - b[1]).map(([t]) => [t, 1])).keys()].slice(0, 12);

// ------------------------------------------------------------------ write
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = [];
const hash = createHash("sha1");
shards.forEach((s, i) => {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  hash.update(body);
  fs.writeFileSync(path.join(OUT, name), body);
  files.push({ name, bytes: Buffer.byteLength(body), terms: Object.keys(s.terms).length, sha1: createHash("sha1").update(body).digest("hex").slice(0, 12) });
});
const searchFiles = search.map((s, i) => {
  const name = `search_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  hash.update(body);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: Buffer.byteLength(body), keys: Object.keys(s).length };
});
const t2s = {};
for (const [trad, simp] of aliases) if ([...trad].length === 1 && [...simp].length === 1) t2s[trad] = simp;
fs.writeFileSync(path.join(OUT, "t2s-chars.json"), JSON.stringify(t2s));
const version = hash.digest("hex").slice(0, 10);
const manifest = {
  id: "zh-en-yomitan",
  title: index.title ?? "CC-CEDICT",
  version,
  builtAt: new Date().toISOString().slice(0, 10),
  shardCount: SHARDS,
  shardKey: "codePointAt(0) % shardCount",
  searchShardCount: SEARCH_SHARDS,
  source: { title: index.title, revision: index.revision, author: index.author, attribution: index.attribution, url: index.url },
  sources: [{ id: "cedict-en", title: index.title ?? "CC-CEDICT", role: "lexicon", glossLanguage: "en", lang: "en", isFallbackEnglish: false, license: "CC BY-SA 4.0, MDBG CC-CEDICT" }],
  counts: { terms: terms.size, rows: rowCount, aliases: aliases.size, withHsk, withFreq, perSource: { "cedict-en": terms.size } },
  files,
  searchFiles,
};
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(manifest.counts), "bytes", files.reduce((a, f) => a + f.bytes, 0) + searchFiles.reduce((a, f) => a + f.bytes, 0));
