#!/usr/bin/env node
/**
 * Compiles the bundled Tatoeba example sentences into public/dictionaries/tatoeba-zh-vi/.
 *
 *   node scripts/build-tatoeba-examples.mjs [--src data/tatoeba] [--shards 16]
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
const SRC = path.resolve(args.src ?? "data/tatoeba");
const OUT = path.resolve(args.out ?? "public/dictionaries/tatoeba-zh-vi");
const SHARDS = Number(args.shards ?? 16);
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
    const zhFirst = l1.startsWith("cmn");
    const zhRaw = (zhFirst ? a : b).trim();
    const vi = (zhFirst ? b : a).trim();
    const zhLang = zhFirst ? l1 : l2;
    if (!zhRaw || !vi || !HAN.test(zhRaw)) continue;
    pairs.push({ zh: zhLang.includes("Hant") ? t2s(zhRaw) : zhRaw, vi });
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

const shards = Array.from({ length: SHARDS }, () => []);
for (const e of entries) {
  const idx = new Set([...e.zh].filter((c) => HAN.test(c)).map((c) => c.codePointAt(0) % SHARDS));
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
const version = createHash("sha1").update(JSON.stringify(entries)).digest("hex").slice(0, 12);
const manifest = {
  id: "tatoeba-zh-vi",
  version,
  builtAt: new Date().toISOString(),
  shardCount: SHARDS,
  count: entries.length,
  license: "CC BY 2.0 FR",
  attribution: "Câu ví dụ từ Tatoeba (https://tatoeba.org), giấy phép CC BY 2.0 FR.",
  files,
};
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
fs.writeFileSync(
  path.join(OUT, "LICENSE.md"),
  `# Tatoeba example sentences\n\nThe ${entries.length} Chinese–Vietnamese sentence pairs in this folder come from the Tatoeba\nproject (https://tatoeba.org), via the Tatoeba Challenge vie–zho release, and are licensed\nunder Creative Commons Attribution 2.0 France (CC BY 2.0 FR,\nhttps://creativecommons.org/licenses/by/2.0/fr/). Contributors are listed on each sentence's\nTatoeba page. Changes: Traditional characters converted to Simplified, pinyin added with\npinyin-pro, duplicates removed.\n`,
);
console.log(`tatoeba-zh-vi: ${entries.length} sentences → ${SHARDS} shards (${version})`);
