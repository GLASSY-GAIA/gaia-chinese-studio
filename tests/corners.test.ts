import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Strict corner rule: only <button> elements (or elements with role="button") may use a
 * rounded-* utility other than rounded-none. Everything else must be square, except elements marked
 * data-soft-corners (the story dialogue that floats over the game scene, and the in-scene app
 * screens and machines, by request).
 */

function* walk(dir: string): Generator<string> {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (p.endsWith(".tsx")) yield p;
  }
}

/** Opening JSX tags with their full attribute text (balanced braces, quotes and template strings). */
function openingTags(src: string): Array<{ name: string; attrs: string; line: number }> {
  const out: Array<{ name: string; attrs: string; line: number }> = [];
  const re = /<([A-Za-z][\w.]*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length;
    let depth = 0;
    let quote: string | null = null;
    for (; i < src.length; i++) {
      const c = src[i];
      if (quote) {
        if (c === quote && src[i - 1] !== "\\") quote = null;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === ">" && depth === 0) break;
    }
    out.push({ name: m[1], attrs: src.slice(m.index, i), line: src.slice(0, m.index).split("\n").length });
  }
  return out;
}

describe("strict corner rule", () => {
  it("never rounds a non-button element", () => {
    const offenders: string[] = [];
    for (const file of walk(path.join(__dirname, "..", "src"))) {
      const src = fs.readFileSync(file, "utf8");
      for (const t of openingTags(src)) {
        if (!/\brounded(?!-none)(-[\w[\]./]+)?\b/.test(t.attrs)) continue;
        const isButton = t.name === "button" || t.name === "Button" || /role="button"/.test(t.attrs) || /\bdata-soft-corners\b/.test(t.attrs);
        if (!isButton) offenders.push(`${path.relative(process.cwd(), file)}:${t.line} <${t.name}>`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("has no blurred shadows or glassmorphism", () => {
    const bad: string[] = [];
    for (const file of walk(path.join(__dirname, "..", "src"))) {
      const src = fs.readFileSync(file, "utf8");
      if (/\b(shadow-(sm|md|lg|xl|2xl)|backdrop-blur)\b/.test(src)) bad.push(file);
    }
    expect(bad).toEqual([]);
  });
});
