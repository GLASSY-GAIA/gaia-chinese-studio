#!/usr/bin/env node
/**
 * Compiles the bundled `zh-vi-core` dictionary into public/dictionaries/zh-vi-core/.
 *
 *   node scripts/build-core-dictionary.mjs --src <dir with the Yomitan zips> [--hsk complete.min.json]
 *
 * Inputs (all deterministic, no LLM involved):
 *   LacViet.zip            Chinese→Vietnamese lexicon (primary meanings, readings, Hán-Việt headers)
 *   HanViet Final.zip      Thiều Chửu single-character dictionary (Hán-Việt readings + senses)
 *   VietPhrase_pinyin.zip  phrase table (alternative meanings + mined example phrases)
 *   NewCEDICT.zip          CC-CEDICT (canonical tone-marked pinyin, English fallback senses)
 *   Names.zip              proper names
 *   drkameleon/complete-hsk-vocabulary (MIT)  HSK 2.0 + 3.0 levels, part of speech
 *   @node-rs/jieba dict.txt (MIT)              part of speech + frequency rank for every other word
 *   opencc-js (Apache-2.0)                      Simplified ↔ Traditional
 *   pinyin-pro (MIT)                            pinyin for mined example phrases
 *
 * Output: manifest.json + shard_XX.json. A term lives in shard (firstCodePoint % SHARDS) so every
 * prefix scan for one hovered position touches exactly one shard.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import JSZip from "jszip";
import * as OpenCC from "opencc-js";
import { pinyin as pinyinPro } from "pinyin-pro";

const require = createRequire(import.meta.url);
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const SRC = args.src ?? process.env.GAIA_DICT_DIR;
if (!SRC) {
  console.error("usage: build-core-dictionary.mjs --src <dir with LacViet.zip, HanViet Final.zip, …> [--hsk complete.min.json]");
  process.exit(1);
}
const OUT = path.resolve(args.out ?? "public/dictionaries/zh-vi-core");
const SHARDS = Number(args.shards ?? 64);
const HAN = /\p{Script=Han}/u;
const HAN_ONLY = /^\p{Script=Han}+$/u;

const s2t = OpenCC.Converter({ from: "cn", to: "t" });
const t2s = OpenCC.Converter({ from: "t", to: "cn" });

// ------------------------------------------------------------------ helpers
async function readZipRows(file) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const banks = Object.keys(zip.files)
    .filter((n) => /term_bank_\d+\.json$/.test(n))
    .sort((a, b) => Number(a.match(/(\d+)\.json$/)[1]) - Number(b.match(/(\d+)\.json$/)[1]));
  const rows = [];
  for (const b of banks) for (const r of JSON.parse(await zip.file(b).async("string"))) rows.push(r);
  return rows;
}
function findZip(re) {
  const f = fs.readdirSync(SRC).find((n) => re.test(n));
  if (!f) throw new Error(`missing ${re} in ${SRC}`);
  return path.join(SRC, f);
}
const glossText = (row) => row[5].filter((g) => typeof g === "string").join("\n").replace(/Ð/g, "Đ").replace(/ð/g, "đ").normalize("NFC");
const cleanReading = (r) => r.replace(/·/g, "").replace(/\s+/g, " ").trim();
const toneless = (r) =>
  r
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ü/g, "v")
    .replace(/[^a-zA-Z]/g, "")
    .toLowerCase();

/** "rènwéi" + 认为 → "rèn wéi" using pinyin-pro syllables when they agree (toneless). */
function spaceReading(term, reading) {
  if (/\s/.test(reading) || [...term].length < 2) return reading;
  const syl = pinyinPro(term, { type: "array", toneType: "symbol" });
  if (syl.length !== [...term].length) return reading;
  // Walk the reading consuming each syllable's toneless length.
  const plain = reading.normalize("NFD");
  const out = [];
  let i = 0;
  for (const s of syl) {
    const need = toneless(s).length;
    let got = "";
    let j = i;
    while (j < plain.length && toneless(got).length < need) got += plain[j++];
    while (j < plain.length && /[̀-ͯ]/.test(plain[j])) got += plain[j++];
    if (toneless(got) !== toneless(s)) return reading;
    out.push(got.normalize("NFC"));
    i = j;
  }
  return i === plain.length ? out.join(" ") : reading;
}

// ------------------------------------------------------------------ sources
const SOURCES = [
  { id: "lacviet", title: "Lạc Việt Hoa–Việt", role: "lexicon", glossLanguage: "vi", lang: "vi", isFallbackEnglish: false, license: "Lạc Việt (proprietary; private use)" },
  { id: "hanviet", title: "Hán Việt Tự Điển (Thiều Chửu)", role: "character", glossLanguage: "vi", lang: "vi", isFallbackEnglish: false, license: "Thiều Chửu, community digitisation" },
  { id: "vietphrase", title: "VietPhrase", role: "phrase", glossLanguage: "vi", lang: "vi", isFallbackEnglish: false, license: "community phrase table" },
  { id: "names", title: "Tên riêng", role: "phrase", glossLanguage: "vi", lang: "vi", isFallbackEnglish: false, license: "community name list" },
  { id: "cedict", title: "CC-CEDICT (English)", role: "lexicon", glossLanguage: "en", lang: "en", isFallbackEnglish: true, license: "CC BY-SA 4.0, MDBG" },
];
const SRC_IDX = Object.fromEntries(SOURCES.map((s, i) => [s.id, i]));

console.time("read");
const lacviet = await readZipRows(findZip(/^LacViet.*\.zip$/i));
const hanviet = await readZipRows(findZip(/^HanViet.*\.zip$/i));
const vietphrase = await readZipRows(findZip(/^VietPhrase.*\.zip$/i));
const names = await readZipRows(findZip(/^Names.*\.zip$/i));
const cedict = await readZipRows(findZip(/CEDICT.*\.zip$/i));
console.timeEnd("read");

let hskRaw;
if (args.hsk) hskRaw = JSON.parse(fs.readFileSync(args.hsk, "utf8"));
else {
  const res = await fetch("https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/complete.min.json");
  hskRaw = await res.json();
}

// ------------------------------------------------------------------ term table
/** term (simplified) -> { rows: [src, reading, gloss][], meta } */
const terms = new Map();
const entry = (t) => {
  let e = terms.get(t);
  if (!e) terms.set(t, (e = { rows: [], meta: {} }));
  return e;
};
const rowKey = new Set();
function addRow(term, src, reading, gloss) {
  if (!term || !gloss) return;
  const k = `${term}\u0001${src}\u0001${reading}\u0001${gloss}`;
  if (rowKey.has(k)) return;
  rowKey.add(k);
  entry(term).rows.push([SRC_IDX[src], reading, gloss]);
}
/** Traditional-only headwords that point at a simplified headword. */
const aliases = new Map();

// CC-CEDICT first: it decides canonical pinyin spacing and the simplified/traditional pairing.
const cedictReading = new Map(); // simp term -> Set(reading)
for (const r of cedict) {
  const term = r[0];
  const simp = t2s(term);
  const g = glossText(r);
  if (simp !== term) {
    // Traditional row: alias it; the simplified twin carries the senses.
    aliases.set(term, simp);
    continue;
  }
  const reading = cleanReading(r[1]);
  if (!cedictReading.has(term)) cedictReading.set(term, new Set());
  cedictReading.get(term).add(reading);
  addRow(term, "cedict", reading, g);
}
const bestSpacing = (term, reading) => {
  const set = cedictReading.get(term);
  if (set) for (const c of set) if (c === reading || c.replace(/\s+/g, "") === reading.replace(/\s+/g, "")) return c;
  return spaceReading(term, reading);
};

// Lạc Việt: one row per reading when the "✚" groups line up with the listed readings.
let lvSplit = 0;
for (const r of lacviet) {
  let term = r[0];
  if (!HAN.test(term)) continue;
  const simp = t2s(term);
  if (simp !== term) {
    aliases.set(term, simp);
    term = simp;
  }
  const readings = r[1].split(/[,，]\s*/).map(cleanReading).filter(Boolean);
  const gloss = glossText(r);
  const groups = gloss.split(/\n?(?=✚)/).map((g) => g.trim()).filter(Boolean);
  if (readings.length > 1 && groups.length === readings.length) {
    lvSplit++;
    readings.forEach((rd, i) => addRow(term, "lacviet", bestSpacing(term, rd), groups[i]));
  } else addRow(term, "lacviet", readings.map((rd) => bestSpacing(term, rd)).join(", "), gloss);
}

// Thiều Chửu characters.
for (const r of hanviet) {
  let term = r[0];
  if (!HAN.test(term)) continue;
  const simp = t2s(term);
  if (simp !== term && [...term].length === 1) {
    // Keep traditional characters too: Thiều Chửu is written in traditional script and its
    // senses differ per character; the simplified form gets a copy only when it has none.
    addRow(term, "hanviet", cleanReading(r[1]), glossText(r));
    if (!terms.get(simp)?.rows.some((x) => x[0] === SRC_IDX.hanviet)) addRow(simp, "hanviet", cleanReading(r[1]), glossText(r));
    continue;
  }
  addRow(term, "hanviet", cleanReading(r[1]), glossText(r));
}

// VietPhrase: short entries become phrase rows; longer ones become example phrases.
const examplePool = []; // [simp, vi]
for (const r of vietphrase) {
  const term = r[0];
  if (!HAN_ONLY.test(term)) continue;
  const simp = t2s(term);
  const g = glossText(r);
  const len = [...simp].length;
  if (len >= 5 && len <= 16) {
    const parts = g.split(/[,/]/).map((p) => p.trim()).filter(Boolean);
    const vi = parts[parts.length - 1];
    if (vi && vi.split(/\s+/).length >= 2) examplePool.push([simp, vi]);
  }
  if (len > 8) continue;
  if (simp !== term) {
    aliases.set(term, simp);
    // Skip traditional twins whose simplified form already carries the same gloss.
    if (terms.get(simp)?.rows.some((x) => x[0] === SRC_IDX.vietphrase && x[2] === g)) continue;
  }
  addRow(simp, "vietphrase", bestSpacing(simp, cleanReading(r[1])), g);
}

for (const r of names) {
  const term = r[0];
  if (!HAN_ONLY.test(term) || [...term].length > 8) continue;
  const simp = t2s(term);
  if (simp !== term) aliases.set(term, simp);
  addRow(simp, "names", cleanReading(r[1]), glossText(r));
}

// ------------------------------------------------------------------ metadata
// jieba: POS + frequency rank.
const jiebaDict = fs.readFileSync(path.join(path.dirname(require.resolve("@node-rs/jieba/package.json")), "dict.txt"), "utf8");
const jieba = new Map();
for (const line of jiebaDict.split("\n")) {
  const [w, f, tag] = line.trim().split(/\s+/);
  if (!w || !f) continue;
  const prev = jieba.get(w);
  if (!prev || Number(f) > prev.f) jieba.set(w, { f: Number(f), tag });
}
const rankByFreq = [...jieba.entries()].sort((a, b) => b[1].f - a[1].f || (a[0] < b[0] ? -1 : 1));
const freqRank = new Map(rankByFreq.map(([w], i) => [w, i + 1]));

// drkameleon HSK: levels (new 3.0 "n", old 2.0 "o"), POS, traditional form.
const hsk = new Map();
for (const w of hskRaw) {
  const lv = { n: 0, o: 0 };
  for (const l of w.l ?? []) {
    const m = String(l).match(/^([no])(\d)/);
    if (m && (!lv[m[1]] || Number(m[2]) < lv[m[1]])) lv[m[1]] = Number(m[2]);
  }
  hsk.set(w.s, { lv, pos: w.p ?? [], trad: w.f?.[0]?.t, q: w.q });
}

// Example phrases: index each phrase under every headword (2–4 chars, or a listed function word) it contains.
const FUNCTION_WORDS = new Set("的了着过都就才也还又在是不没把被给对和跟从向往让叫吗呢吧啊得地很太最更".split(""));
const examples = new Map();
examplePool.sort((a, b) => a[0].length - b[0].length || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
const seenEx = new Set();
for (const [zh, vi] of examplePool) {
  if (seenEx.has(zh)) continue;
  seenEx.add(zh);
  const chars = [...zh];
  const keys = new Set();
  for (let n = 1; n <= 4; n++)
    for (let i = 0; i + n <= chars.length; i++) {
      const w = chars.slice(i, i + n).join("");
      if (n === 1 ? FUNCTION_WORDS.has(w) : terms.has(w) && (hsk.has(w) || terms.get(w).rows.some((x) => x[0] === SRC_IDX.lacviet))) keys.add(w);
    }
  for (const k of keys) {
    const list = examples.get(k) ?? [];
    if (list.length < 2) {
      list.push([zh, vi]);
      examples.set(k, list);
    }
  }
}

const POS_KEEP = /^[a-z]+$/;
let withHsk = 0;
let withPos = 0;
let withEx = 0;
let withTrad = 0;
for (const [term, e] of terms) {
  const h = hsk.get(term);
  const j = jieba.get(term);
  if (h && (h.lv.n || h.lv.o)) {
    e.meta.h = [h.lv.n, h.lv.o];
    withHsk++;
  }
  const pos = (h?.pos?.length ? h.pos : j?.tag ? [j.tag] : []).filter((p) => POS_KEEP.test(p));
  if (pos.length) {
    e.meta.p = [...new Set(pos)].slice(0, 3);
    withPos++;
  }
  const f = freqRank.get(term);
  if (f) e.meta.f = f;
  const trad = h?.trad && h.trad !== term ? h.trad : s2t(term);
  if (trad !== term) {
    e.meta.t = trad;
    withTrad++;
  }
  const ex = examples.get(term)?.filter(([zh]) => zh !== term);
  if (ex?.length) {
    e.meta.x = ex.map(([zh, vi]) => [zh, pinyinPro(zh, { toneType: "symbol" }), vi]);
    withEx++;
  }
}

// ------------------------------------------------------------------ write shards
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const shards = Array.from({ length: SHARDS }, () => ({ terms: {}, aliases: {} }));
const shardOf = (t) => t.codePointAt(0) % SHARDS;
const sortedTerms = [...terms.keys()].sort();
for (const t of sortedTerms) {
  const e = terms.get(t);
  const rec = { r: e.rows.sort((a, b) => a[0] - b[0]) };
  if (Object.keys(e.meta).length) rec.m = e.meta;
  shards[shardOf(t)].terms[t] = rec;
}
for (const [trad, simp] of [...aliases.entries()].sort()) {
  if (terms.has(trad) || !terms.has(simp)) continue;
  shards[shardOf(trad)].aliases[trad] = simp;
}

// Character-level traditional → simplified map for compounds no source lists.
const t2sChars = {};
for (const t of new Set([...hanviet.map((r) => r[0]), ...[...aliases.keys()].flatMap((k) => [...k])])) {
  if ([...t].length !== 1) continue;
  const s = t2s(t);
  if (s !== t) t2sChars[t] = s;
}

const files = [];
let total = 0;
for (let i = 0; i < SHARDS; i++) {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify({ v: 1, shard: i, ...shards[i] });
  fs.writeFileSync(path.join(OUT, name), body);
  total += body.length;
  files.push({ name, bytes: Buffer.byteLength(body), terms: Object.keys(shards[i].terms).length, sha1: createHash("sha1").update(body).digest("hex").slice(0, 12) });
}
fs.writeFileSync(path.join(OUT, "t2s-chars.json"), JSON.stringify(t2sChars));

const version = createHash("sha1").update(files.map((f) => f.sha1).join("")).digest("hex").slice(0, 10);
const manifest = {
  id: "zh-vi-core",
  title: "zh-vi-core",
  version,
  builtAt: new Date().toISOString().slice(0, 10),
  shardCount: SHARDS,
  shardKey: "codePointAt(0) % shardCount",
  sources: SOURCES,
  counts: {
    terms: terms.size,
    rows: [...terms.values()].reduce((a, e) => a + e.rows.length, 0),
    aliases: shards.reduce((a, s) => a + Object.keys(s.aliases).length, 0),
    perSource: Object.fromEntries(SOURCES.map((s, i) => [s.id, [...terms.values()].filter((e) => e.rows.some((r) => r[0] === i)).length])),
    withHsk,
    withPos,
    withExamples: withEx,
    withTraditional: withTrad,
    lacvietSplitByReading: lvSplit,
  },
  files,
};
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(manifest.counts, null, 2));
console.log(`total ${(total / 1e6).toFixed(1)} MB in ${SHARDS} shards; largest ${(Math.max(...files.map((f) => f.bytes)) / 1e6).toFixed(2)} MB`);
