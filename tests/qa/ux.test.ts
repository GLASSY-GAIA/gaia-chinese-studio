import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BRAND_TOKENS, CJK, ED, LATIN, SRC, editionCssVars, read, rel, walk } from "./helpers";

/** Opening JSX tags with their attribute text (balanced braces, quotes and template strings). */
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

const HEX = /^#[0-9a-f]{6}$/i;
function hsl(h: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [hh * 60, s, l];
}

describe(`Domain 1 · UI/UX design system [${ED}]`, () => {
  it("TC-UX-01 the stylesheet squares every element (only <button> may opt back into rounding)", () => {
    const css = read("src/app/globals.css");
    expect(css).toMatch(/\*,\s*\*::before,\s*\*::after\s*\{\s*border-radius:\s*0/);
    expect(css).toMatch(/input,\s*select,\s*textarea,\s*progress,\s*meter\s*\{\s*border-radius:\s*0/);
  });

  it("TC-UX-02 no non-button JSX element carries a rounded-* utility", () => {
    const offenders: string[] = [];
    for (const f of walk(SRC, [".tsx"]))
      for (const t of openingTags(fs.readFileSync(f, "utf8"))) {
        if (!/\brounded(?!-none)(-[\w[\]./]+)?\b/.test(t.attrs)) continue;
        if (t.name === "button" || t.name === "Button" || /role="button"/.test(t.attrs)) continue;
        offenders.push(`${rel(f)}:${t.line} <${t.name}>`);
      }
    expect(offenders).toEqual([]);
  });

  it("TC-UX-03 ink borders are 1.5px solid and floating cards cast a hard 3px 3px 0 shadow", () => {
    const v = editionCssVars();
    const resolve = (x = "") => x.replace(/var\((--[\w-]+)\)/g, (_, n: string) => v[n] ?? n);
    expect(resolve(v["--border-ink"])).toMatch(/^1\.5px solid #[0-9a-f]{6}$/i);
    expect(resolve(v["--shadow-hard"])).toMatch(/^3px 3px 0 #[0-9a-f]{6}$/i);
  });

  it("TC-UX-04 no blurred / glassmorphism shadows in components", () => {
    const bad: string[] = [];
    for (const f of walk(path.join(SRC, "components"), [".tsx"])) {
      const src = fs.readFileSync(f, "utf8");
      src.split("\n").forEach((l, i) => {
        if (/\b(backdrop-blur|shadow-(sm|md|lg|xl|2xl|inner))\b/.test(l)) bad.push(`${rel(f)}:${i + 1}`);
      });
    }
    expect(bad).toEqual([]);
  });

  it.each(BRAND_TOKENS)("TC-UX-05 this app binds %s to a concrete colour", (token) => {
    expect(editionCssVars()[token], `${token} for html[data-edition="${ED}"]`).toMatch(HEX);
  });

  it("TC-UX-06 the four brand bands are distinct colours (tint ≠ soft ≠ mid ≠ strong)", () => {
    const v = editionCssVars();
    const bands = ["--brand-tint-bg", "--brand-soft", "--brand-mid", "--brand-strong"].map((t) => v[t]?.toLowerCase());
    expect(new Set(bands).size).toBe(4);
  });

  it("TC-UX-07 no stray pink / red / purple hex literals in UI chrome outside this app's palette", () => {
    const own = new Set(Object.values(editionCssVars()).flatMap((v) => v.match(/#[0-9a-f]{6}/gi) ?? []).map((h) => h.toLowerCase()));
    const warm = (h: string) => {
      const [H, S, L] = hsl(h);
      return S > 0.35 && L > 0.15 && L < 0.92 && (H >= 275 || H <= 12);
    };
    const hits: string[] = [];
    for (const sub of ["shell", "ui", "sentence", "dictionary", "video", "save", "library", "practice", "speaking", "text", "workspace", "content"])
      for (const f of walk(path.join(SRC, "components", sub), [".tsx", ".ts"]))
        fs.readFileSync(f, "utf8")
          .split("\n")
          .forEach((l, i) => {
            // Brand marks (the Google "G") and error states keep their conventional colours.
            if (/G_FILL|error\s*:/.test(l)) return;
            for (const h of l.match(/#[0-9a-fA-F]{6}\b/g) ?? []) if (warm(h) && !own.has(h.toLowerCase())) hits.push(`${rel(f)}:${i + 1} ${h}`);
          });
    expect(hits).toEqual([]);
  });

  it("TC-UX-08 READ · VIDEO · SAVED · LIBRARY · SPEAKING map to one pixel icon each, shared by nav and panes", () => {
    const icons = read("src/components/icons/SectionPixelIcons.tsx");
    for (const [sec, icon] of Object.entries({ read: "book", video: "clapper", saved: "heart", library: "sprout", speaking: "mic" }))
      expect(icons).toMatch(new RegExp(`${sec}: "${icon}"`));
    const shell = read("src/components/shell/AppShell.tsx");
    const nav = shell.slice(shell.indexOf("const NAV"), shell.indexOf("const PRACTICE"));
    for (const sec of ["read", "video", "saved", "library"]) expect(nav).toContain(`SECTION_ICON.${sec}`);
    expect(shell).toMatch(/const PRACTICE = \{[^}]*icon: SECTION_ICON\.speaking/);
  });

  it.each([
    ["read", "src/components/text/TextStudio.tsx"],
    ["video", "src/components/video/VideoStudio.tsx"],
    ["saved", "src/components/save/SaveView.tsx"],
    ["library", "src/components/library/LibraryView.tsx"],
    ["speaking", "src/components/practice/PracticeView.tsx"],
  ])("TC-UX-09 the %s pane header shows its section icon", (sec, file) => {
    const src = read(file);
    expect(src).toMatch(new RegExp(`data-testid="pane-title"><SectionIcon section="${sec}"`));
  });

  it("TC-UX-10 the SPEAKING pane keeps its header (and icon) while the queue is empty", () => {
    const src = read("src/components/practice/PracticeView.tsx");
    const empty = src.slice(src.indexOf("if (pool.length === 0)"), src.indexOf("if (pool.length === 0)") + 700);
    expect(empty).toContain('data-testid="pane-title"');
    expect(empty).toContain('<SectionIcon section="speaking"');
  });

  it("TC-UX-11 no 'Load sample story' / 'Try sample video' buttons anywhere", () => {
    const bad: string[] = [];
    for (const f of walk(SRC, [".tsx", ".ts", ".json"]))
      if (/Dùng bài mẫu|Thử video mẫu|Load sample story|Try sample video/.test(fs.readFileSync(f, "utf8"))) bad.push(rel(f));
    expect(bad).toEqual([]);
  });

  it("TC-UX-12 pixel icons and sprites render with crisp edges", () => {
    expect(read("src/components/ui/PixelIcon.tsx")).toContain('shapeRendering="crispEdges"');
    expect(read("src/components/pixel/Sprite.tsx")).toMatch(/pixelated|crispEdges/);
  });

  it.runIf(CJK)("TC-UX-13 CJK: an 80×80 stroke-order box drawn from medians at one pen width, with ▶ ↻ ✍ modes", () => {
    const src = read("src/components/sentence/StrokeOrder.tsx");
    expect(src).toMatch(/const BOX = 80;/);
    expect(src).toMatch(/medians/);
    expect(src).not.toMatch(/\.strokes\.map|d=\{[^}]*strokes\[/);
    expect(src).toMatch(/▶/);
    expect(src).toMatch(/↻/);
    expect(src).toMatch(/✍/);
    expect(read("src/components/sentence/DictionaryPanel.tsx")).toContain("<StrokeOrder");
  });

  it.runIf(LATIN)("TC-UX-14 Latin: the dictionary shows WORD FORMS for this language instead of a stroke-order box", () => {
    const panel = read("src/components/sentence/DictionaryPanel.tsx");
    const flag = { en: "EN_APP", es: "IS_ES", vi: "IS_VI", de: "IS_DE", it: "IS_IT" }[ED]!;
    const at = panel.indexOf("<StrokeOrder");
    // Either the app has no stroke box at all, or its own branch comes first in the ternary.
    if (at >= 0) {
      const before = panel.slice(Math.max(0, at - 2500), at);
      expect(before, `${flag} branch before <StrokeOrder>`).toMatch(new RegExp(`\\b${flag}\\b|\\bEN_APP\\b`));
    }
    if (ED === "en") expect(read("src/config/appEdition.ts")).toMatch(/IS_LATIN|IS_EN/);
  });

  it("TC-UX-15 the floating soundtrack player hides the YouTube iframe off screen and collapses to a ♪ i/N pill", () => {
    const src = read("src/components/shell/YouTubeBgm.tsx");
    expect(src).toMatch(/fixed -left-\[9999px\] h-\[1px\] w-\[1px\] opacity-0/);
    expect(src).toMatch(/`\$\{ytTrack \+ 1\}\/\$\{n\}`/);
    expect(src).toContain("♪ {badge}");
    expect(src).toMatch(/SPEAKING/);
  });

  it("TC-UX-16 every built-in soundtrack is named 'Title · Subtitle (N tracks)' with N = its chapter count", async () => {
    const { BUILTIN_SOUNDTRACKS } = await import("@/lib/audio/bgm-catalog");
    for (const s of BUILTIN_SOUNDTRACKS) {
      const title = s.title();
      const m = title.match(/^(.+) · (.+) \((\d+) (tracks|bài)\)$/);
      expect(m, title).not.toBeNull();
      expect(Number(m![3]), title).toBe(s.chapters.length);
    }
  });

  it("TC-UX-17 Gaia Garden has 20 plants + 20 animals", async () => {
    const { GARDEN_CATALOG } = await import("@/lib/garden/catalog");
    expect(GARDEN_CATALOG.filter((c) => c.type === "tree")).toHaveLength(20);
    expect(GARDEN_CATALOG.filter((c) => c.type === "animal")).toHaveLength(20);
  });

  it("TC-UX-18 garden sprites scale 52 → 72 → 96 → 128 px across the four stages", async () => {
    const { SPRITE_PX, spritePx } = await import("@/lib/garden/catalog");
    expect([...SPRITE_PX]).toEqual([52, 72, 96, 128]);
    for (const type of ["tree", "animal"] as const) {
      const sizes = ([1, 2, 3, 4] as const).map((s) => spritePx(s, type));
      expect(sizes, type).toEqual([...sizes].sort((a, b) => a - b));
      expect(sizes[3]).toBe(128);
    }
  });
});
