import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ED, ROOT, SRC, json } from "./helpers";

/** Edition modules exist only in some repositories, so they are loaded by path at run time. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const load = (p: string): Promise<any> => import(/* @vite-ignore */ path.join(SRC, p));

describe.runIf(ED === "zh")("Domain 3 · Chinese NLP [zh]", () => {
  it("TC-FN-01 Kangxi radicals and CJK Radicals Supplement look-alikes are repaired (NFKC + table)", async () => {
    const { fixCompatChars, normalizeChineseText } = await load("lib/chinese/normalizeChineseText.ts");
    expect(fixCompatChars("⼈⼝⽔⾦")).toBe("人口水金");
    expect(normalizeChineseText("⼈⺠⻔⼝")).toBe("人民门口");
    expect(normalizeChineseText("你好，世界！")).toBe("你好，世界！"); // punctuation untouched
  });
  it("TC-FN-02 Traditional → Simplified", async () => {
    const { toSimplified, autoSimplify } = await load("lib/chinese/t2sConverter.ts");
    expect(toSimplified("學習漢語很難")).toBe("学习汉语很难");
    expect(autoSimplify("我們學習漢語").converted).toBe(true);
  });
  it("TC-FN-03 Jieba-style segmentation with tone-marked pinyin ruby", async () => {
    const { annotateRaw } = await load("lib/nlp/ensure.ts");
    const toks = annotateRaw("我喜欢学习中文。") as Array<{ text: string; pinyin: string[] | string }>;
    const words = toks.map((t) => t.text);
    expect(words).toEqual(expect.arrayContaining(["喜欢", "学习", "中文"]));
    const py = toks.find((t) => t.text === "学习")!.pinyin;
    expect(String(py)).toMatch(/xué.?xí/);
  });
  it("TC-FN-04 HSK levels", async () => {
    const { setHskData, hskLevelOf } = await load("lib/nlp/hsk.ts");
    setHskData(json("public/data/hsk.json"));
    expect(hskLevelOf("我")).toBe(1);
    expect(hskLevelOf("经济")).toBeGreaterThan(1);
  });
});

describe.runIf(ED === "ja")("Domain 3 · Japanese NLP [ja]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let E: any, S: any;
  beforeAll(async () => {
    E = await load("lib/lang/ja/engine.ts");
    S = await load("lib/lang/ja/s2j.ts");
    E.setJaReadings(json("public/data/ja-readings.json"), json("public/data/ja-kanji.json"));
  });
  const bare = (s: string) => {
    const text = S.normalizeJapaneseKanji(s);
    const { tokens } = E.annotateJa(text, E.segmentJa(text), new Map(), "en");
    const out: string[] = [];
    for (const t of tokens) for (const p of E.rubyOf(t)) if (/\p{Script=Han}/u.test(p.text) && !p.ruby) out.push(p.text);
    return out;
  };
  it.each(["両側に", "両サイドに", "桜の木", "向こう側", "とても绮丽です", "彼は毎朝新聞を読んでから会社へ行きます。", "一人暮らしを始めてから料理が上手になった。", "明日の会議は午後三時から始まります。"])(
    "TC-FN-05 every kanji gets hiragana furigana: %s",
    (s) => expect(bare(s)).toEqual([]),
  );
  it("TC-FN-06 Simplified → Shinjitai (绮丽 → 綺麗)", () => {
    expect(S.normalizeJapaneseKanji("绮丽")).toBe("綺麗");
  });
  it.each([["食べました", "食べる"], ["行かなかった", "行く"], ["美しくない", "美しい"], ["読んでいる", "読む"], ["見られた", "見る"]])("TC-FN-07 de-inflection %s → %s", (w, base) => {
    expect(E.lemmaCandidates(w)).toContain(base);
  });
  it("TC-FN-08 JLPT N5–N1 scale", async () => {
    const { EDITIONS } = await load("config/editions.ts");
    expect(EDITIONS.ja.level).toEqual({ name: "JLPT", count: 5 });
  });
});

describe.runIf(ED === "ko")("Domain 3 · Korean NLP [ko]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let K: any, E: any, H: any;
  beforeAll(async () => {
    K = await load("lib/lang/ko/stem.ts");
    E = await load("lib/lang/ko/engine.ts");
    H = await load("lib/lang/ko/hangul.ts");
    K.setKoForms(json("public/data/ko-forms.json"));
  });
  it.each([["먹었어요", "먹다"], ["공부하고", "공부하다"], ["학교에", "학교"], ["했습니다", "했다"]])("TC-FN-09 particle / conjugation stemming %s → %s", (w, base) => {
    expect(K.koCandidates(w)).toContain(base);
  });
  it("TC-FN-10 Hangul word segmentation", () => {
    expect(E.segmentKo("저는 밥을 먹었어요.").map((s: { text: string }) => s.text).filter((t: string) => t.trim())).toEqual(["저는", "밥을", "먹었어요", "."]);
  });
  it("TC-FN-11 Revised Romanization ruby", () => {
    expect(E.romanizeKo("한국어")).toBe("hangugeo");
  });
  it("TC-FN-12 Jamo decomposition (초성·중성·종성)", () => {
    expect(H.decompose("한")).toEqual({ cho: "ㅎ", jung: "ㅏ", jong: "ㄴ" });
    expect(H.compose({ cho: "ㅎ", jung: "ㅏ", jong: "ㄴ" })).toBe("한");
  });
  it("TC-FN-13 TOPIK 1–6 scale", async () => {
    const { EDITIONS } = await load("config/editions.ts");
    expect(EDITIONS.ko.level).toEqual({ name: "TOPIK", count: 6 });
  });
});

describe.runIf(ED === "yue")("Domain 3 · Cantonese NLP [yue]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let C: any;
  beforeAll(async () => {
    vi.stubGlobal("fetch", async (url: string) => {
      const p = path.join(ROOT, "public", String(url).replace(/^https?:\/\/[^/]+/, "").replace(/\?.*$/, ""));
      return fs.existsSync(p) ? new Response(fs.readFileSync(p), { status: 200, headers: { "content-type": "application/json" } }) : new Response("", { status: 404 });
    });
    C = await load("lib/cantonese/cantoneseProcessor.ts");
    await C.preloadAllJyutping();
  });
  it("TC-FN-14 tone-numbered Jyutping (粵拼) ruby", () => {
    expect(C.jyutpingOf("廣東話").join(" ")).toBe("gwong2 dung1 waa2");
    expect(C.jyutTone("si1")).toBe(1);
  });
  it("TC-FN-15 Traditional characters are preserved (繁體 default, 简体 on request)", async () => {
    const { displayScript } = await load("lib/cantonese/script.ts");
    expect(displayScript("我哋學廣東話", "trad")).toBe("我哋學廣東話");
    expect(displayScript("我哋學廣東話", "simp")).not.toBe("我哋學廣東話");
  });
  it("TC-FN-16 [口語] / [書面語] register badges", () => {
    expect(C.registerOf("佢喺度食緊飯")).toBe("colloquial");
    expect(C.registerOf("他正在吃飯")).toBe("written");
    expect(C.REGISTER_LABEL.colloquial).toMatch(/口語/);
    expect(C.REGISTER_LABEL.written).toMatch(/書面語/);
  });
});

describe.runIf(ED === "en")("Domain 3 · English NLP [en]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let S: any;
  beforeAll(async () => {
    S = await load("lib/lang/en/stem.ts");
    S.setEnForms(json("public/data/en-forms.json"));
  });
  it.each([["recognized", "recognize"], ["went", "go"], ["children", "child"], ["better", "good"], ["studies", "study"], ["mice", "mouse"], ["recognised", "recognise"]])("TC-FN-17 lemmatization %s → %s", (w, l) => {
    expect(S.enCandidates(w)).toContain(l);
  });
  it("TC-FN-18 US/UK IPA and CEFR A1–C2", async () => {
    const { EDITIONS } = await load("config/editions.ts");
    expect(EDITIONS.en.level).toEqual({ name: "CEFR", count: 6 });
    const ipa = await load("lib/lang/en/ipa.ts");
    expect(typeof ipa.inflectIpa).toBe("function");
  });
});

describe.runIf(ED === "es")("Domain 3 · Spanish NLP [es]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let S: any;
  beforeAll(async () => {
    S = await load("lib/lang/es/stem.ts");
    S.setEsForms(json("public/data/es-forms.json"));
  });
  it.each([["dímelo", "decir"], ["hablaron", "hablar"], ["dámelo", "dar"], ["comiéndolo", "comer"], ["dígaselo", "decir"], ["levantarse", "levantar"], ["fue", "ir"], ["tengo", "tener"]])(
    "TC-FN-19 enclitic / conjugation lemmatization %s → %s",
    (w, l) => expect(S.esCandidates(w)).toContain(l),
  );
});

describe.runIf(ED === "vi")("Domain 3 · Vietnamese NLP [vi]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let V: any;
  beforeAll(async () => {
    V = await load("lib/lang/vi/segment.ts");
    V.setViWords(json("public/data/vi-words.json"));
  });
  it("TC-FN-46 multi-syllable compounds (từ ghép) and reduplicatives (từ láy) are one word", () => {
    const words = V.segmentVi("Tôi rất thích học tiếng Việt ở trường đại học. Cô ấy xinh xắn và nhanh nhẹn.").map((s: { text: string }) => s.text);
    expect(words).toEqual(expect.arrayContaining(["tiếng Việt", "trường đại học", "xinh xắn", "nhanh nhẹn"]));
  });
  it("TC-FN-47 Bắc / Nam IPA dialects", async () => {
    const ipa = fs.readFileSync(path.join(SRC, "lib/lang/vi/ipa.ts"), "utf8");
    expect(ipa).toMatch(/north|bắc|hanoi/i);
    expect(ipa).toMatch(/south|nam|saigon/i);
  });
});

describe.runIf(ED === "de")("Domain 3 · German NLP [de]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let S: any;
  beforeAll(async () => {
    S = await load("lib/lang/de/stem.ts");
    S.setDeData(json("public/data/de-forms.json"), json("public/data/de-ipa.json"), json("public/data/de-parts.json"));
  });
  it.each([["Handschuhe", ["hand", "schuh"]], ["Kindergarten", ["kind", "garten"]], ["Krankenhaus", ["krank", "haus"]], ["Bahnhofsuhr", ["bahnhof", "uhr"]], ["Geburtstage", ["geburt", "tag"]]])(
    "TC-FN-48 Komposita splitter: %s",
    (w, parts) => expect(S.splitCompound(w)?.map((p: { base: string }) => p.base)).toEqual(parts),
  );
  it("TC-FN-49 trennbare Verben: 'Ich rufe dich morgen an' → anrufen", () => {
    expect(S.separablePairs(["Ich", "rufe", "dich", "morgen", "an"])[0]?.infinitives).toContain("anrufen");
    expect(S.separablePairs(["Wir", "stehen", "um", "sieben", "Uhr", "auf"])[0]?.infinitives).toContain("aufstehen");
  });
  it.each([["ging", "gehen"], ["Häuser", "Haus"], ["gesprochen", "sprechen"], ["Kinder", "Kind"]])("TC-FN-50 lemmatization %s → %s", (w, l) => {
    expect(S.deCandidates(w)).toContain(l);
  });
  it("TC-FN-51 principal parts with the right auxiliary", () => {
    expect(S.verbPrincipalParts("sprechen")).toMatchObject({ past: "sprach", aux: "hat" });
    expect(S.verbPrincipalParts("gehen")).toMatchObject({ aux: "ist" });
  });
});

describe.runIf(ED === "it")("Domain 3 · Italian NLP [it]", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let S: any;
  beforeAll(async () => {
    S = await load("lib/lang/it/stem.ts");
    S.setItData(json("public/data/it-forms.json"), json("public/data/it-ipa.json"));
  });
  it.each([["l'amico", "amico"], ["dell'università", "università"], ["all'aeroporto", "aeroporto"], ["nell'acqua", "acqua"]])("TC-FN-52 elision / articulated preposition stripped: %s", (w, l) => {
    expect(S.itCandidates(w)[0]).toBe(l);
  });
  it.each([["parlavano", "parlare"], ["andò", "andare"], ["finiscono", "finire"], ["sono", "essere"], ["dimmelo", "dire"]])("TC-FN-53 conjugation lemmatization %s → %s", (w, l) => {
    expect(S.itCandidates(w)).toContain(l);
  });
  it("TC-FN-54 articulated prepositions decompose (della = di + la)", () => {
    expect(S.articulatedPreposition("della")).toEqual({ prep: "di", article: "la" });
  });
  it("TC-FN-55 IPA with tonic stress", async () => {
    const E = await load("lib/lang/it/engine.ts");
    expect(E.wordIpa("università")).toMatch(/ˈta$/);
    expect(E.wordIpa("amico")).toMatch(/ˈmi/);
  });
});
