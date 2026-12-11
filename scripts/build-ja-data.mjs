#!/usr/bin/env node
/**
 * Builds the Japanese edition's bundled data (gaia-japanese-studio):
 *
 *   public/dictionaries/ja-en-core/   JMdict (English) in the shard layout the lookup engine reads
 *                                     (same as zh-en-yomitan): manifest.json, shard_XX.json, search_XX.json
 *   public/data/levels.json           JLPT level per word: { word: [level, 0] }, level 1 = N5 … 5 = N1
 *   public/data/ja-readings.json      { written form: reading } for the common words (instant furigana)
 *   public/strokes/ja/sXX.json        stroke-order centre lines per kanji/kana: { char: medians }
 *                                     (hanzi-writer coordinates: 1024 grid, y up, baseline 900)
 *
 *   node scripts/build-ja-data.mjs
 *
 * Sources (all openly licensed; see README "Data sources"):
 *   - JMdict (EDRDG, CC BY-SA 4.0), as packaged by @johnmorrisdotca/jisho (safe-mode rows)
 *   - JLPT vocabulary N5–N1: Jonathan Waller's lists (tanos.co.uk, CC BY), via open-anki-jlpt-decks
 *     (data/ja/jlpt/n1…n5.csv)
 *   - KanjiVG (Ulrich Apel, CC BY-SA 3.0): kanji from @johnmorrisdotca/jisho's stroke pieces, kana from
 *     data/ja/kanjivg-kana/*.svg
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
/** Where public/ is written (default: this repository). */
const OUT_ROOT = path.resolve(process.env.GAIA_OUT ?? ROOT);
const JISHO = path.join(ROOT, "node_modules/@johnmorrisdotca/jisho/dist/data");
const OUT = path.join(OUT_ROOT, "public/dictionaries/ja-en-core");
const SHARDS = 64;
const SEARCH_SHARDS = 32;
const MAX_SENSES = 4;
const MAX_GLOSSES = 4;

const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const KANJI = /[\p{Script=Han}々]/u;

// ------------------------------------------------------------------ romaji (search keys)
const DI = { きゃ: "kya", きゅ: "kyu", きょ: "kyo", しゃ: "sha", しゅ: "shu", しょ: "sho", ちゃ: "cha", ちゅ: "chu", ちょ: "cho", にゃ: "nya", にゅ: "nyu", にょ: "nyo", ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo", みゃ: "mya", みゅ: "myu", みょ: "myo", りゃ: "rya", りゅ: "ryu", りょ: "ryo", ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo", じゃ: "ja", じゅ: "ju", じょ: "jo", びゃ: "bya", びゅ: "byu", びょ: "byo", ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo" };
const MO = Object.fromEntries("あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ぁa ぃi ぅu ぇe ぉo ゃya ゅyu ょyo ゔvu".split(" ").map((p) => [p[0], p.slice(1)]));
function romaji(kana) {
  const s = toHira(kana);
  let out = "";
  let gem = false;
  for (let i = 0; i < s.length; i++) {
    let r;
    if (DI[s.slice(i, i + 2)]) {
      r = DI[s.slice(i, i + 2)];
      i++;
    } else if (s[i] === "っ") {
      gem = true;
      continue;
    } else if (s[i] === "ー") {
      out += out.slice(-1);
      continue;
    } else r = MO[s[i]];
    if (!r) continue;
    if (gem) out += r[0] === "c" ? "t" : r[0];
    gem = false;
    out += r;
  }
  return out;
}

// ------------------------------------------------------------------ JLPT lists
function parseCsv(text) {
  const rows = [];
  for (const line of text.split(/\r?\n/).slice(1)) {
    if (!line.trim()) continue;
    const cells = [];
    let cur = "";
    let q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === "," && !q) {
        cells.push(cur);
        cur = "";
      } else cur += ch;
    }
    cells.push(cur);
    rows.push(cells);
  }
  return rows;
}
/** word → level (1 = N5 … 5 = N1); the easiest list a word is on wins. */
const levels = {};
for (const n of [5, 4, 3, 2, 1]) {
  const lvl = 6 - n;
  for (const [expr, reading] of parseCsv(fs.readFileSync(path.join(ROOT, `data/ja/jlpt/n${n}.csv`), "utf8"))) {
    for (const raw of [expr, reading]) {
      for (const w of String(raw ?? "").split(/[;；、,／/]/).map((x) => x.replace(/[（(].*?[)）]/g, "").replace(/〜|～/g, "").trim()).filter(Boolean)) {
        levels[w] ??= lvl;
      }
    }
  }
}

// ------------------------------------------------------------------ JMdict rows
const pieceFiles = fs.readdirSync(path.join(JISHO, "words")).filter((f) => /^r\d+\.data\.js$/.test(f)).sort();
/** key → [{ reading, defs, rank, kinds, forms }] */
const byKey = new Map();
const readings = {};
const search = Array.from({ length: SEARCH_SHARDS }, () => ({}));
const addSearch = (key, term, rank) => {
  key = key.toLowerCase().trim();
  if (!key || key.length > 40) return;
  const s = search[(key.codePointAt(0) ?? 0) % SEARCH_SHARDS];
  (s[key] ??= []).push([term, rank]);
};
const rankOf = (stored) => {
  const band = /(\d\d)$/.exec(stored)?.[1];
  if (band) return (Number(band) - 1) * 500 + 250;
  if (/[nisg]/.test(stored.replace(/\d+$/, ""))) return 12000;
  if (/[mjth]/.test(stored)) return 24000;
  return 100000;
};
let rows = 0;
for (const f of pieceFiles) {
  const { PIECE } = await import(pathToFileURL(path.join(JISHO, "words", f)).href);
  for (const line of PIECE.rows) {
    const [reading = "", formsRaw = "", whole = "", ...senses] = line.split("\t");
    const hash = whole.indexOf("#");
    const stored = hash < 0 ? whole : whole.slice(0, hash);
    const at = stored.indexOf("~");
    const flags = at < 0 ? stored : stored.slice(0, at);
    const prio = at < 0 ? "" : stored.slice(at + 1);
    const forms = formsRaw ? formsRaw.split("|") : [];
    const kinds = flags.replace(/[CU]/g, "");
    const usuallyKana = flags.includes("U");
    const rank = rankOf(prio);
    const defs = senses
      .slice(0, MAX_SENSES)
      .map((field) => {
        const [marks, ...glosses] = field.split("¦");
        const g = glosses.slice(0, MAX_GLOSSES).join("; ");
        const shownMarks = (marks ? marks.split(",") : []).filter((m) => !["uk", "P"].includes(m)).slice(0, 2);
        return shownMarks.length ? `(${shownMarks.join(", ")}) ${g}` : g;
      })
      .filter(Boolean)
      .join("\n");
    if (!defs) continue;
    rows++;
    const entry = { reading, defs, rank, kinds };
    const keys = new Set(forms);
    if (!forms.length || usuallyKana || rank < 100000) keys.add(reading);
    for (const k of keys) {
      const list = byKey.get(k) ?? [];
      list.push(entry);
      byKey.set(k, list);
    }
    const head = usuallyKana || !forms.length ? reading : forms[0];
    if (rank < 100000 || levels[head] || forms.some((x) => levels[x])) {
      for (const form of forms) if (KANJI.test(form)) readings[form] ??= reading;
      addSearch(toHira(reading), head, rank);
      addSearch(romaji(reading), head, rank);
      const first = senses[0]?.split("¦").slice(1, 3) ?? [];
      for (const g of first) addSearch(g.replace(/^to /, "").replace(/\s*\(.*?\)\s*/g, " ").trim(), head, rank + 1);
    }
  }
}

// ------------------------------------------------------------------ shards
const POS = { g: "v", i: "v", k: "v", s: "vn", a: "a", n: "a" };
const shards = Array.from({ length: SHARDS }, (_, i) => ({ v: 1, shard: i, terms: {}, aliases: {} }));
let terms = 0;
for (const [key, list] of byKey) {
  // Commonest first; on a tie the shorter reading (にほんご before にっぽんご). Same meaning twice: keep one.
  list.sort((a, b) => a.rank - b.rank || a.reading.length - b.reading.length);
  const seenDefs = new Set();
  const kept = list.filter((e) => !seenDefs.has(e.defs) && seenDefs.add(e.defs)).slice(0, 8);
  const r = kept.map((e) => [0, e.reading, e.defs]);
  const m = {};
  const lvl = levels[key];
  if (lvl) m.h = [lvl, 0];
  if (kept[0].rank < 100000) m.f = kept[0].rank;
  const pos = [...new Set([...kept[0].kinds].map((k) => POS[k]).filter(Boolean))];
  m.p = pos.length ? pos : ["n"];
  shards[(key.codePointAt(0) ?? 0) % SHARDS].terms[key] = { r, m };
  terms++;
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = shards.map((s, i) => {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: body.length, terms: Object.keys(s.terms).length, sha1: createHash("sha1").update(body).digest("hex").slice(0, 12) };
});
for (const s of search) for (const k of Object.keys(s)) s[k] = [...new Map(s[k].sort((a, b) => a[1] - b[1]).map(([t]) => [t, 1])).keys()].slice(0, 12);
const searchFiles = search.map((s, i) => {
  const name = `search_${String(i).padStart(2, "0")}.json`;
  const body = JSON.stringify(s);
  fs.writeFileSync(path.join(OUT, name), body);
  return { name, bytes: body.length, keys: Object.keys(s).length };
});
const version = createHash("sha1").update(files.map((f) => f.sha1).join("")).digest("hex").slice(0, 10);
const manifest = {
  id: "ja-en-core",
  title: "JMdict (English)",
  version,
  builtAt: new Date().toISOString().slice(0, 10),
  shardCount: SHARDS,
  shardKey: "codePointAt(0) % shardCount",
  searchShardCount: SEARCH_SHARDS,
  source: {
    title: "JMdict (English)",
    revision: "2026-11-04",
    author: "Electronic Dictionary Research and Development Group",
    attribution:
      "JMdict is the property of the Electronic Dictionary Research and Development Group (EDRDG), used under the Creative Commons Attribution-ShareAlike 4.0 licence and the Group's conditions: https://www.edrdg.org/edrdg/licence.html. JLPT levels: Jonathan Waller's JLPT Resources (tanos.co.uk), CC BY.",
    url: "https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project",
  },
  sources: [{ id: "jmdict-en", title: "JMdict (English)", role: "lexicon", glossLanguage: "en", license: "CC BY-SA 4.0, EDRDG", lang: "en", isFallbackEnglish: false }],
  counts: { terms, rows, withHsk: Object.keys(levels).length, perSource: { "jmdict-en": terms } },
  files,
  searchFiles,
};
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
fs.mkdirSync(path.join(OUT_ROOT, "public/data"), { recursive: true });
fs.writeFileSync(path.join(OUT_ROOT, "public/data/levels.json"), JSON.stringify(Object.fromEntries(Object.entries(levels).map(([w, l]) => [w, [l, 0]]))));
fs.writeFileSync(path.join(OUT_ROOT, "public/data/ja-readings.json"), JSON.stringify(readings));
console.log("dictionary", { terms, rows, levels: Object.keys(levels).length, readings: Object.keys(readings).length }, "bytes", files.reduce((a, f) => a + f.bytes, 0));

// ------------------------------------------------------------------ stroke order
/** Sample an SVG path (M/m C/c S/s L/l) into points. */
function pathPoints(d, steps = 6) {
  const tok = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const pts = [];
  let cmd = "";
  let x = 0;
  let y = 0;
  let cx2 = null;
  let i = 0;
  const num = () => Number(tok[i++]);
  while (i < tok.length) {
    if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++];
    const rel = cmd === cmd.toLowerCase();
    const C = cmd.toUpperCase();
    if (C === "M" || C === "L") {
      let nx = num();
      let ny = num();
      if (rel) (nx += x), (ny += y);
      x = nx;
      y = ny;
      pts.push([x, y]);
      cx2 = null;
      if (C === "M") cmd = rel ? "l" : "L";
    } else if (C === "C" || C === "S") {
      let x1;
      let y1;
      if (C === "C") {
        x1 = num();
        y1 = num();
        if (rel) (x1 += x), (y1 += y);
      } else if (cx2) [x1, y1] = [2 * x - cx2[0], 2 * y - cx2[1]];
      else [x1, y1] = [x, y];
      let x2 = num();
      let y2 = num();
      let ex = num();
      let ey = num();
      if (rel) (x2 += x), (y2 += y), (ex += x), (ey += y);
      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        const u = 1 - t;
        pts.push([u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * ex, u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * ey]);
      }
      cx2 = [x2, y2];
      x = ex;
      y = ey;
    } else i++;
  }
  return pts;
}
const toMedian = (d) => pathPoints(d).map(([px, py]) => [Math.round((px * 1024) / 109), Math.round(900 - (py * 1024) / 109)]);
const strokes = {};
for (const f of fs.readdirSync(path.join(JISHO, "strokes")).filter((n) => /^t\d+\.data\.js$/.test(n))) {
  const { PIECE } = await import(pathToFileURL(path.join(JISHO, "strokes", f)).href);
  for (const row of PIECE.rows) {
    const [ch, packed] = row.split("\t");
    strokes[ch] = packed.split("|").map(toMedian);
  }
}
for (const f of fs.readdirSync(path.join(ROOT, "data/ja/kanjivg-kana"))) {
  const ch = String.fromCodePoint(parseInt(f, 16));
  const svg = fs.readFileSync(path.join(ROOT, "data/ja/kanjivg-kana", f), "utf8");
  const ds = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  if (ds.length) strokes[ch] = ds.map(toMedian);
}
const SOUT = path.join(OUT_ROOT, "public/strokes/ja");
fs.rmSync(SOUT, { recursive: true, force: true });
fs.mkdirSync(SOUT, { recursive: true });
const sh = Array.from({ length: 32 }, () => ({}));
for (const [ch, med] of Object.entries(strokes)) sh[(ch.codePointAt(0) ?? 0) % 32][ch] = med;
sh.forEach((s, i) => fs.writeFileSync(path.join(SOUT, `s${String(i).padStart(2, "0")}.json`), JSON.stringify(s)));
console.log("strokes", Object.keys(strokes).length);
