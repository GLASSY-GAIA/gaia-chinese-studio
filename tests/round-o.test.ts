import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { L, LOCALES, MESSAGES, t } from "@/i18n/messages";
import { posLabel } from "@/lib/dictionary/core";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "@/lib/samples";
import { splitSentences } from "@/lib/nlp/text";
import { buildFeedback } from "@/lib/speech/feedback";
import { builtinTranslation } from "@/lib/translation/builtin";
import { guessLang } from "@/lib/video/clean";
import { captionsInfo, trackLabelVi } from "@/lib/video/youtube";
import { STARTER_TITLES } from "@/lib/workspace/seed";
import { __setActiveWorkspaceForTest, detectWorkspace, isWorkspace, scoped, workspaceFromCookie, WORKSPACE_LABEL, WORKSPACES } from "@/lib/workspace/workspace";

afterEach(() => __setActiveWorkspaceForTest("vi"));

const NEW = ["de", "it", "ru"] as const;

describe("German, Italian and Russian workspaces", () => {
  it("adds de / it / ru with flags, names and badges", () => {
    expect(WORKSPACES.filter((w) => w !== "zh").slice(0, 11)).toEqual(["en", "vi", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru"]);
    expect(WORKSPACE_LABEL.de).toMatchObject({ flag: "🇩🇪", name: "Chinesisch – Deutsch", short: "DE" });
    expect(WORKSPACE_LABEL.it).toMatchObject({ flag: "🇮🇹", name: "Cinese – Italiano", short: "IT" });
    expect(WORKSPACE_LABEL.ru).toMatchObject({ flag: "🇷🇺", name: "Китайский – Русский", short: "RU" });
    for (const w of NEW) expect(isWorkspace(w)).toBe(true);
  });

  it("detects them from the browser language", () => {
    expect(detectWorkspace(["de"])).toBe("de");
    expect(detectWorkspace(["de-AT", "en"])).toBe("de");
    expect(detectWorkspace(["de-CH"])).toBe("de");
    expect(detectWorkspace(["it-IT"])).toBe("it");
    expect(detectWorkspace(["ru-RU"])).toBe("ru");
    expect(detectWorkspace(["nl-NL", "ru"])).toBe("ru");
    expect(workspaceFromCookie("x=1; gaia_ws=ru")).toBe("ru");
    expect(workspaceFromCookie("gaia_ws=it")).toBe("it");
  });

  it("keeps storage separate per workspace", () => {
    for (const w of NEW) expect(scoped("gaia_studio_settings", w)).toBe(`gaia_studio_${w}_settings`);
    const sql = readFileSync(join(process.cwd(), "supabase/migrations/20261221000001_workspaces_de_it_ru.sql"), "utf8");
    expect(sql).toContain("''ms'', ''de'', ''it'', ''ru''");
  });

  it("translates the catalog and every L() string, placeholders intact", () => {
    const want = {
      de: ["LESEN", "VIDEO", "GESPEICHERT", "BIBLIOTHEK", "SPRECHEN", "WÖRTERBUCH CHINESISCH–DEUTSCH", "Datei auswählen", "Keine Datei ausgewählt"],
      it: ["LEGGI", "VIDEO", "SALVATI", "LIBRERIA", "PARLA", "DIZIONARIO CINESE–ITALIANO", "Scegli file", "Nessun file selezionato"],
      ru: ["ЧТЕНИЕ", "ВИДЕО", "СОХРАНЁННОЕ", "БИБЛИОТЕКА", "ГОВОРЕНИЕ", "КИТАЙСКО–РУССКИЙ СЛОВАРЬ", "Выберите файл", "Файл не выбран"],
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
      expect(["nav.read", "nav.video", "nav.saved", "nav.library", "nav.speaking", "dict.title", "file.choose", "file.none"].map((k) => t(k as "nav.read"))).toEqual(want[ws]);
    }
    const strings = {
      de: ["Bild einfügen (OCR)", "Ghibli Piano · Entspannende BGM (19 Titel)", "Strichfolge", "Substantiv"],
      it: ["Importa da immagine (OCR)", "Ghibli Piano · Musica rilassante (19 brani)", "Ordine dei tratti", "sostantivo"],
      ru: ["Распознать с фото (OCR)", "Ghibli Piano · Расслабляющий фон (19 треков)", "Порядок черт", "сущ."],
    };
    for (const ws of NEW) {
      __setActiveWorkspaceForTest(ws);
      expect([L("", "Import from image (OCR)"), L("", "Ghibli Piano · Relaxing BGM (19 tracks)"), L("", "Stroke order"), posLabel("n")]).toEqual(strings[ws]);
    }
    __setActiveWorkspaceForTest("ru");
    expect(L("Câu 3 / 12", "Sentence 3 of 12")).toBe("Предложение 3 из 12");
  });

  it("ships two starters per workspace with a built-in translation for every sentence", () => {
    const all = [...splitSentences(SAMPLE_EN_LAMP_TEXT), ...splitSentences(SAMPLE_EN_CAFE_TEXT)];
    for (const ws of NEW) {
      expect(STARTER_TITLES[ws].lamp).toMatch(/^一盏温暖的灯 — /);
      expect(STARTER_TITLES[ws].cafe).toMatch(/^在咖啡馆点单 — /);
      for (const s of all) expect(builtinTranslation(s.text, ws), `${ws}: ${s.text}`).toBeTruthy();
    }
  });

  it("bundles Chinese–German / –Italian / –Russian dictionaries with native glosses and search", () => {
    const want = { de: ["Kaffee", "kaffee"], it: ["caffè", "caffe"], ru: ["ко́фе", "кофе"] } as const;
    for (const ws of NEW) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${ws}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      expect(m.id).toBe(`zh-${ws}-yomitan`);
      expect(m.counts.native).toBeGreaterThan(5000);
      const shard = JSON.parse(readFileSync(join(dir, `shard_${String("咖啡".codePointAt(0)! % m.shardCount).padStart(2, "0")}.json`), "utf8"));
      const entry = shard.terms["咖啡"];
      expect(entry.r[0][1]).toBe("kā fēi");
      expect(entry.r.map((r: string[]) => r[2]).join("\n")).toContain(want[ws][0]);
      const q = want[ws][1];
      const search = JSON.parse(readFileSync(join(dir, `search_${String(q.codePointAt(0)! % m.searchShardCount).padStart(2, "0")}.json`), "utf8"));
      expect(search[q]).toContain("咖啡");
      const tat = JSON.parse(readFileSync(join(process.cwd(), `public/dictionaries/tatoeba-zh-${ws}/manifest.json`), "utf8"));
      expect(tat.count ?? tat.sentences ?? tat.total).toBeGreaterThan(2000);
    }
  });

  it("pairs captions in the workspace language and labels tracks natively", () => {
    const track = (languageCode: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hans"), track("de"), track("it"), track("ru")] } } };
    for (const ws of NEW) expect(captionsInfo("dQw4w9WgXcQ", p, undefined, ws).translationTrack).toMatchObject({ lang: ws });
    expect(trackLabelVi({ lang: "zh-Hant", kind: "manual", name: "" }, "de")).toBe("Chinesisch (traditionell)");
    expect(trackLabelVi({ lang: "zh-Hant", kind: "manual", name: "" }, "ru")).toBe("китайский (традиционный)");
    const cue = (text: string) => ({ startMs: 0, endMs: 1000, text });
    expect(guessLang([cue("Ich weiß nicht, was das ist, und du auch nicht.")])).toBe("de");
    expect(guessLang([cue("Non so che cosa sia, ma anche tu non lo sai.")])).toBe("it");
    expect(guessLang([cue("Я не знаю, что это такое.")])).toBe("ru");
  });

  it("tailors speaking tips to the learner's language", () => {
    const syl = (expected: string, toneExpected: number, toneHeard: number, initialOk = true) => ({ expected, toneExpected, toneHeard, initialOk, finalOk: true, score: 40 });
    const neutral = { text: "吗", status: "mispronounced" as const, score: 40, syllables: [syl("ma", 5, 1)] };
    const asp = { text: "他", status: "mispronounced" as const, score: 40, syllables: [syl("tā", 1, 1, false)] };
    __setActiveWorkspaceForTest("de");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("stärker als im Deutschen");
    expect(buildFeedback([neutral as never]).tips.join(" ")).toContain("betonte deutsche Silbe");
    __setActiveWorkspaceForTest("it");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("In italiano p/t/k non sono aspirate");
    __setActiveWorkspaceForTest("ru");
    expect(buildFeedback([neutral as never]).tips.join(" ")).toContain("аканье");
  });
});
