import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { L, LOCALES, MESSAGES, t } from "@/i18n/messages";
import { posLabel } from "@/lib/dictionary/core";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "@/lib/samples";
import { splitSentences } from "@/lib/nlp/text";
import { buildFeedback } from "@/lib/speech/feedback";
import { builtinTranslation } from "@/lib/translation/builtin";
import { guessLang, sameLang } from "@/lib/video/clean";
import { captionsInfo, trackLabelVi } from "@/lib/video/youtube";
import { STARTER_TITLES } from "@/lib/workspace/seed";
import { __setActiveWorkspaceForTest, detectWorkspace, isWorkspace, scoped, workspaceFromCookie, WORKSPACE_LABEL, WORKSPACES } from "@/lib/workspace/workspace";

afterEach(() => __setActiveWorkspaceForTest("vi"));

const NEW = ["th", "id", "ms"] as const;

describe("Thai, Indonesian and Malay workspaces", () => {
  it("adds th / id / ms with flags, names and badges", () => {
    expect(WORKSPACES.filter((w) => w !== "zh").slice(0, 8)).toEqual(["en", "vi", "ja", "ko", "fr", "th", "id", "ms"]);
    expect(WORKSPACE_LABEL.th).toMatchObject({ flag: "🇹🇭", name: "จีน – ไทย", short: "TH" });
    expect(WORKSPACE_LABEL.id).toMatchObject({ flag: "🇮🇩", name: "Mandarin – Indonesia", short: "ID" });
    expect(WORKSPACE_LABEL.ms).toMatchObject({ flag: "🇲🇾", name: "Cina – Melayu", short: "MS" });
    for (const w of NEW) expect(isWorkspace(w)).toBe(true);
    expect(isWorkspace("nl")).toBe(false);
  });

  it("detects them from the browser language (including the legacy 'in' code)", () => {
    expect(detectWorkspace(["th"])).toBe("th");
    expect(detectWorkspace(["th-TH", "en"])).toBe("th");
    expect(detectWorkspace(["id"])).toBe("id");
    expect(detectWorkspace(["id-ID"])).toBe("id");
    expect(detectWorkspace(["in"])).toBe("id");
    expect(detectWorkspace(["ms"])).toBe("ms");
    expect(detectWorkspace(["ms-MY"])).toBe("ms");
    expect(detectWorkspace(["ms-SG"])).toBe("ms");
    expect(detectWorkspace(["ms-BN"])).toBe("ms");
    expect(detectWorkspace(["nl-NL"])).toBe("en");
    expect(workspaceFromCookie("gaia_ws=ms")).toBe("ms");
    expect(workspaceFromCookie("x=1; gaia_ws=th")).toBe("th");
  });

  it("keeps storage separate per workspace", () => {
    expect(scoped("gaia_studio_settings", "th")).toBe("gaia_studio_th_settings");
    expect(scoped("gaia_studio_settings", "id")).toBe("gaia_studio_id_settings");
    expect(scoped("gaia_studio_settings", "ms")).toBe("gaia_studio_ms_settings");
    const sql = readFileSync(join(process.cwd(), "supabase/migrations/20261220000001_workspaces_th_id_ms.sql"), "utf8");
    expect(sql).toContain("''th'', ''id'', ''ms''");
  });

  it("translates the catalog and every L() string, placeholders intact", () => {
    const want = { th: ["อ่าน", "วิดีโอ", "บันทึกแล้ว", "คลังเนื้อหา", "ฝึกพูด", "พจนานุกรม จีน–ไทย"], id: ["BACA", "VIDEO", "TERSIMPAN", "PUSTAKA", "BICARA", "KAMUS MANDARIN–INDONESIA"], ms: ["BACA", "VIDEO", "DISIMPAN", "PUSTAKA", "BERTUTUR", "KAMUS CINA–MELAYU"] };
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
    }
    __setActiveWorkspaceForTest("th");
    expect(L("Câu 3 / 12", "Sentence 3 of 12")).toBe("ประโยค 3 จาก 12");
    expect(posLabel("n")).toBe("คำนาม");
    __setActiveWorkspaceForTest("id");
    expect(L("Đã lưu", "Saved")).toBe("Tersimpan");
    __setActiveWorkspaceForTest("ms");
    expect(L("Đã lưu", "Saved")).toBe("Disimpan");
  });

  it("ships two starters per workspace with a built-in translation for every sentence", () => {
    const all = [...splitSentences(SAMPLE_EN_LAMP_TEXT), ...splitSentences(SAMPLE_EN_CAFE_TEXT)];
    for (const ws of NEW) {
      expect(STARTER_TITLES[ws].lamp).toMatch(/^一盏温暖的灯 — /);
      expect(STARTER_TITLES[ws].cafe).toMatch(/^在咖啡馆点单 — /);
      for (const s of all) expect(builtinTranslation(s.text, ws), `${ws}: ${s.text}`).toBeTruthy();
    }
    expect(builtinTranslation("小明：我要一杯咖啡，谢谢。", "id")).toBe("Xiaoming: Saya mau secangkir kopi, terima kasih.");
  });

  it("bundles a Chinese–Thai / –Indonesian / –Malay dictionary with native glosses and search", () => {
    const want = { th: ["กาแฟ", "กาแฟ"], id: ["kopi", "kopi"], ms: ["kopi", "kopi"] } as const;
    for (const ws of NEW) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${ws}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      expect(m.id).toBe(`zh-${ws}-yomitan`);
      expect(m.counts.native).toBeGreaterThan(3000);
      const shard = JSON.parse(readFileSync(join(dir, `shard_${String("咖啡".codePointAt(0)! % m.shardCount).padStart(2, "0")}.json`), "utf8"));
      const entry = shard.terms["咖啡"];
      expect(entry.r[0][1]).toBe("kā fēi");
      expect(entry.r.map((r: string[]) => r[2]).join("\n")).toContain(want[ws][0]);
      expect(entry.m.h).toBeTruthy();
      const q = want[ws][1];
      const search = JSON.parse(readFileSync(join(dir, `search_${String(q.codePointAt(0)! % m.searchShardCount).padStart(2, "0")}.json`), "utf8"));
      expect(search[q]).toContain("咖啡");
    }
  });

  it("pairs captions in the workspace language and labels tracks natively", () => {
    const track = (languageCode: string, kind?: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, kind, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hant"), track("th"), track("id")] } } };
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "th").translationTrack).toMatchObject({ lang: "th" });
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "id").translationTrack).toMatchObject({ lang: "id" });
    // No Malay track: an Indonesian one is close enough.
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "ms").translationTrack).toMatchObject({ lang: "id" });
    expect(trackLabelVi({ lang: "zh-Hant", kind: "manual", name: "" }, "th")).toBe("จีน (ตัวเต็ม)");
    expect(trackLabelVi({ lang: "zh-Hans", kind: "asr", name: "" }, "ms")).toBe("Cina (Ringkas) (dijana automatik)");
    const cue = (text: string) => ({ startMs: 0, endMs: 1000, text });
    expect(guessLang([cue("สวัสดีครับ")])).toBe("th");
    expect(guessLang([cue("Saya tidak bisa datang karena hujan, kamu juga?")])).toBe("id");
    expect(guessLang([cue("Saya tak boleh datang kerana hujan, awak pun?")])).toBe("ms");
    expect(sameLang("id", "ms")).toBe(true);
    expect(sameLang("en", "ms")).toBe(false);
  });

  it("tailors speaking tips to the learner's language", () => {
    const syl = (expected: string, toneExpected: number, toneHeard: number, initialOk = true) => ({ expected, toneExpected, toneHeard, initialOk, finalOk: true, score: 40 });
    const neutral = { text: "吗", status: "mispronounced" as const, score: 40, syllables: [syl("ma", 5, 1)] };
    const asp = { text: "他", status: "mispronounced" as const, score: 40, syllables: [syl("tā", 1, 1, false)] };
    __setActiveWorkspaceForTest("th");
    expect(buildFeedback([neutral as never]).tips.join(" ")).toContain("เสียงเบา");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("พ/ท/ค");
    __setActiveWorkspaceForTest("id");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("p/t/k bahasa Indonesia tidak beraspirasi");
    __setActiveWorkspaceForTest("ms");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("p/t/k bahasa Melayu tidak beraspirasi");
  });
});
