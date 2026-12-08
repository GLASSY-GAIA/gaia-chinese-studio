import { normalizeChineseText, type NormalizeOptions } from "./normalizeChineseText";

/*
 * Rebuild the paragraphs of Chinese text whose lines were broken by layout (OCR, PDF copies,
 * screenshots of a page):
 *   1. normalizeChineseText() first (standard code points, tidy spaces)
 *   2. a blank line stays a paragraph break (\n\n)
 *   3. a line that starts with an indent (2+ spaces, tabs or full-width spaces) starts a paragraph
 *   4. a single \n stays a break only when the line before ends a sentence (。！？”」』…) AND is
 *      clearly short (under 72% of the block's median line length): the last line of a paragraph
 *   5. every other line break between Chinese characters (or Japanese kana) is joined with no space;
 *      elsewhere (Korean eojeol, Latin words) it becomes one space
 *   6. no space before ，。？！
 *   7. 3+ newlines collapse to \n\n
 */

const INDENT = ""; // survives normalizeChineseText, which trims each line
const SENTENCE_END = /[。！？!?”」』…]$/;
// Han plus kana (and ー): a Japanese line broken mid-word (コー / ヒー) joins with no space too.
const HAN = "\\u4e00-\\u9fff\\u3400-\\u4dbf\\u3040-\\u30ff\\u31f0-\\u31ff\\uff66-\\uff9f";

function median(ns: number[]): number {
  if (!ns.length) return 0;
  const s = [...ns].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

const visibleLength = (l: string) => [...l.replace(/\s+/g, "")].length;

export function formatChineseParagraphs(input: string, opts: NormalizeOptions = { joinHanSpaces: true }): string {
  if (!input) return "";
  // Mark indented lines before normalizing trims them.
  const marked = input
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => (/^[ \t　]{2,}\S/.test(l) || /^\t\S/.test(l) || /^　\S/.test(l) ? INDENT + l.trimStart() : l))
    .join("\n");
  const text = normalizeChineseText(marked, opts);

  const blocks = text.split(/\n\s*\n/);
  const out = blocks.map((block) => {
    const lines = block.split("\n").filter((l) => l.trim());
    if (lines.length <= 1) return lines.join("").replace(INDENT, "");
    const med = median(lines.map((l) => visibleLength(l.replace(INDENT, ""))));
    let acc = lines[0].replace(INDENT, "");
    for (let i = 1; i < lines.length; i++) {
      const prev = lines[i - 1].replace(INDENT, "");
      const line = lines[i];
      const indented = line.startsWith(INDENT);
      const body = line.replace(INDENT, "");
      const shortEnd = SENTENCE_END.test(prev) && visibleLength(prev) < med * 0.72;
      // \u0002 marks a soft (layout) break, resolved below.
      acc += (indented || shortEnd ? "\n" : "\u0002") + body;
    }
    // Soft breaks: Chinese on both sides → joined with nothing; otherwise one space.
    return acc
      .replace(new RegExp(`([${HAN}，。！？、；：”」』）])\\u0002([${HAN}“「『（])`, "g"), "$1$2")
      .replace(new RegExp(`([${HAN}])\\u0002`, "g"), "$1")
      .replace(new RegExp(`\\u0002([${HAN}])`, "g"), "$1")
      .replace(/\u0002/g, " ");
  });

  return out
    .join("\n\n")
    .replace(/[ \t]+([，。？！,?!])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
