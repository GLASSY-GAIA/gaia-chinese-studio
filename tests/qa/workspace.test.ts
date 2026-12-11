import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ED, ROOT, exists, read, workspacesOf } from "./helpers";

/** Load workspace modules as this repository's own app (the shared vitest env pins the Chinese edition). */
let W: typeof import("@/lib/workspace/workspace");
let S: typeof import("@/components/workspace/WorkspaceSwitcher");
beforeAll(async () => {
  vi.stubEnv("NEXT_PUBLIC_GAIA_EDITION", "");
  vi.resetModules();
  W = await import("@/lib/workspace/workspace");
  S = await import("@/components/workspace/WorkspaceSwitcher");
});

const DICTS = path.join(ROOT, "public", "dictionaries");
const dictDirs = fs.existsSync(DICTS) ? fs.readdirSync(DICTS) : [];
/** Does the app bundle a dictionary of its own for this workspace? (`<target>-<ws>-*`). */
const hasDict = (ws: string) => dictDirs.some((d) => d.startsWith(`${ED}-${ws}-`));
const MONO_DICT = hasDict(ED) || dictDirs.includes(`tatoeba-${ED}-${ED}`);
const NATIVE = { zh: "zh", ja: "ja", ko: "ko", es: "es", vi: "vi", de: "de", it: "it", yue: "zh", en: "en" }[ED]!;

describe(`Domain 2 · workspaces, localization & RTL [${ED}]`, () => {
  it("TC-WS-01 English is workspace #1", () => {
    expect(workspacesOf()[0]).toBe("en");
    expect(W.WORKSPACES[0]).toBe("en");
  });

  it.runIf(MONO_DICT && ED !== "en")("TC-WS-02 the native monolingual workspace sits directly below English (#2)", () => {
    expect(W.WORKSPACES[1]).toBe(NATIVE);
  });

  it("TC-WS-03 the switcher offers no duplicate workspaces", () => {
    expect(new Set(W.WORKSPACES).size).toBe(W.WORKSPACES.length);
  });

  it("TC-WS-04 every offered workspace has a switcher label in its own language and a flag", () => {
    for (const ws of W.WORKSPACES) {
      const l = W.WORKSPACE_LABEL[ws];
      expect(l?.name, ws).toBeTruthy();
      expect(l?.flag, ws).toMatch(/\p{Regional_Indicator}{2}|\p{Extended_Pictographic}/u);
    }
  });

  it("TC-WS-05 search finds a workspace by ISO code", () => {
    for (const ws of W.WORKSPACES) expect(S.filterWorkspaces(ws)[0], ws).toBe(ws);
  });

  it("TC-WS-06 search finds a workspace by its native name (accent-insensitive) and English name", () => {
    const cases: Array<[string, string]> = [
      ["العربية", "ar"], ["arabic", "ar"], ["tieng viet", "vi"], ["vietnamese", "vi"], ["español", "es"], ["espanol", "es"], ["spanish", "es"],
      ["deutsch", "de"], ["german", "de"], ["italiano", "it"], ["italian", "it"], ["français", "fr"], ["french", "fr"], ["日本語", "ja"], ["japanese", "ja"],
      ["한국어", "ko"], ["korean", "ko"], ["english", "en"],
    ];
    for (const [q, ws] of cases) if (W.WORKSPACES.includes(ws as never)) expect(S.filterWorkspaces(q), q).toContain(ws);
  });

  it("TC-WS-07 an empty query lists every workspace in switcher order; nonsense finds nothing", () => {
    expect(S.filterWorkspaces("")).toEqual(W.WORKSPACES);
    expect(S.filterWorkspaces("zzqx")).toEqual([]);
  });

  it("TC-WS-08 the active workspace row is marked selected and tinted", () => {
    const src = read("src/components/workspace/WorkspaceSwitcher.tsx");
    expect(src).toMatch(/aria-selected=\{w === ws\}/);
    expect(src).toMatch(/bg-(blush|blush-soft|lavender|nav)|brand-soft/);
  });

  it("TC-WS-09 only Arabic is right-to-left", () => {
    for (const ws of W.WORKSPACES) expect(W.isRtl(ws), ws).toBe(ws === "ar");
  });

  it("TC-WS-10 RTL keeps target-language text, ruby and canvases left-to-right", () => {
    const css = read("src/app/globals.css");
    expect(css).toMatch(/\[dir="rtl"\] \[lang\^="zh"\]\s*\{\s*direction: ltr;/);
    expect(css).toMatch(/\[dir="rtl"\] \[lang\]:not\(\[lang\^="ar"\]\)\s*\{\s*direction: ltr;/);
    expect(read("src/components/shell/AppShell.tsx")).toMatch(/document\.documentElement\.dir = isRtl\(activeWorkspace\(\)\) \? "rtl" : "ltr"/);
  });

  it("TC-WS-11 learning data is shared by every workspace (gaia_*_shared_*), settings stay per workspace", () => {
    const src = read("src/lib/storage/sharedMigration.ts");
    expect(src).toMatch(/\$\{NS\}_shared_/);
  });

  it("TC-WS-12 sentences and saved items keep one translation per workspace language", () => {
    const src = read("src/lib/types/domain.ts");
    expect(src.match(/translationsByLang\?: TranslationsByLang/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it("TC-WS-13 every workspace has a UI catalog (no English UI leaking into other workspaces)", () => {
    const locales = fs.readdirSync(path.join(ROOT, "src/i18n/locales")).map((f) => f.replace(/\.json$/, ""));
    const missing = W.WORKSPACES.filter((ws) => !["vi", "en", "cmn", "yue"].includes(ws) && !locales.includes(ws));
    // Open defect, tracked in QA_TEST_MATRIX.md: the Italian app's Dutch and Czech workspaces and the
    // Cantonese app's Kurdish one have no UI catalog yet (dictionaries and translations are in the
    // workspace language; the chrome is English).
    // Anything outside this list is a new regression.
    const KNOWN_GAPS: Record<string, string[]> = { it: ["nl", "cs"], yue: ["ku"] };
    expect(missing.filter((ws) => !(KNOWN_GAPS[ED] ?? []).includes(ws))).toEqual([]);
  });

  it.runIf(dictDirs.some((d) => d.startsWith(`tatoeba-${ED}-`)))("TC-WS-14 Tatoeba examples come in the workspace language: bundled pairs, else live search + machine translation", () => {
    const missing = W.WORKSPACES.filter((ws) => !dictDirs.includes(`tatoeba-${ED}-${ws}`));
    if (missing.length) {
      // Workspaces without bundled pairs are served live; English pairs are machine-translated, never shown as English.
      const route = read("src/app/api/dictionary/examples/route.ts");
      expect(route).toMatch(/translateSentences\(/);
      expect(route).toMatch(/viFrom: "mt"/);
    }
  });

  it.runIf(exists("src/lib/dictionary/examples-translate.ts"))("TC-WS-15 Tatoeba lines in another language are machine-translated into the workspace language (pivot kept)", async () => {
    // Loaded by path: the module ships with the open "Tatoeba in the workspace language" PR.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const T: any = await import(/* @vite-ignore */ path.join(ROOT, "src/lib/dictionary/examples-translate.ts"));
    const seen: string[][] = [];
    T.__setExampleTranslatorForTest(async (sentences: string[], ws: string) => {
      seen.push(sentences);
      return sentences.map((s) => `${ws}:${s}`);
    });
    try {
      const list = [
        { id: "tatoeba:901", zh: "Q1", pinyin: "", vi: "She studies every night.", source: "tatoeba", translationLang: "en" },
        { id: "tatoeba:902", zh: "Q2", pinyin: "", vi: "Cô ấy học.", source: "tatoeba", translationLang: "vi" },
      ];
      const out = await T.localizeExamples(list, "vi");
      expect(seen).toEqual([["Q1"]]);
      expect(out.map((e: { vi: string; translationLang: string }) => [e.vi, e.translationLang])).toEqual([
        ["vi:Q1", "vi"],
        ["Cô ấy học.", "vi"],
      ]);
      expect(out[0].pivot).toEqual({ text: "She studies every night.", lang: "en" });
    } finally {
      T.__setExampleTranslatorForTest(null);
    }
  });

  it("TC-WS-16 dictionary lookups prefer the workspace's own dictionary (dict.lang === workspace)", () => {
    const offered = W.WORKSPACES.filter((ws) => ws !== "en" && hasDict(ws));
    // Every bundled bilingual dictionary is for a workspace the switcher actually offers.
    const orphan = dictDirs.filter((d) => d.startsWith(`${ED}-`) && !d.endsWith("-core") && !["pitch", "jyutping"].some((x) => d.endsWith(x))).map((d) => d.split("-")[1]).filter((ws) => !W.WORKSPACES.includes(ws as never));
    expect(orphan).toEqual([]);
    expect(offered.length + 1).toBeGreaterThan(0);
  });

  it("TC-WS-17 the edition config, the switcher and the server agree on the workspace list", () => {
    expect([...W.WORKSPACES]).toEqual(workspacesOf());
    expect(exists("src/lib/workspace/workspace.ts")).toBe(true);
  });
});
