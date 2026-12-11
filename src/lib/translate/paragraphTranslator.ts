/**
 * Paragraph-level translation with exact line alignment.
 *
 * Sentences are grouped into blocks of 5–10 sentences (about 350–550 characters, ending at a
 * paragraph break when one is near), numbered `[1] …\n[2] …` (blank lines keep the original
 * `\n\n` paragraph breaks) and sent as ONE request, so the translator sees the whole passage and
 * keeps pronouns, names, tense and register consistent. The `[n]` / `【n】` markers that come back
 * are parsed into one translation per sentence. Anything misaligned (a missing, duplicated or
 * empty number) is retried as a small numbered sub-block of 2–3 sentences, and finally line by
 * line (each in parallel), so a translation never lands under a neighbouring sentence.
 *
 * Pure: the caller supplies `translate(numberedBlock)`: the LLM, the Google mirrors (one multi-line
 * request), or the browser fallback.
 */

export interface ParagraphItem {
  text: string;
  /** Paragraph index in the source; a change starts a new paragraph (blank line in the block). */
  paragraph?: number;
}

export interface GroupOptions {
  minSentences?: number;
  maxSentences?: number;
  minChars?: number;
  maxChars?: number;
}

const DEFAULTS: Required<GroupOptions> = { minSentences: 5, maxSentences: 10, minChars: 350, maxChars: 550 };

/** Sentence index ranges [start, end) for each block. */
export function groupBlocks(items: ParagraphItem[], opts: GroupOptions = {}): Array<[number, number]> {
  const o = { ...DEFAULTS, ...opts };
  // A source where every line is its own "paragraph" (subtitles) has no real paragraph breaks.
  const paras = usefulParagraphs(items);
  const blocks: Array<[number, number]> = [];
  let start = 0;
  let chars = 0;
  for (let i = 0; i < items.length; i++) {
    chars += items[i].text.length;
    const count = i - start + 1;
    const last = i === items.length - 1;
    const nextChars = last ? 0 : items[i + 1].text.length;
    const paraEnd = paras && !last && items[i + 1].paragraph !== items[i].paragraph;
    const close =
      last ||
      count >= o.maxSentences ||
      chars + nextChars > o.maxChars ||
      (count >= o.minSentences && chars >= o.minChars) ||
      (paraEnd && count >= o.minSentences && chars >= o.minChars * 0.6);
    if (close) {
      blocks.push([start, i + 1]);
      start = i + 1;
      chars = 0;
    }
  }
  return blocks;
}

function usefulParagraphs(items: ParagraphItem[]): boolean {
  if (items.some((x) => x.paragraph == null)) return false;
  const distinct = new Set(items.map((x) => x.paragraph)).size;
  return distinct > 1 && distinct < items.length;
}

const flat = (s: string) => s.replace(/\s*\n+\s*/g, " ").trim();

/** `[1] …\n[2] …`, with a blank line wherever the paragraph changes. Numbers start at 1 in every block. */
export function numberBlock(items: ParagraphItem[]): string {
  const paras = usefulParagraphs(items);
  return items.map((x, k) => `${k && paras && x.paragraph !== items[k - 1].paragraph ? "\n" : ""}[${k + 1}] ${flat(x.text)}`).join("\n");
}

const MARKER = /^\s*(?:\[\s*([0-9０-９]{1,3})\s*\]|【\s*([0-9０-９]{1,3})\s*】|［\s*([0-9０-９]{1,3})\s*］)\s*[:：.)、]?\s*/;
const toAscii = (d: string) => d.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

/**
 * Translated block → one string per sentence (null where the number is missing, duplicated or
 * empty). Unmarked lines continue the previous number; markers in the middle of a line (Google
 * sometimes joins lines) split it.
 */
export function parseNumbered(out: string, count: number): Array<string | null> {
  const parts = new Map<number, string[]>();
  const dup = new Set<number>();
  let cur = 0;
  // Split before every marker so "[1] a [2] b" on one line still separates.
  const pieces = out.replace(/\r/g, "").split(/(?=\[\s*[0-9０-９]{1,3}\s*\]|【\s*[0-9０-９]{1,3}\s*】|［\s*[0-9０-９]{1,3}\s*］)|\n/);
  for (const raw of pieces) {
    if (!raw.trim()) continue;
    const m = raw.match(MARKER);
    if (m) {
      const n = Number(toAscii(m[1] ?? m[2] ?? m[3]));
      if (n < 1 || n > count) {
        cur = 0;
        continue;
      }
      if (parts.has(n)) dup.add(n);
      else parts.set(n, []);
      cur = n;
      const rest = raw.slice(m[0].length).trim();
      if (rest) parts.get(n)!.push(rest);
    } else if (cur) parts.get(cur)!.push(raw.trim());
  }
  return Array.from({ length: count }, (_, k) => {
    const n = k + 1;
    const p = parts.get(n);
    if (!p || dup.has(n)) return null;
    const s = p.join(" ").trim();
    return s || null;
  });
}

export type BlockTranslator = (numbered: string, count: number) => Promise<string | null>;

export interface ParagraphOptions extends GroupOptions {
  /** Parallel blocks (default 4). */
  concurrency?: number;
  /** Sub-block size for retrying misaligned lines (default 3). */
  retrySize?: number;
}

async function pool<T>(items: T[], n: number, fn: (t: T) => Promise<void>): Promise<void> {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) await fn(items[next++]);
    }),
  );
}

async function run(items: ParagraphItem[], translate: BlockTranslator): Promise<Array<string | null>> {
  let out: string | null = null;
  try {
    out = await translate(numberBlock(items), items.length);
  } catch {
    out = null;
  }
  if (!out?.trim()) return items.map(() => null);
  const parsed = parseNumbered(out, items.length);
  // One sentence sent without its marker coming back: the whole answer is that sentence.
  if (items.length === 1 && !parsed[0]) return [flat(out.replace(MARKER, "")) || null];
  return parsed;
}

/** Runs of consecutive missing indices, cut into pieces of at most `size`. */
function missingRuns(got: Array<string | null>, size: number): number[][] {
  const runs: number[][] = [];
  let cur: number[] = [];
  got.forEach((g, i) => {
    if (g == null) {
      cur.push(i);
      if (cur.length === size) (runs.push(cur), (cur = []));
    } else if (cur.length) (runs.push(cur), (cur = []));
  });
  if (cur.length) runs.push(cur);
  return runs;
}

/**
 * Translate every sentence, paragraph by paragraph. Returns one translation per input (null when
 * even the single-line retry failed), always in input order.
 */
export async function translateParagraphs(items: ParagraphItem[], translate: BlockTranslator, opts: ParagraphOptions = {}): Promise<Array<string | null>> {
  const result: Array<string | null> = items.map(() => null);
  const live = items.map((x, i) => ({ ...x, i })).filter((x) => x.text.trim());
  const retrySize = Math.max(1, opts.retrySize ?? 3);
  const blocks = groupBlocks(live, opts);
  await pool(blocks, opts.concurrency ?? 4, async ([a, b]) => {
    const block = live.slice(a, b);
    const got = await run(block, translate);
    // Misaligned lines: small numbered sub-blocks (2–3 sentences, still some context), then one by one.
    // The retries of one block run in parallel (Promise.allSettled), so a misaligned block costs one
    // extra round trip, not one per sentence.
    if (block.length > 1) {
      const runs = missingRuns(got, retrySize).filter((idx) => idx.length >= 2 && idx.length < block.length); // the same request again would answer the same
      await Promise.allSettled(
        runs.map(async (idx) => {
          const sub = await run(
            idx.map((k) => block[k]),
            translate,
          );
          idx.forEach((k, j) => (got[k] = sub[j]));
        }),
      );
    }
    const single = block.map((_, k) => k).filter((k) => got[k] == null);
    await Promise.allSettled(
      single.map(async (k) => {
        got[k] = (await run([block[k]], translate))[0];
      }),
    );
    block.forEach((x, k) => (result[x.i] = got[k]));
  });
  return result;
}
