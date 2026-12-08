#!/usr/bin/env node
/**
 * Builds the Korean edition's bundled data (gaia-korean-studio):
 *
 *   public/dictionaries/ko-en-core/   Korean → English in the shard layout the lookup engine reads
 *                                     (same as zh-en-yomitan): manifest.json, shard_XX.json, search_XX.json
 *   public/data/levels.json           TOPIK level per word: { word: [level, 0] }, level 1 … 6
 *   public/data/ko-forms.json         recorded conjugated forms → dictionary form ("먹었어요" → "먹다"),
 *                                     used with the rule-based stemmer (src/lib/lang/ko/stem.ts)
 *
 *   node scripts/build-ko-data.mjs            (GAIA_OUT=dir writes public/ somewhere else)
 *
 * Sources (see README "Data sources"):
 *   - Korean–English Learners' Dictionary (한국어기초사전) and Standard Korean Language Dictionary
 *     (표준국어대사전), National Institute of Korean Language, CC BY-SA 2.0 KR: English senses, Hanja and
 *     recorded forms of verbs and adjectives, as adapted by @dongsa/dictionary (data/ko/dongsa-*.sqlite)
 *   - Kengdic (Joe Speigle and contributors, MPL 2.0): every other headword, with Hanja (data/ko/kengdic.tsv)
 *   - TOPIK levels: the NIKL 한국어 학습용 어휘 목록 (A/B/C) and the TOPIK 어휘 목록 (초급/중급), as combined by
 *     julienshim/combined_korean_vocabulary_list (data/ko/topik.tsv); Kengdic's own A/B/C grades fill gaps.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import initSqlJs from "sql.js";
import { romanize } from "es-hangul";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT_ROOT = path.resolve(process.env.GAIA_OUT ?? ROOT);
const OUT = path.join(OUT_ROOT, "public/dictionaries/ko-en-core");
const SHARDS = 64;
const SEARCH_SHARDS = 32;
const HANGUL = /^[가-힣]/;

const clean = (w) => w.replace(/\d+$/, "").replace(/^-|-$/g, "").trim();

// ------------------------------------------------------------------ TOPIK levels
const levels = {};
const posOf = {};
const hanjaOf = {};
/**
 * NIKL grade × TOPIK band → TOPIK 1–6 (an estimate: neither list gives six levels).
 *   A + 초급 → 1 · A or 초급 → 2 · B + 중급 → 3 · B → 4 · 중급 only → 4 · C + 중급 → 5 · C → 6
 */
function topikLevel(nikl, band) {
  if (nikl === "A") return band === "초급" ? 1 : 2;
  if (band === "초급") return 2;
  if (nikl === "B") return band ? 3 : 4;
  if (nikl === "C") return band ? 5 : 6;
  if (band === "중급") return 4;
  return 0;
}
const POS_KO = { 명사: "n", 의존명사: "n", 대명사: "r", 수사: "m", 동사: "v", 형용사: "a", 부사: "d", 관형사: "b", 감탄사: "e", 조사: "u", 어미: "u", 접사: "k" };
for (const line of fs.readFileSync(path.join(ROOT, "data/ko/topik.tsv"), "utf8").split("\n").slice(1)) {
  const [, word, pos, hanja, , nikl, band] = line.split("\t");
  if (!word) continue;
  const w = clean(word);
  if (!HANGUL.test(w)) continue;
  const lvl = topikLevel((nikl ?? "").trim(), (band ?? "").trim());
  if (lvl && (!levels[w] || lvl < levels[w])) levels[w] = lvl;
  if (POS_KO[pos]) (posOf[w] ??= new Set()).add(POS_KO[pos]);
  if (hanja?.trim()) hanjaOf[w] ??= hanja.trim();
}

// ------------------------------------------------------------------ entries
/** headword → { senses: string[], hanja?, rank } */
const words = new Map();
const add = (w, gloss, hanja, rank) => {
  w = clean(w);
  if (!w || !HANGUL.test(w) || !gloss?.trim() || w.length > 20) return;
  const e = words.get(w) ?? { senses: [], hanja: undefined, rank: 100000 };
  let g = gloss.trim().replace(/\s+/g, " ");
  // Kengdic capitalises glosses ("School", "A book"): learner dictionaries don't.
  g = g.replace(/^(?:An?|The) (?=[a-z])/, "").replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
  if (!e.senses.includes(g) && e.senses.length < 6) e.senses.push(g);
  if (hanja && !e.hanja) e.hanja = hanja;
  e.rank = Math.min(e.rank, rank);
  words.set(w, e);
};

const SQL = await initSqlJs();
const db = new SQL.Database(fs.readFileSync(path.join(ROOT, "data/ko/dongsa-dictionary.sqlite")));
const q = (sql) => {
  const r = db.exec(sql)[0];
  return r ? r.values : [];
};
// Learner-dictionary senses first (krdict), then the standard dictionary / Wiktionary ones. No "hanja" source rows.
// Homographs (먹다 "eat" and 먹다 "be deaf") arrive as separate entries: the one with the most senses
// is the everyday word, so its senses go first.
const groups = new Map();
for (const [lemma, gloss, definition, hanja, src, key] of q(`
  SELECT e.lemma, e.gloss, e.definition, e.hanja, MIN(CASE s.source_id WHEN 'krdict' THEN 0 WHEN 'nikl' THEN 1 ELSE 2 END) AS src, e.source_key
  FROM entries e JOIN entry_sources s ON s.entry_id = e.id
  WHERE s.source_id IN ('krdict', 'nikl', 'wiktionary')
  GROUP BY e.id ORDER BY src, e.id`)) {
  const g = `${lemma}\u0000${src}\u0000${String(key).split(":")[0]}`;
  const list = groups.get(g) ?? [];
  list.push({ lemma, text: gloss || definition, hanja, src });
  groups.set(g, list);
}
for (const list of [...groups.values()].sort((a, b) => a[0].src - b[0].src || b.length - a.length))
  for (const e of list) add(e.lemma, e.text, e.hanja, e.src === 0 ? 1000 : 5000);
const forms = {};
for (const [lemma, form] of q("SELECT lemma, form FROM lexical_forms WHERE source_id IN ('krdict', 'nikl')")) {
  if (form !== lemma && HANGUL.test(form) && form.length <= 12) forms[form] ??= lemma;
}
for (const [lemma, type] of q("SELECT lemma, type FROM lemma_types")) (posOf[lemma] ??= new Set()).add(type === 2 || type === 4 ? "a" : "v");

const KENG_RANK = { A: 2000, B: 6000, C: 9000, D: 12000 };
for (const line of fs.readFileSync(path.join(ROOT, "data/ko/kengdic.tsv"), "utf8").split("\n").slice(1)) {
  const [, surface, hanja, gloss, level] = line.split("\t");
  if (!surface || /\s/.test(surface.trim())) continue; // phrases: kept out of word lookups
  add(surface, gloss, hanja?.trim() || undefined, KENG_RANK[level?.trim()] ?? 50000);
  const w = clean(surface);
  if (!levels[w] && level?.trim() && KENG_RANK[level.trim()]) levels[w] = { A: 2, B: 4, C: 6, D: 6 }[level.trim()];
}
for (const [w, h] of Object.entries(hanjaOf)) if (words.has(w) && !words.get(w).hanja) words.get(w).hanja = h;

// ------------------------------------------------------------------ shards
const shards = Array.from({ length: SHARDS }, (_, i) => ({ v: 1, shard: i, terms: {}, aliases: {} }));
const search = Array.from({ length: SEARCH_SHARDS }, () => ({}));
const addSearch = (key, term, rank) => {
  key = key.toLowerCase().trim();
  if (!key || key.length > 40) return;
  (search[(key.codePointAt(0) ?? 0) % SEARCH_SHARDS][key] ??= []).push([term, rank]);
};
let terms = 0;
for (const [w, e] of words) {
  const m = {};
  if (levels[w]) m.h = [levels[w], 0];
  if (e.rank < 100000) m.f = e.rank;
  const pos = posOf[w] ? [...posOf[w]] : /다$/.test(w) && e.senses.some((s) => /^to /.test(s)) ? ["v"] : ["n"];
  m.p = pos;
  if (e.hanja) m.hj = e.hanja;
  shards[(w.codePointAt(0) ?? 0) % SHARDS].terms[w] = { r: [[0, romanize(w), e.senses.join("\n")]], m };
  terms++;
  if (levels[w] || e.rank < 10000) {
    addSearch(romanize(w).replace(/[^a-z]/g, ""), w, e.rank);
    for (const g of e.senses.slice(0, 2).flatMap((s) => s.split(/[;,]/))) addSearch(g.replace(/^to /, "").replace(/\(.*?\)/g, "").trim(), w, e.rank + 1);
  }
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
fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(
    {
      id: "ko-en-core",
      title: "Korean–English (KRDict · Kengdic)",
      version,
      builtAt: new Date().toISOString().slice(0, 10),
      shardCount: SHARDS,
      shardKey: "codePointAt(0) % shardCount",
      searchShardCount: SEARCH_SHARDS,
      source: {
        title: "Korean–English (KRDict · Kengdic)",
        revision: version,
        author: "National Institute of Korean Language; Joe Speigle and Kengdic contributors",
        attribution:
          "Verb and adjective senses: 한국어기초사전 (Korean–English Learners' Dictionary) and 표준국어대사전, National Institute of Korean Language, CC BY-SA 2.0 KR, adapted by @dongsa/dictionary. Other words: Kengdic, MPL 2.0. TOPIK levels estimated from the NIKL learner vocabulary list and the TOPIK vocabulary list.",
        url: "https://krdict.korean.go.kr/",
      },
      sources: [{ id: "ko-en", title: "Korean–English (KRDict · Kengdic)", role: "lexicon", glossLanguage: "en", license: "CC BY-SA 2.0 KR (NIKL), MPL 2.0 (Kengdic)", lang: "en", isFallbackEnglish: false }],
      counts: { terms, withHsk: Object.keys(levels).length, forms: Object.keys(forms).length, perSource: { "ko-en": terms } },
      files,
      searchFiles,
    },
    null,
    2,
  ),
);
fs.mkdirSync(path.join(OUT_ROOT, "public/data"), { recursive: true });
fs.writeFileSync(path.join(OUT_ROOT, "public/data/levels.json"), JSON.stringify(Object.fromEntries(Object.entries(levels).map(([w, l]) => [w, [l, 0]]))));
fs.writeFileSync(path.join(OUT_ROOT, "public/data/ko-forms.json"), JSON.stringify(forms));
console.log({ terms, levels: Object.keys(levels).length, forms: Object.keys(forms).length }, "bytes", files.reduce((a, f) => a + f.bytes, 0));
