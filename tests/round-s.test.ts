import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { L, LOCALES, MESSAGES, t } from "@/i18n/messages";
import { filterWorkspaces } from "@/components/workspace/WorkspaceSwitcher";
import { annotateTokens } from "@/lib/nlp/annotate";
import { hasTranslationEntry, NO_PARAPHRASE, sentenceTranslation } from "@/lib/nlp/text";
import { buildFeedback } from "@/lib/speech/feedback";
import { builtinTranslation } from "@/lib/translation/builtin";
import { guessLang } from "@/lib/video/clean";
import { captionsInfo } from "@/lib/video/youtube";
import { STARTER_TITLES } from "@/lib/workspace/seed";
import { __setActiveWorkspaceForTest, detectWorkspace, isWorkspace, scoped, workspaceFromCookie, WORKSPACE_LABEL, WORKSPACES } from "@/lib/workspace/workspace";
import { spectralSubtract, cleanTake as clean2 } from "@/lib/audio/denoise";
import { encodeWav } from "@/lib/audio/wav";

afterEach(() => __setActiveWorkspaceForTest("vi"));

const NEW = ["zh", "da", "tl"] as const;

describe("Chinese–Chinese, Chinese–Danish and Chinese–Tagalog workspaces", () => {
  it("brings the platform to 18 workspaces with Chinese–Chinese second", () => {
    expect(WORKSPACES).toEqual(["en", "zh", "vi", "ja", "ko", "fr", "th", "id", "ms", "de", "it", "ru", "ar", "es", "pt", "hi", "da", "tl"]);
    expect(WORKSPACE_LABEL.zh).toMatchObject({ flag: "🇨🇳", name: "中文 – 中文", short: "ZH" });
    expect(WORKSPACE_LABEL.da).toMatchObject({ flag: "🇩🇰", name: "Kinesisk – Dansk", short: "DA" });
    expect(WORKSPACE_LABEL.tl).toMatchObject({ flag: "🇵🇭", name: "Tsino – Tagalog", short: "TL" });
    for (const w of NEW) expect(isWorkspace(w)).toBe(true);
    expect(filterWorkspaces("")).toHaveLength(18);
  });

  it("detects them from the browser languages, falling back to English", () => {
    expect(detectWorkspace(["zh-CN"])).toBe("zh");
    expect(detectWorkspace(["zh-TW", "en"])).toBe("zh");
    expect(detectWorkspace(["zh-HK"])).toBe("zh");
    expect(detectWorkspace(["da-DK"])).toBe("da");
    expect(detectWorkspace(["da"])).toBe("da");
    expect(detectWorkspace(["fil-PH"])).toBe("tl");
    expect(detectWorkspace(["fil"])).toBe("tl");
    expect(detectWorkspace(["tl"])).toBe("tl");
    expect(detectWorkspace(["tl-PH", "en-PH"])).toBe("tl");
    expect(detectWorkspace(["sv-SE"])).toBe("en");
    expect(workspaceFromCookie("gaia_ws=zh")).toBe("zh");
    expect(workspaceFromCookie("x=1; gaia_ws=tl")).toBe("tl");
  });

  it("finds them by the requested aliases", () => {
    expect(filterWorkspaces("filipino")).toEqual(["tl"]);
    expect(filterWorkspaces("tagalog")).toEqual(["tl"]);
    expect(filterWorkspaces("fil")[0]).toBe("tl");
    expect(filterWorkspaces("danish")).toEqual(["da"]);
    expect(filterWorkspaces("dansk")).toEqual(["da"]);
    expect(filterWorkspaces("汉语")).toEqual(["zh"]);
    expect(filterWorkspaces("monolingual")).toEqual(["zh"]);
    expect(filterWorkspaces("zh")[0]).toBe("zh");
  });

  it("keeps settings separate and widens the Supabase checks", () => {
    for (const w of NEW) expect(scoped("gaia_studio_settings", w)).toBe(`gaia_studio_${w}_settings`);
    const sql = readFileSync(join(process.cwd(), "supabase/migrations/20261226000001_workspaces_zh_da_tl.sql"), "utf8");
    expect(sql).toContain("''hi'', ''zh'', ''da'', ''tl''");
  });

  it("bundles the three dictionaries with native definitions and Tatoeba examples", () => {
    const want = { zh: "咖啡豆", da: "kaffe", tl: "kape" } as const;
    for (const ws of NEW) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${ws}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      expect(m.id).toBe(`zh-${ws}-yomitan`);
      expect(m.counts.native).toBeGreaterThan(3000);
      const shard = JSON.parse(readFileSync(join(dir, `shard_${String("咖啡".codePointAt(0)! % m.shardCount).padStart(2, "0")}.json`), "utf8"));
      expect(shard.terms["咖啡"].r.map((r: string[]) => r[2]).join("\n")).toContain(want[ws]);
      const tat = JSON.parse(readFileSync(join(process.cwd(), `public/dictionaries/tatoeba-zh-${ws}/manifest.json`), "utf8"));
      expect(tat.count).toBeGreaterThan(40);
    }
    // Danish / Tagalog meanings are searchable.
    for (const [ws, q] of [["da", "kaffe"], ["tl", "kape"]] as const) {
      const dir = join(process.cwd(), `public/dictionaries/zh-${ws}-yomitan`);
      const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
      const search = JSON.parse(readFileSync(join(dir, `search_${String(q.codePointAt(0)! % m.searchShardCount).padStart(2, "0")}.json`), "utf8"));
      expect(search[q], `${ws}: ${q}`).toContain("咖啡");
    }
    expect(JSON.parse(readFileSync(join(process.cwd(), "public/dictionaries/tatoeba-zh-zh/manifest.json"), "utf8")).count).toBeGreaterThan(10000);
  });

  it("translates the whole UI, nav included", () => {
    const keys = Object.keys(LOCALES.ja);
    for (const ws of NEW) {
      expect(Object.keys(LOCALES[ws]).sort()).toEqual(keys.sort());
      expect(Object.keys(MESSAGES[ws]).sort()).toEqual(Object.keys(MESSAGES.en).sort());
    }
    expect([MESSAGES.zh["nav.read"], MESSAGES.zh["nav.video"], MESSAGES.zh["nav.saved"], MESSAGES.zh["nav.library"], MESSAGES.zh["nav.speaking"]]).toEqual(["阅读", "视频", "已保存", "资料库", "口语"]);
    expect([MESSAGES.da["nav.read"], MESSAGES.da["nav.video"], MESSAGES.da["nav.saved"], MESSAGES.da["nav.library"], MESSAGES.da["nav.speaking"]]).toEqual(["LÆS", "VIDEO", "GEMT", "BIBLIOTEK", "TALE"]);
    expect([MESSAGES.tl["nav.read"], MESSAGES.tl["nav.video"], MESSAGES.tl["nav.saved"], MESSAGES.tl["nav.library"], MESSAGES.tl["nav.speaking"]]).toEqual(["MAGBASA", "BIDYO", "NAKA-SAVE", "AKLATAN", "MAGSALITA"]);
    expect([MESSAGES.zh["dict.title"], MESSAGES.da["dict.title"], MESSAGES.tl["dict.title"]]).toEqual(["现代汉语词典", "Kinesisk–Dansk Ordbog", "Diksyunaryong Tsino–Tagalog"]);
    __setActiveWorkspaceForTest("zh");
    expect(L("x", "Ghibli Piano · Relaxing BGM (19 tracks)")).toBe("Ghibli Piano · 舒缓背景音乐 (19首)");
    expect(L("x", "Stroke order")).toBe("笔顺");
    expect(t("ws.search")).toBe("🔍 搜索语言...");
    __setActiveWorkspaceForTest("da");
    expect(L("x", "Ghibli Piano · Relaxing BGM (19 tracks)")).toBe("Ghibli Piano · Afslappende BGM (19 numre)");
    expect(L("x", "Stroke order")).toBe("Stregorden");
    __setActiveWorkspaceForTest("tl");
    expect(L("x", "Ghibli Piano · Relaxing BGM (19 tracks)")).toBe("Ghibli Piano · Nakakarelaks na BGM (19 tugtugin)");
    expect(L("x", "Stroke order")).toBe("Pagkakasunod-sunod ng Guhit");
  });

  it("ships starter titles and translations (no paraphrase needed for the everyday zh starter)", () => {
    expect(STARTER_TITLES.zh.lamp.startsWith("一盏温暖的灯")).toBe(true);
    expect(builtinTranslation("冬天的晚上，外面又冷又黑。", "da")).toContain("koldt og mørkt");
    expect(builtinTranslation("冬天的晚上，外面又冷又黑。", "tl")).toContain("malamig at madilim");
    expect(builtinTranslation("冬天的晚上，外面又冷又黑。", "zh")).toBe(NO_PARAPHRASE);
  });

  it("never shows a duplicate line: the 'no paraphrase' marker counts as done but renders nothing", () => {
    const s = { viTranslation: NO_PARAPHRASE, viTranslationSource: "llm" } as never;
    expect(sentenceTranslation(s)).toBeNull();
    expect(hasTranslationEntry(s)).toBe(true);
    const p = { viTranslation: "比喻事情非常顺利", viTranslationSource: "llm" } as never;
    expect(sentenceTranslation(p)).toBe("比喻事情非常顺利");
  });

  it("uses native Chinese subtitles in zh and pairs da / tl / fil tracks", () => {
    const track = (languageCode: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hans"), track("en"), track("da"), track("fil")] } } };
    const zh = captionsInfo("dQw4w9WgXcQ", p, undefined, "zh");
    expect(zh.translationTrack).toBeNull();
    expect(zh.chinese[0].lang).toBe("zh-Hans");
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "da").translationTrack?.lang).toBe("da");
    expect(captionsInfo("dQw4w9WgXcQ", p, undefined, "tl").translationTrack?.lang).toBe("fil");
    const cue = (text: string) => ({ startMs: 0, endMs: 1000, text });
    expect(guessLang([cue("Jeg ved ikke, hvad det er, og det ved du heller ikke.")])).toBe("da");
    expect(guessLang([cue("Hindi ko alam kung ano ang ibig sabihin ng mga salita sa libro.")])).toBe("tl");
  });

  it("coaches speaking in each learner's language", () => {
    const syl = (expected: string, toneExpected: number, toneHeard: number, initialOk = true) => ({ expected, toneExpected, toneHeard, initialOk, finalOk: true, score: 40 });
    const asp = { text: "怕", status: "mispronounced" as const, score: 40, syllables: [syl("pà", 4, 4, false)] };
    const t24 = { text: "是", status: "mispronounced" as const, score: 40, syllables: [syl("shì", 4, 2)] };
    __setActiveWorkspaceForTest("zh");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("送气");
    expect(buildFeedback([t24 as never]).tips.join(" ")).toContain("第四声是全降");
    __setActiveWorkspaceForTest("da");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("dansk p, t, k");
    expect(buildFeedback([t24 as never]).tips.join(" ")).toContain("stød");
    __setActiveWorkspaceForTest("tl");
    expect(buildFeedback([asp as never]).tips.join(" ")).toContain("p/t/k sa Tagalog");
    expect(buildFeedback([t24 as never]).tips.join(" ")).toContain("impit");
  });

  it("reads 说 as shuō in context even when a gloss dictionary only lists shuì", () => {
    const e = (reading: string) => ({ reading, role: "lexicon", glossLanguage: "da", glossary: ["x"], dictionaryId: "t" });
    const entries = new Map([["说", [e("shuì")]], ["要", [e("yāo")]]]) as never;
    const { tokens } = annotateTokens("老师说要来。", [{ text: "老师", start: 0, end: 2 }, { text: "说", start: 2, end: 3 }, { text: "要", start: 3, end: 4 }, { text: "来", start: 4, end: 5 }, { text: "。", start: 5, end: 6 }] as never, entries);
    expect(tokens[1].pinyin).toEqual(["shuō"]);
    expect(tokens[2].pinyin).toEqual(["yào"]);
  });
});


describe("two-pass noise removal", () => {
  const RATE = 16000;
  const take = (noise: number, voice: number) => {
    const x = new Float32Array(RATE * 2);
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for (let i = 0; i < x.length; i++) {
      const t = i / RATE;
      x[i] = noise * rnd() + (t >= 0.6 && t < 1.6 ? voice * Math.sin(2 * Math.PI * 220 * t) : 0);
    }
    return x;
  };
  const rms = (x: Float32Array, a: number, b: number) => Math.sqrt(x.subarray(a, b).reduce((s, v) => s + v * v, 0) / (b - a));

  it("removes stationary hiss in the pauses and keeps the voice", () => {
    const x = take(0.02, 0.3);
    const y = spectralSubtract(x, RATE);
    expect(y.length).toBe(x.length);
    // Noise-only stretch (0.1–0.5 s): at least 15 dB quieter.
    expect(rms(y, 1600, 8000)).toBeLessThan(rms(x, 1600, 8000) * 0.18);
    // Voice stretch keeps its level (within 1.5 dB).
    const v0 = rms(x, 12000, 24000);
    const v1 = rms(y, 12000, 24000);
    expect(v1 / v0).toBeGreaterThan(0.84);
    expect(v1 / v0).toBeLessThan(1.05);
  });

  it("feeds the cleaned samples to scoring and to the playable WAV", () => {
    const c = clean2(take(0.02, 0.3), RATE);
    expect(c.noisy).toBe(false);
    const wav = new Uint8Array(encodeWav(c.samples, RATE) as ArrayBuffer);
    expect(String.fromCharCode(...wav.slice(0, 4))).toBe("RIFF");
    expect(wav.length).toBe(44 + c.samples.length * 2);
  });
});
