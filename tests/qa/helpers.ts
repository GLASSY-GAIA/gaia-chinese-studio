/**
 * Shared helpers for the cross-app QA suite (tests/qa). The same files run in all nine Gaia Studio
 * repositories; each test reads which app it is in from src/config/appEdition.ts (REPO_EDITION) and
 * runs or skips itself accordingly. Test ids (TC-UX-…, TC-WS-…, TC-FN-…, TC-PF-…) match QA_TEST_MATRIX.md.
 */
import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(__dirname, "..", "..");
export const SRC = path.join(ROOT, "src");
export const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
export const exists = (rel: string) => fs.existsSync(path.join(ROOT, rel));
export const json = <T = unknown>(rel: string): T => JSON.parse(read(rel)) as T;

/** The app this repository builds ("zh", "ja", "ko", "en", "es", "yue", "vi", "de", "it"). */
export const ED = read("src/config/appEdition.ts").match(/REPO_EDITION: EditionId = "(\w+)"/)![1];
export const CJK = ["zh", "ja", "ko", "yue"].includes(ED);
export const LATIN = !CJK;
/** The language being learned (yue is Cantonese, written in Chinese characters). */
export const TARGET = ED;

export function* walk(dir: string, exts = [".ts", ".tsx"]): Generator<string> {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p, exts);
    else if (exts.some((x) => p.endsWith(x))) yield p;
  }
}
export const rel = (p: string) => path.relative(ROOT, p);

/** The block of src/config/editions.ts that describes this app ("  it: { … },"). */
export function editionBlock(id = ED): string {
  const src = read("src/config/editions.ts");
  const start = src.search(new RegExp(`^  ${id}: \\{$`, "m"));
  if (start < 0) return "";
  const end = src.indexOf("\n  },", start);
  return src.slice(start, end);
}
/** The workspace order this app's switcher shows. */
export function workspacesOf(id = ED): string[] {
  const b = editionBlock(id);
  const m = b.match(/workspaces: \[([^\]]*)\]/);
  if (!m) return [];
  const tail = m[1].includes("...ORDER_TAIL") ? (read("src/config/editions.ts").match(/const ORDER_TAIL[^=]*= \[([^\]]*)\]/)?.[1] ?? "") : "";
  return `${m[1]},${tail}`
    .split(",")
    .map((s) => s.trim().replace(/^"|"$/g, ""))
    .filter((s) => s && !s.startsWith("..."));
}

/** Resolved CSS custom properties of `html[data-edition="<id>"]` (later blocks win, like the cascade). */
export function editionCssVars(id = ED): Record<string, string> {
  const css = read("src/app/globals.css");
  const out: Record<string, string> = {};
  const blocks = [...css.matchAll(/(:root|html\[data-edition="[a-z]+"\](?:,\s*html\[data-edition="[a-z]+"\])*)\s*\{([^}]*)\}/g)];
  for (const [, sel, body] of blocks) {
    if (sel !== ":root" && !sel.includes(`"${id}"`)) continue;
    for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].replace(/\/\*.*?\*\//g, "").trim();
  }
  return out;
}

export const BRAND_TOKENS = ["--brand-tint-bg", "--brand-soft", "--brand-mid", "--brand-strong", "--brand-deep-ink", "--brand-on-strong"] as const;
