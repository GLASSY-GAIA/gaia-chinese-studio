import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { L, LOCALES, localize, MESSAGES, t } from "@/i18n/messages";
import { cleanTake, frameRms, gateGains, noiseFloorOf } from "@/lib/audio/denoise";
import { splitSentences } from "@/lib/nlp/text";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "@/lib/samples";
import { builtinTranslation } from "@/lib/translation/builtin";
import { captionsInfo, trackLabelVi } from "@/lib/video/youtube";
import { __setActiveWorkspaceForTest, detectWorkspace, workspaceFromCookie, WORKSPACE_LABEL, WORKSPACES } from "@/lib/workspace/workspace";

afterEach(() => __setActiveWorkspaceForTest("vi"));

describe("five workspaces", () => {
  it("lists all five with labels and short badges", () => {
    expect(WORKSPACES.filter((w) => w !== "zh").slice(0, 5)).toEqual(["en", "vi", "ja", "ko", "fr"]);
    expect(WORKSPACES.filter((w) => w !== "zh").slice(0, 5).map((w) => WORKSPACE_LABEL[w].short)).toEqual(["EN", "VI", "JA", "KO", "FR"]);
    expect(WORKSPACE_LABEL.ja.name).toBe("中国語 – 日本語");
    expect(WORKSPACE_LABEL.ko.name).toBe("중국어 – 한국어");
    expect(WORKSPACE_LABEL.fr.name).toBe("Chinois – Français");
  });

  it("detects the workspace from the browser languages on a first visit", () => {
    expect(detectWorkspace(["vi-VN", "en"])).toBe("vi");
    expect(detectWorkspace(["ja"])).toBe("ja");
    expect(detectWorkspace(["ko-KR"])).toBe("ko");
    expect(detectWorkspace(["fr-CA", "en"])).toBe("fr");
    expect(detectWorkspace(["nl-NL", "en-US"])).toBe("en");
    expect(detectWorkspace(["nl-NL"])).toBe("en");
    expect(detectWorkspace([])).toBe("en");
    expect(workspaceFromCookie("a=1; gaia_ws=ko; b=2")).toBe("ko");
    expect(workspaceFromCookie("gaia_ws=xx")).toBeNull();
  });

  it("translates every catalog message and keeps placeholders intact", () => {
    for (const ws of ["ja", "ko", "fr"] as const) {
      expect(Object.keys(MESSAGES[ws]).sort()).toEqual(Object.keys(MESSAGES.vi).sort());
      for (const [k, v] of Object.entries(LOCALES[ws])) {
        expect(v.trim(), `${ws}: ${k}`).not.toBe("");
        const ph = (s: string) => (s.match(/\{\d\}/g) ?? []).sort().join();
        expect(ph(v), `${ws}: ${k}`).toBe(ph(k));
      }
    }
    __setActiveWorkspaceForTest("ja");
    expect(t("nav.read")).toBe("読解");
    __setActiveWorkspaceForTest("ko");
    expect(t("nav.read")).toBe("읽기");
    __setActiveWorkspaceForTest("fr");
    expect(t("nav.read")).toBe("LIRE");
  });

  it("looks up L() copy by its English text, templates included", () => {
    __setActiveWorkspaceForTest("ja");
    expect(L("Đã lưu", "Saved")).toBe("保存済み");
    expect(L("Câu 3 / 12", "Sentence 3 of 12")).toBe("文 3 / 12");
    __setActiveWorkspaceForTest("fr");
    expect(L("x", "Sentence 3 of 12")).toBe("Phrase 3 sur 12");
    expect(localize("Just 40 more XP and I'll grow!", "ko")).toBe("40 XP만 더 있으면 자랄 거예요!");
    // Short templates ("{0}s") only match numbers, never ordinary words.
    expect(localize("12s", "ja")).toBe("12秒");
    expect(localize("Cats", "ja")).toBe("Cats");
    expect(localize("Not a known string", "fr")).toBe("Not a known string");
    __setActiveWorkspaceForTest("en");
    expect(L("Đã lưu", "Saved")).toBe("Saved");
  });

  it("pairs Chinese captions with a track in the workspace language, else none (GAIA translates)", () => {
    const track = (languageCode: string, kind?: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, kind, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hans"), track("ja", "asr"), track("ja"), track("en")] } } };
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "ja").translationTrack).toMatchObject({ lang: "ja", kind: "manual" });
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "ko").translationTrack).toBeNull();
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "fr").chinese[0].label).toBe("chinois (simplifié)");
    expect(trackLabelVi({ lang: "ja", kind: "manual", name: "Japanese" }, "ja")).toBe("日本語");
    expect(trackLabelVi({ lang: "ko", kind: "asr", name: "Korean" }, "ko")).toBe("한국어 (자동 생성)");
  });

  it("ships ja/ko/fr translations for every starter sentence", () => {
    const all = [...splitSentences(SAMPLE_EN_LAMP_TEXT), ...splitSentences(SAMPLE_EN_CAFE_TEXT)];
    expect(all).toHaveLength(29);
    for (const lang of ["ja", "ko", "fr"] as const) for (const s of all) expect(builtinTranslation(s.text, lang), `${lang}: ${s.text}`).toBeTruthy();
    expect(builtinTranslation("小明：我要一杯咖啡，谢谢。", "fr")).toBe("Xiaoming : Un café, s'il vous plaît.");
  });

  it("bundles a Wiktionary dictionary per language with native glosses and search", () => {
    const want = { ja: ["温か", "暖かい"], ko: ["따뜻", "따뜻하다"], fr: ["chaud", "chaud"] } as const;
    for (const lang of ["ja", "ko", "fr"] as const) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${lang}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      expect(m.id).toBe(`zh-${lang}-yomitan`);
      expect(m.sources.some((s: { glossLanguage: string }) => s.glossLanguage === lang)).toBe(true);
      for (const s of m.sources) expect(m.counts.perSource[s.id], s.id).toBeGreaterThan(1000);
      const shard = JSON.parse(readFileSync(join(dir, `shard_${String("温暖".codePointAt(0)! % m.shardCount).padStart(2, "0")}.json`), "utf8"));
      const entry = shard.terms["温暖"];
      expect(entry.r[0][1]).toBe("wēn nuǎn");
      expect(entry.r.map((r: string[]) => r[2]).join("\n")).toContain(want[lang][0]);
      const q = want[lang][1].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      const search = JSON.parse(readFileSync(join(dir, `search_${String(q.codePointAt(0)! % m.searchShardCount).padStart(2, "0")}.json`), "utf8"));
      expect(search[q]).toContain("温暖");
      const ex = JSON.parse(readFileSync(join(process.cwd(), `public/dictionaries/tatoeba-zh-${lang}/manifest.json`), "utf8"));
      expect(ex.count).toBeGreaterThan(200);
    }
  });
});

describe("speaking take clean-up", () => {
  const RATE = 16_000;
  /** Deterministic noise + a 300 Hz "voice" between `from` and `to` seconds. */
  function take(seconds: number, noise: number, voice: number, from = 0.6, to = 1.6) {
    const x = new Float32Array(Math.round(seconds * RATE));
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for (let i = 0; i < x.length; i++) {
      const t = i / RATE;
      x[i] = noise * rnd() + (t >= from && t < to ? voice * Math.sin(2 * Math.PI * 300 * t) : 0);
    }
    return x;
  }

  it("measures the noise floor from the quietest 15% of 20 ms frames", () => {
    const rms = frameRms(take(2, 0.01, 0.3), 320);
    expect(rms.length).toBe(100);
    const floor = noiseFloorOf(rms);
    expect(floor).toBeGreaterThan(0.004);
    expect(floor).toBeLessThan(0.007);
  });

  it("subtracts the noise spectrum, gates by 22 dB with cosine ramps and trims around the speech", () => {
    const c = cleanTake(take(2.5, 0.01, 0.3), RATE);
    expect(c.noisy).toBe(false);
    expect(c.snrDb).toBeGreaterThan(20);
    expect(c.speechMs).toBeGreaterThanOrEqual(980);
    // 1.0 s of speech + 120 ms before + 160 ms after (± one frame).
    expect(c.samples.length / RATE).toBeGreaterThan(1.25);
    expect(c.samples.length / RATE).toBeLessThan(1.32);
    // The leading pre-roll is noise, removed by spectral subtraction and the −22 dB gate.
    const head = frameRms(c.samples.subarray(0, 1600), 1600)[0];
    expect(head).toBeLessThan(0.0015);
    // Ramps are smooth: gain moves from −22 dB to 1 over 160 samples without jumps.
    const g = gateGains(new Float32Array([0, 0, 1, 1]), 0.5, 320, 1280, 160);
    expect(g[639]).toBeCloseTo(10 ** (-22 / 20), 5);
    expect(g[640 + 159]).toBeCloseTo(1, 5);
    for (let i = 641; i < 800; i++) expect(Math.abs(g[i] - g[i - 1])).toBeLessThan(0.02);
  });

  it("flags noisy or near-silent takes instead of scoring them", () => {
    expect(cleanTake(take(2, 0.08, 0.08), RATE).noisy).toBe(true); // SNR < 6 dB
    expect(cleanTake(take(2, 0.001, 0), RATE).noisy).toBe(true); // no speech
    expect(cleanTake(new Float32Array(0), RATE).noisy).toBe(true);
  });
});
