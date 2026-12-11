import { afterEach, describe, expect, it, vi } from "vitest";
import { EDITION } from "@/config/appEdition";
import type { AssessmentResult } from "@/lib/providers/assessment/types";
import { recognitionLang, startRecognition } from "@/lib/speech/recognition";
import { applyTranscript, isTargetLanguage, matchWords, normalizeForMatch } from "@/lib/speech/transcript-match";
import { withRecognition } from "@/lib/state/speaking";

const SAMPLES = {
  zh: { words: ["我", "站在", "这里"], said: "我站在这里", partial: "我站在", other: "私はここに立っています" },
  ja: { words: ["私", "は", "ここ", "に", "立っ", "て", "いる"], said: "私はここに立っている", partial: "私はここに", other: "I am standing here" },
  ko: { words: ["저는", "여기", "서", "있어요"], said: "저는 여기 서 있어요", partial: "저는 여기", other: "I am standing here" },
} as const;

function raw(words: readonly string[], provider = "mock"): AssessmentResult {
  let at = 0;
  return {
    overallScore: 90,
    pronunciationScore: 90,
    toneScore: 90,
    fluencyScore: 90,
    completenessScore: 100,
    words: words.map((text) => {
      const start = at;
      at += text.length;
      return { text, start, end: at, status: "correct" as const, score: 90, syllables: [] };
    }),
    tips: [],
    provider,
  };
}

describe("speech recognition is bound to this app's language", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses the edition locale (zh-CN / ja-JP / ko-KR)", () => {
    expect(recognitionLang()).toBe({ zh: "zh-CN", ja: "ja-JP", ko: "ko-KR" }[EDITION.target]);
  });

  it("creates a fresh recognizer per take with that language and returns its transcript", async () => {
    const made: Array<{ lang: string }> = [];
    class FakeRec {
      lang = "";
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      onresult: ((e: unknown) => void) | null = null;
      onerror: ((e: unknown) => void) | null = null;
      onend: (() => void) | null = null;
      constructor() {
        made.push(this);
      }
      start() {
        queueMicrotask(() => this.onresult?.({ resultIndex: 0, results: { length: 1, 0: { isFinal: true, length: 1, 0: { transcript: SAMPLES[EDITION.target].said } } } }));
      }
      stop() {
        queueMicrotask(() => this.onend?.());
      }
      abort() {}
    }
    vi.stubGlobal("window", { webkitSpeechRecognition: FakeRec });
    const a = startRecognition();
    await Promise.resolve();
    const out = await a.finish();
    const b = startRecognition();
    b.abort();
    expect(made).toHaveLength(2);
    expect(made[0]).not.toBe(made[1]);
    expect(made[0].lang).toBe(EDITION.locale);
    expect(out).toMatchObject({ supported: true, lang: EDITION.locale, transcript: SAMPLES[EDITION.target].said });
  });

  it("reports unsupported browsers instead of failing", async () => {
    vi.stubGlobal("window", {});
    expect(await startRecognition().finish()).toMatchObject({ supported: false, transcript: "" });
  });
});

describe.each(["zh", "ja", "ko"] as const)("transcript matching (%s)", (target) => {
  const s = SAMPLES[target];
  it("detects the app's language and rejects another one", () => {
    expect(isTargetLanguage(s.said, target)).toBe(true);
    expect(isTargetLanguage(s.other, target)).toBe(false);
  });

  it("marks words the recognizer didn't hear and lowers completeness", () => {
    const full = applyTranscript(raw(s.words), s.said, target);
    expect(full.words.every((w) => w.status !== "undetected")).toBe(true);
    expect(full.completenessScore).toBe(100);
    const part = applyTranscript(raw(s.words), s.partial, target);
    expect(part.words.some((w) => w.status === "undetected")).toBe(true);
    expect(part.completenessScore).toBeLessThan(100);
    const wrong = applyTranscript(raw(s.words), s.other, target);
    expect(wrong.completenessScore).toBe(0);
  });
});

describe("matching details", () => {
  it("folds katakana to hiragana and drops punctuation", () => {
    expect(normalizeForMatch("ワタシ、は。")).toBe("わたしは");
  });
  it("accepts a Japanese word heard as its kana reading", () => {
    expect(matchWords([{ text: "私", reading: "わたし" }], "わたしは")[0].heard).toBe(true);
  });
  it("Chinese rejects Japanese kana even when Han characters are mixed in", () => {
    expect(isTargetLanguage("私はここに", "zh")).toBe(false);
  });
});

describe("withRecognition", () => {
  const s = SAMPLES[EDITION.target];
  const sentence = { tokens: [] };
  it("no transcript on the estimate → Acoustic mode, scores unchanged", () => {
    const r = withRecognition(raw(s.words), sentence, { supported: false, lang: EDITION.locale, transcript: "", error: "network" });
    expect(r.recognition).toMatchObject({ mode: "acoustic", lang: EDITION.locale });
    expect(r.overallScore).toBe(90);
  });
  it("speech in the app's language → checked against the transcript", () => {
    const r = withRecognition(raw(s.words), sentence, { supported: true, lang: EDITION.locale, transcript: s.partial });
    expect(r.recognition).toMatchObject({ mode: "speech", languageOk: true, transcript: s.partial });
    expect(r.completenessScore).toBeLessThan(100);
  });
  it("another language is flagged and not counted as the sentence", () => {
    const r = withRecognition(raw(s.words), sentence, { supported: true, lang: EDITION.locale, transcript: s.other });
    expect(r.recognition?.languageOk).toBe(false);
    expect(r.completenessScore).toBe(0);
  });
  it("Azure scores are kept as they are", () => {
    const r = withRecognition(raw(s.words, "azure"), sentence, { supported: true, lang: EDITION.locale, transcript: s.partial });
    expect(r.completenessScore).toBe(100);
    expect(r.recognition?.mode).toBe("speech");
  });
});

describe("transcript-only scoring (no usable audio)", () => {
  it("scores the words the recognizer heard and marks the rest not heard", async () => {
    const { transcriptOnlyResult } = await import("@/lib/state/speaking");
    const s = SAMPLES[EDITION.target];
    let at = 0;
    const tokens = s.words.map((text) => {
      const start = at;
      at += text.length;
      return { text, start, end: at, isHan: false, pinyin: [] as string[] };
    });
    const base = transcriptOnlyResult({ tokens } as never, 2500);
    expect(base.words).toHaveLength(s.words.length);
    const r = withRecognition(base, { tokens } as never, { supported: true, lang: EDITION.locale, transcript: s.partial });
    expect(r.recognition?.mode).toBe("speech");
    expect(r.words.some((w) => w.status === "undetected")).toBe(true);
    expect(r.words.some((w) => w.status !== "undetected")).toBe(true);
    expect(r.overallScore).toBeGreaterThan(0);
  });
});
