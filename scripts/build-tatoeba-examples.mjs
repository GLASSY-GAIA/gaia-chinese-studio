#!/usr/bin/env node
/**
 * Compiles the bundled Tatoeba example sentences into public/dictionaries/tatoeba-zh-vi/.
 *
 *   node scripts/build-tatoeba-examples.mjs [--src data/tatoeba] [--shards 16]
 *   node scripts/build-tatoeba-examples.mjs --lang eng   (Chinese–English: data/tatoeba-en → tatoeba-zh-en)
 *   node scripts/build-tatoeba-examples.mjs --lang jpn|kor|fra|deu|ita|rus|ara|spa|por|hin|dan|tgl   (data/tatoeba-ja|… → tatoeba-zh-ja|…)
 *   node scripts/build-tatoeba-examples.mjs --lang cmn   (monolingual: Chinese side of data/tatoeba-en → tatoeba-zh-zh)
 *
 * With --lang eng the translation column is English (the `vi` field of each entry holds the
 * workspace-language translation), sentences longer than 32 characters are skipped, and each
 * sentence is only filed under characters for which it is among the --cap shortest examples,
 * which keeps the bundle small.
 *
 * Input: every *.tsv in --src, one sentence pair per line, `vie <TAB> cmn_Hans|cmn_Hant <TAB>
 * Vietnamese <TAB> Chinese` (the Tatoeba Challenge layout; columns 1–2 are language codes, the
 * order of the two texts follows them). Traditional lines are converted to Simplified with
 * opencc-js, pinyin comes from pinyin-pro (word-joined, tone sandhi on), duplicates are dropped.
 *
 * Output: manifest.json + shard_XX.json + LICENSE.md. A sentence is written to the shard of
 * every distinct Han character it contains (code point % shards), so a lookup for any term reads
 * the one shard of its first character. Tatoeba sentences are CC BY 2.0 FR: keep LICENSE.md.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import * as OpenCC from "opencc-js";
import { pinyin as pinyinPro } from "pinyin-pro";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const LANG = args.lang ?? "vie";
/** Tatoeba (ISO 639-3) → workspace code. */
const WS = { vie: "vi", eng: "en", jpn: "ja", kor: "ko", fra: "fr", deu: "de", ita: "it", rus: "ru", ara: "ar", spa: "es", por: "pt", hin: "hi", dan: "da", tgl: "tl", cmn: "zh" }[LANG];
if (!WS) throw new Error(`unknown --lang ${LANG}`);
const EN = LANG !== "vie"; // every non-Vietnamese bundle is capped (small) like the English one
const LANG_NAME = { vi: "Vietnamese", en: "English", ja: "Japanese", ko: "Korean", fr: "French", de: "German", it: "Italian", ru: "Russian", ar: "Arabic", es: "Spanish", pt: "Portuguese", hi: "Hindi", da: "Danish", tl: "Tagalog", zh: "Chinese" }[WS];
/** cmn: monolingual Chinese examples (zh workspace): the Chinese side of the English pairs, no translation. */
const MONO = WS === "zh";
const SRC = path.resolve(args.src ?? (WS === "vi" ? "data/tatoeba" : MONO ? "data/tatoeba-en" : `data/tatoeba-${WS}`));
const OUT = path.resolve(args.out ?? `public/dictionaries/tatoeba-zh-${WS}`);
const SHARDS = Number(args.shards ?? 16);
const CAP = Number(args.cap ?? (EN ? 24 : Infinity));
const MAX_LEN = EN ? 32 : Infinity;
const HAN = /\p{Script=Han}/u;
const t2s = OpenCC.Converter({ from: "tw", to: "cn" });

/** Word-joined tone-marked pinyin: "Tā xiànzài zài yīyuàn." */
function sentencePinyin(zh) {
  const seg = new Intl.Segmenter("zh", { granularity: "word" });
  const parts = [];
  for (const { segment } of seg.segment(zh)) {
    if (HAN.test(segment)) parts.push(pinyinPro(segment, { toneType: "symbol", toneSandhi: true, type: "array" }).join(""));
    else if (segment.trim()) parts.push(segment.trim());
  }
  const FW = { "，": ",", "。": ".", "！": "!", "？": "?", "、": ",", "；": ";", "：": ":", "“": "\"", "”": "\"", "（": "(", "）": ")" };
  return parts
    .join(" ")
    .replace(/[，。！？、；：“”（）]/g, (c) => FW[c])
    .replace(/\s+([,.!?;:)])/g, "$1")
    .replace(/\(\s+/g, "(");
}

const pairs = [];
for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith(".tsv")).sort()) {
  for (const line of fs.readFileSync(path.join(SRC, file), "utf8").split("\n")) {
    const cols = line.split("\t");
    if (cols.length < 4) continue;
    const [l1, l2, a, b] = cols;
    if (!/^cmn_Han[st]$/.test(l1) && !/^cmn_Han[st]$/.test(l2)) continue; // skip lzh / yue / wuu / Bopomofo lines
    const zhFirst = l1.startsWith("cmn");
    const zhRaw = (zhFirst ? a : b).trim();
    const vi = (zhFirst ? b : a).trim();
    const zhLang = zhFirst ? l1 : l2;
    if (!zhRaw || !vi || !HAN.test(zhRaw) || [...zhRaw].length > MAX_LEN) continue;
    pairs.push({ zh: /Hant|Bopo/.test(zhLang) ? t2s(zhRaw) : zhRaw, vi: MONO ? "" : vi });
  }
}

const seen = new Set();
const entries = [];
for (const p of pairs) {
  const key = p.zh.replace(/[\s\p{P}]/gu, "");
  if (seen.has(key)) continue;
  seen.add(key);
  const id = "tatoeba:" + createHash("sha1").update(p.zh).digest("hex").slice(0, 10);
  entries.push({ id, zh: p.zh, pinyin: sentencePinyin(p.zh), vi: p.vi, source: "tatoeba" });
}

// Per character, keep the CAP shortest sentences (all of them when CAP is Infinity).
const byChar = new Map();
for (const e of entries) for (const c of new Set([...e.zh].filter((c) => HAN.test(c)))) (byChar.get(c) ?? byChar.set(c, []).get(c)).push(e);
const keep = new Map(); // entry -> Set(char)
for (const [c, list] of byChar) {
  list.sort((a, b) => a.zh.length - b.zh.length || (a.id < b.id ? -1 : 1));
  for (const e of list.slice(0, CAP)) (keep.get(e) ?? keep.set(e, new Set()).get(e)).add(c);
}
const shards = Array.from({ length: SHARDS }, () => []);
for (const e of entries) {
  const chars = keep.get(e);
  if (!chars) continue;
  const idx = new Set([...chars].map((c) => c.codePointAt(0) % SHARDS));
  for (const i of idx) shards[i].push(e);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const files = [];
shards.forEach((list, i) => {
  const name = `shard_${String(i).padStart(2, "0")}.json`;
  fs.writeFileSync(path.join(OUT, name), JSON.stringify({ v: 1, shard: i, entries: list }));
  files.push({ name, entries: list.length });
});
const version = createHash("sha1").update(JSON.stringify(EN ? shards : entries)).digest("hex").slice(0, 12);
const manifest = {
  id: `tatoeba-zh-${WS}`,
  version,
  builtAt: new Date().toISOString(),
  shardCount: SHARDS,
  count: keep.size,
  license: "CC BY 2.0 FR",
  attribution: WS === "vi" ? "Câu ví dụ từ Tatoeba (https://tatoeba.org), giấy phép CC BY 2.0 FR." : "Example sentences from Tatoeba (https://tatoeba.org), CC BY 2.0 FR.",
  files,
};
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
fs.writeFileSync(
  path.join(OUT, "LICENSE.md"),
  `# Tatoeba example sentences\n\nThe ${keep.size} Chinese–${LANG_NAME} sentence pairs in this folder come from the Tatoeba\nproject (https://tatoeba.org), via the Tatoeba Challenge ${LANG}–zho ${EN ? "test + dev " : ""}release, and are licensed\nunder Creative Commons Attribution 2.0 France (CC BY 2.0 FR,\nhttps://creativecommons.org/licenses/by/2.0/fr/). Contributors are listed on each sentence's\nTatoeba page. Changes: Traditional characters converted to Simplified, pinyin added with\npinyin-pro, duplicates removed.\n`,
);
console.log(`${manifest.id}: ${keep.size} sentences → ${SHARDS} shards (${version})`);
