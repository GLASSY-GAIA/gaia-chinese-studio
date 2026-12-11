import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { encodeWav } from "@/lib/audio/wav";
import { AzureSpeechAssessmentProvider, judgeCharacters, mapAzureResult, type AzureRecognition } from "@/lib/providers/assessment/azure";
import type { AssessmentRequest } from "@/lib/providers/assessment/types";
import { FallbackAssessmentProvider } from "@/lib/providers/registry.server";
import { finalizeAssessment } from "@/lib/speech/assess";
import { concat, TONES, voicedSyllable } from "./audio-helpers";

const SR = 16000;
const SLOT = 400; // ms per syllable: 320 voiced + 80 gap
const tokens = (list: Array<[string, string[]]>) => {
  let pos = 0;
  return list.map(([text, pinyin]) => {
    const t = { text, start: pos, end: pos + text.length, pinyin };
    pos += text.length;
    return t;
  });
};
const ref = tokens([["我", ["wǒ"]], ["很", ["hěn"]], ["喜欢", ["xǐ", "huan"]], ["学习", ["xué", "xí"]], ["中文", ["zhōng", "wén"]], ["。", []]]);
// Surface tones after sandhi: 我2 很2 喜3 欢5 学2 习2 中1 文2. The learner says 学 with a falling tone.
const spoken: Array<keyof typeof TONES | 5> = [2, 2, 3, 5, 4, 2, 1, 2];

function take(): Float32Array {
  return concat(
    spoken.flatMap((t) => [
      t === 5 ? voicedSyllable(320, () => 190) : voicedSyllable(320, TONES[t]),
      new Float32Array(Math.round((SR * (SLOT - 320)) / 1000)),
    ]),
  );
}

const tick = (ms: number) => ms * 10_000;
const syl = (i: number, score: number, s: string) => ({ Syllable: s, AccuracyScore: score, Offset: tick(i * SLOT), Duration: tick(320) });
const word = (w: string, first: number, sylScores: number[], names: string[], error = "None") => ({
  Word: w,
  Offset: tick(first * SLOT),
  Duration: tick((sylScores.length - 1) * SLOT + 320),
  AccuracyScore: sylScores.reduce((a, b) => a + b, 0) / sylScores.length,
  ErrorType: error,
  Syllables: sylScores.map((s, k) => syl(first + k, s, names[k])),
});

function recognition(overrides: Partial<Record<string, string>> = {}): AzureRecognition {
  return {
    RecognitionStatus: "Success",
    NBest: [
      {
        AccuracyScore: 86,
        FluencyScore: 90,
        CompletenessScore: overrides.omit ? 75 : 100,
        PronScore: 87,
        Words: [
          word("我", 0, [95], ["wo3"]),
          word("很", 1, [92], ["hen3"]),
          word("喜欢", 2, [90, 88], ["xi3", "huan5"]),
          { Word: "呃", AccuracyScore: 0, ErrorType: "Insertion" },
          word("学习", 4, [62, 93], ["xue2", "xi2"]),
          overrides.omit ? { Word: "中文", AccuracyScore: 0, ErrorType: "Omission" } : word("中文", 6, [96, 94], ["zhong1", "wen2"]),
        ],
      },
    ],
  } as AzureRecognition;
}

const req = (audio: ArrayBuffer): AssessmentRequest => ({
  referenceText: "我很喜欢学习中文。",
  referenceTokens: ref,
  audio,
  mimeType: "audio/wav",
  durationMs: spoken.length * SLOT,
});

describe("Azure pronunciation assessment mapping", () => {
  it("maps Azure syllable scores onto the app's words and keeps sandhi expectations", () => {
    const samples = take();
    const r = mapAzureResult(req(encodeWav(samples, SR)), recognition(), { samples, sampleRate: SR });
    expect(r.provider).toBe("azure");
    expect(r.words.map((w) => w.text)).toEqual(["我", "很", "喜欢", "学习", "中文"]);
    expect(r.words[0].syllables[0]).toMatchObject({ toneExpected: 2, toneWritten: 3, sandhi: "third_tone", score: 95 });
    expect(r.fluencyScore).toBe(90);
    expect(r.completenessScore).toBe(100);
    expect(r.pronunciationScore).toBe(86);
  });

  it("names the tone the learner actually said, from the pitch contour", () => {
    const samples = take();
    const r = mapAzureResult(req(encodeWav(samples, SR)), recognition(), { samples, sampleRate: SR });
    const xue = r.words[3].syllables[0];
    expect(xue.toneHeard).toBe(4);
    expect(xue.heard).toBe("xuè");
    expect(xue.score).toBeLessThanOrEqual(65);
    // Correctly produced tones are left alone, including the sandhi'd 我 (said as tone 2).
    const others = r.words.flatMap((w) => w.syllables).filter((s) => s !== xue);
    expect(others.every((s) => s.toneHeard === s.toneExpected)).toBe(true);
    expect(r.toneScore).toBe(Math.round((7 / 8) * 100));
    const coached = finalizeAssessment(r);
    expect(coached.tips.join(" ")).toMatch(/thanh/i);
  });

  it("does not overrule a high Azure score with a pitch guess", () => {
    const samples = take();
    const rec = recognition();
    const xx = rec.NBest![0].Words![4] as { Syllables: Array<{ AccuracyScore: number }> };
    xx.Syllables[0].AccuracyScore = 92;
    const r = mapAzureResult(req(encodeWav(samples, SR)), rec, { samples, sampleRate: SR });
    expect(r.words[3].syllables[0].toneHeard).toBe(2);
  });

  it("omitted words are undetected and lower pronunciation like the offline scorer", () => {
    const samples = take();
    const r = mapAzureResult(req(encodeWav(samples, SR)), recognition({ omit: "1" }), { samples, sampleRate: SR });
    expect(r.words[4].status).toBe("undetected");
    expect(r.words[4].score).toBe(0);
    expect(r.completenessScore).toBe(75);
    expect(r.pronunciationScore).toBe(Math.round(86 * (6 / 8)));
  });

  it("no recognition → every word undetected, zero score", () => {
    const r = finalizeAssessment(mapAzureResult(req(new ArrayBuffer(0)), { RecognitionStatus: "NoMatch" }, null));
    expect(r.words.every((w) => w.status === "undetected")).toBe(true);
    expect(r.overallScore).toBe(0);
  });

  it("re-syncs when Azure segments differently or skips a character", () => {
    const chars = [..."我很喜欢学习"];
    const j = judgeCharacters(chars, [
      { Word: "我很", AccuracyScore: 80 },
      { Word: "欢学习", AccuracyScore: 70 },
    ]);
    expect(j.map((x) => x.score)).toEqual([80, 80, 0, 70, 70, 70]);
  });
});

describe("Azure provider over REST", () => {
  const env = { ...process.env };
  beforeEach(() => {
    process.env.AZURE_SPEECH_KEY = "test-key";
    process.env.AZURE_SPEECH_REGION = "southeastasia";
  });
  afterEach(() => {
    process.env = { ...env };
    vi.unstubAllGlobals();
  });

  it("sends 16 kHz WAV with the zh-CN pronunciation-assessment header", async () => {
    const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => Response.json(recognition()));
    vi.stubGlobal("fetch", fetchMock);
    const r = await new AzureSpeechAssessmentProvider().assess(req(encodeWav(take(), SR)));
    expect(r.provider).toBe("azure");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain("southeastasia.stt.speech.microsoft.com");
    expect(url).toContain("language=zh-CN");
    const headers = init.headers as Record<string, string>;
    expect(headers["Content-Type"]).toContain("samplerate=16000");
    const params = JSON.parse(Buffer.from(headers["Pronunciation-Assessment"], "base64").toString("utf8"));
    expect(params).toMatchObject({ ReferenceText: "我很喜欢学习中文", GradingSystem: "HundredMark", Granularity: "Phoneme", EnableMiscue: "True" });
  });

  it("resamples 48 kHz takes and skips the network for silence", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const r = await new AzureSpeechAssessmentProvider().assess(req(encodeWav(new Float32Array(48000), 48000)));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(r.words.every((w) => w.status === "undetected")).toBe(true);
  });

  it("falls back to the offline estimate, labelled, when Azure fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("nope", { status: 500 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const p = new FallbackAssessmentProvider(new AzureSpeechAssessmentProvider());
    expect(p.id).toBe("azure");
    const r = await p.assess(req(encodeWav(take(), SR)));
    expect(r.provider).toBe("mock-fallback");
    expect(r.words).toHaveLength(5);
  });
});
