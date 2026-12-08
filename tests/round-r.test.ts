import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { L, LOCALES, MESSAGES, t } from "@/i18n/messages";
import { filterWorkspaces, foldForSearch } from "@/components/workspace/WorkspaceSwitcher";
import { posLabel } from "@/lib/dictionary/core";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "@/lib/samples";
import { splitSentences } from "@/lib/nlp/text";
import { buildFeedback } from "@/lib/speech/feedback";
import { builtinTranslation } from "@/lib/translation/builtin";
import { guessLang } from "@/lib/video/clean";
import { captionsInfo } from "@/lib/video/youtube";
import { STARTER_TITLES } from "@/lib/workspace/seed";
import { __setActiveWorkspaceForTest, detectWorkspace, isRtl, isWorkspace, scoped, workspaceFromCookie, WORKSPACE_LABEL, WORKSPACES } from "@/lib/workspace/workspace";

afterEach(() => __setActiveWorkspaceForTest("vi"));

const NEW = ["ar", "es", "pt", "hi"] as const;

describe("Arabic, Spanish, Portuguese and Hindi workspaces", () => {
  it("adds ar / es / pt / hi with flags, names and badges (15 in all)", () => {
    expect(WORKSPACES.filter((w) => !["zh", "da", "tl"].includes(w))).toEqual(["en", "vi", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi"]);
    expect(WORKSPACE_LABEL.ar).toMatchObject({ flag: "🇸🇦", name: "الصينية – العربية", short: "AR" });
    expect(WORKSPACE_LABEL.es).toMatchObject({ flag: "🇪🇸", name: "Chino – Español", short: "ES" });
    expect(WORKSPACE_LABEL.pt).toMatchObject({ flag: "🇧🇷", name: "Chinês – Português", short: "PT" });
    expect(WORKSPACE_LABEL.hi).toMatchObject({ flag: "🇮🇳", name: "चीनी – हिन्दी", short: "HI" });
    for (const w of NEW) expect(isWorkspace(w)).toBe(true);
    expect(isRtl("ar")).toBe(true);
    expect(WORKSPACES.filter(isRtl)).toEqual(["ar"]);
  });

  it("detects them from the browser languages, falling back to English", () => {
    expect(detectWorkspace(["ar-SA"])).toBe("ar");
    expect(detectWorkspace(["ar-EG", "en"])).toBe("ar");
    expect(detectWorkspace(["es-MX"])).toBe("es");
    expect(detectWorkspace(["es-419", "en"])).toBe("es");
    expect(detectWorkspace(["pt-BR"])).toBe("pt");
    expect(detectWorkspace(["pt-PT"])).toBe("pt");
    expect(detectWorkspace(["hi-IN", "en-IN"])).toBe("hi");
    expect(detectWorkspace(["nl-NL", "sw"])).toBe("en");
    expect(workspaceFromCookie("gaia_ws=hi")).toBe("hi");
    expect(workspaceFromCookie("x=1; gaia_ws=ar")).toBe("ar");
  });

  it("keeps storage separate and widens the Supabase checks", () => {
    for (const w of NEW) expect(scoped("gaia_studio_settings", w)).toBe(`gaia_studio_${w}_settings`);
    const sql = readFileSync(join(process.cwd(), "supabase/migrations/20261224000001_workspaces_ar_es_pt_hi.sql"), "utf8");
    expect(sql).toContain("''ru'', ''ar'', ''es'', ''pt'', ''hi''");
  });

  it("searches workspaces by native name, English name or ISO code, ignoring case and accents", () => {
    expect(filterWorkspaces("")).toHaveLength(18);
    expect(filterWorkspaces("espanol")).toEqual(["es"]);
    expect(filterWorkspaces("ESPAÑOL")).toEqual(["es"]);
    expect(filterWorkspaces("portugues")).toEqual(["pt"]);
    expect(filterWorkspaces("arabic")).toEqual(["ar"]);
    expect(filterWorkspaces("العربية")).toEqual(["ar"]);
    expect(filterWorkspaces("hindi")).toEqual(["hi"]);
    expect(filterWorkspaces("हिन्दी")).toEqual(["hi"]);
    expect(filterWorkspaces("hi")).toContain("hi");
    expect(filterWorkspaces("de")).toContain("de");
    expect(filterWorkspaces("tieng viet")).toEqual(["vi"]);
    expect(filterWorkspaces("klingon")).toEqual([]);
    expect(foldForSearch("الْعَرَبِيَّة")).toBe(foldForSearch("العربية"));
  });

  it("translates the catalog and every L() string, placeholders intact", () => {
    const want = {
      ar: ["القراءة", "الفيديو", "المحفوظات", "المكتبة", "التحدث", "القاموس الصيني – العربي"],
      es: ["LEER", "VÍDEO", "GUARDADO", "BIBLIOTECA", "HABLAR", "DICCIONARIO CHINO–ESPAÑOL"],
      pt: ["LER", "VÍDEO", "SALVOS", "BIBLIOTECA", "FALA", "DICIONÁRIO CHINÊS–PORTUGUÊS"],
      hi: ["पढ़ें", "वीडियो", "सहेजे गए", "लाइब्रेरी", "बोलें", "चीनी–हिन्दी शब्दकोश"],
    };
    const ja = Object.keys(LOCALES.ja).sort();
    for (const ws of NEW) {
      expect(Object.keys(MESSAGES[ws]).sort()).toEqual(Object.keys(MESSAGES.vi).sort());
      expect(Object.keys(LOCALES[ws]).sort()).toEqual(ja);
      for (const [k, v] of Object.entries(LOCALES[ws])) {
        expect(v.trim(), `${ws}: ${k}`).not.toBe("");
        const ph = (s: string) => (s.match(/\{\d\}/g) ?? []).sort().join();
        expect(ph(v), `${ws}: ${k}`).toBe(ph(k));
      }
      __setActiveWorkspaceForTest(ws);
      expect(["nav.read", "nav.video", "nav.saved", "nav.library", "nav.speaking", "dict.title"].map((k) => t(k as "nav.read"))).toEqual(want[ws]);
      expect(t("ws.search")).toMatch(/^🔍 /);
    }
    for (const ws of Object.keys(MESSAGES) as (keyof typeof MESSAGES)[]) expect(MESSAGES[ws]["ws.search"], ws).toMatch(/^🔍 .+\.\.\.$/);
    expect(MESSAGES.vi["ws.search"]).toBe("🔍 Tìm ngôn ngữ...");
    expect(MESSAGES.en["ws.search"]).toBe("🔍 Search language...");
    __setActiveWorkspaceForTest("es");
    expect([L("", "Stroke order"), posLabel("n")]).toEqual(["Orden de trazos", "sustantivo"]);
    __setActiveWorkspaceForTest("pt");
    expect(L("Câu 3 / 12", "Sentence 3 of 12")).toBe("Frase 3 de 12");
  });

  it("ships two starters per workspace with a built-in translation for every sentence", () => {
    const all = [...splitSentences(SAMPLE_EN_LAMP_TEXT), ...splitSentences(SAMPLE_EN_CAFE_TEXT)];
    for (const ws of NEW) {
      expect(STARTER_TITLES[ws].lamp).toMatch(/^一盏温暖的灯 — /);
      expect(STARTER_TITLES[ws].cafe).toMatch(/^在咖啡馆点单 — /);
      for (const s of all) expect(builtinTranslation(s.text, ws), `${ws}: ${s.text}`).toBeTruthy();
    }
  });

  it("bundles Chinese–Arabic / –Spanish / –Portuguese / –Hindi dictionaries with native glosses and search", () => {
    const want = { ar: ["قَهْوَة", "قهوة"], es: ["café", "cafe"], pt: ["café", "cafe"], hi: ["कॉफ़ी", "क़हवा"] } as const;
    for (const ws of NEW) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${ws}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      expect(m.id).toBe(`zh-${ws}-yomitan`);
      expect(m.counts.native).toBeGreaterThan(3000);
      const shard = JSON.parse(readFileSync(join(dir, `shard_${String("咖啡".codePointAt(0)! % m.shardCount).padStart(2, "0")}.json`), "utf8"));
      const entry = shard.terms["咖啡"];
      expect(entry.r[0][1]).toBe("kā fēi");
      expect(entry.r.map((r: string[]) => r[2]).join("\n")).toContain(want[ws][0]);
      const q = want[ws][1].normalize("NFD");
      const search = JSON.parse(readFileSync(join(dir, `search_${String(q.codePointAt(0)! % m.searchShardCount).padStart(2, "0")}.json`), "utf8"));
      expect(search[q], `${ws}: ${q}`).toContain("咖啡");
      const tat = JSON.parse(readFileSync(join(process.cwd(), `public/dictionaries/tatoeba-zh-${ws}/manifest.json`), "utf8"));
      expect(tat.count).toBeGreaterThan(50);
    }
  });

  it("pairs captions in the workspace language and recognises the scripts", () => {
    const track = (languageCode: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hans"), track("ar"), track("es"), track("pt-BR"), track("hi")] } } };
    for (const ws of NEW) expect(captionsInfo("dQw4w9WgXcQ", p, undefined, ws).translationTrack?.lang.startsWith(ws)).toBe(true);
    const cue = (text: string) => ({ startMs: 0, endMs: 1000, text });
    expect(guessLang([cue("لا أعرف ما هذا، وأنت أيضًا لا تعرف.")])).toBe("ar");
    expect(guessLang([cue("मुझे नहीं पता कि यह क्या है।")])).toBe("hi");
    expect(guessLang([cue("No sé qué es esto, y tú tampoco lo sabes.")])).toBe("es");
    expect(guessLang([cue("Não sei o que é isso, e você também não sabe.")])).toBe("pt");
  });

  it("tailors speaking tips to the learner's language", () => {
    const syl = (expected: string, toneExpected: number, toneHeard: number, initialOk = true) => ({ expected, toneExpected, toneHeard, initialOk, finalOk: true, score: 40 });
    const asp = { text: "怕", status: "mispronounced" as const, score: 40, syllables: [syl("pà", 4, 4, false)] };
    __setActiveWorkspaceForTest("ar");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("العربية ليس فيها صوت p");
    __setActiveWorkspaceForTest("es");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("españolas no tienen soplo");
    __setActiveWorkspaceForTest("pt");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("do português não têm sopro");
    __setActiveWorkspaceForTest("hi");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("फ/थ/ख");
  });
});

describe("workspace search ranking", () => {
  it("ignores the shared 'Chinese' half of each label and ranks exact codes first", () => {
    // "Chinese – Chinese" (zh) is the one workspace whose learner language is Chinese.
    expect(filterWorkspaces("hin")[0]).toBe("hi");
    expect(filterWorkspaces("hin")).not.toContain("da");
    expect(filterWorkspaces("chin")).toEqual(["zh"]);
    expect(filterWorkspaces("hi")[0]).toBe("hi");
    expect(filterWorkspaces("in")[0]).toBe("id");
    expect(filterWorkspaces("pt")).toEqual(["pt"]);
  });
});
