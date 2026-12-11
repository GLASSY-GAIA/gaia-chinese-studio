import { describe, expect, it } from "vitest";
import { detectSpeech } from "@/lib/audio/features";
import { decodeWav, encodeWav, resample } from "@/lib/audio/wav";
import { groupForLineBreak } from "@/lib/nlp/text";
import { MockSpeechAssessmentProvider } from "@/lib/providers/assessment/mock";
import type { SyllableResult, WordResult } from "@/lib/providers/assessment/types";
import { finalizeAssessment } from "@/lib/speech/assess";
import { buildFeedback, toneIssue } from "@/lib/speech/feedback";
import { parseSyllable } from "@/lib/speech/phonetics";
import { compositeScore, normalizeWeights, statusForScore } from "@/lib/speech/scoring";
import { applySandhi, syllablesFromTokens } from "@/lib/speech/tones";

const RATE = 16_000;

/** Synthetic "speech": voiced bursts (220 Hz + harmonics) separated by gaps, over light noise. */
function speechLike(bursts: Array<[number, number]>, totalMs: number): Float32Array {
  const out = new Float32Array(Math.round((totalMs / 1000) * RATE));
  let seed = 7;
  for (let i = 0; i < out.length; i++) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    out[i] = ((seed / 0x7fffffff) * 2 - 1) * 0.002;
  }
  for (const [a, b] of bursts)
    for (let i = Math.round((a / 1000) * RATE); i < Math.round((b / 1000) * RATE); i++)
      out[i] += 0.3 * Math.sin((2 * Math.PI * 220 * i) / RATE) + 0.1 * Math.sin((2 * Math.PI * 440 * i) / RATE);
  return out;
}

const wav = (s: Float32Array) => encodeWav(s, RATE);
const tokens = (pairs: Array<[string, string[]]>) => {
  let o = 0;
  return pairs.map(([text, pinyin]) => {
    const t = { text, start: o, end: o + text.length, pinyin };
    o += text.length;
    return t;
  });
};

describe("tone sandhi", () => {
  const run = (pairs: Array<[string, string[]]>) => applySandhi(syllablesFromTokens(tokens(pairs))).map((s) => `${s.char}${s.surface}${s.rule ? ":" + s.rule : ""}`);
  it("3-3 → 2-3, and a run of three", () => {
    expect(run([["你好", ["nǐ", "hǎo"]]])).toEqual(["你2:third_tone", "好3"]);
    expect(run([["我", ["wǒ"]], ["很", ["hěn"]], ["好", ["hǎo"]]])).toEqual(["我2:third_tone", "很2:third_tone", "好3"]);
  });
  it("punctuation breaks a 3rd-tone run; 3 before another tone is a half third", () => {
    expect(run([["好", ["hǎo"]], ["，", []], ["我", ["wǒ"]], ["们", ["men"]]])).toEqual(["好3", "我3", "们5"]);
    expect(run([["我", ["wǒ"]], ["去", ["qù"]]])).toEqual(["我3:half_third", "去4"]);
  });
  it("不 and 一", () => {
    expect(run([["不是", ["bù", "shì"]]])).toEqual(["不2:bu", "是4"]);
    expect(run([["不好", ["bù", "hǎo"]]])).toEqual(["不4", "好3"]);
    expect(run([["一个", ["yí", "ge"]]])).toEqual(["一2:yi", "个5"]);
    expect(run([["一天", ["yī", "tiān"]]])).toEqual(["一4:yi", "天1"]);
    expect(run([["第一", ["dì", "yī"]], ["天", ["tiān"]]])).toEqual(["第4", "一1", "天1"]);
    expect(run([["看", ["kàn"]], ["一", ["yi"]], ["看", ["kàn"]]])).toEqual(["看4", "一1", "看4"]);
  });
});

describe("phonetics", () => {
  it("parses initials/finals including y/w glides and j/q/x + u", () => {
    expect(parseSyllable("zhōng")).toEqual({ initial: "zh", final: "ong", tone: 1 });
    expect(parseSyllable("xué")).toEqual({ initial: "x", final: "üe", tone: 2 });
    expect(parseSyllable("yǔ")).toEqual({ initial: "", final: "ü", tone: 3 });
    expect(parseSyllable("wǒ")).toEqual({ initial: "", final: "uo", tone: 3 });
    expect(parseSyllable("liù").final).toBe("iou");
    expect(parseSyllable("de").tone).toBe(5);
  });
});

describe("scoring", () => {
  it("40/30/20/10 composite, configurable and normalised", () => {
    const s = { pronunciationScore: 100, toneScore: 0, fluencyScore: 0, completenessScore: 0 };
    expect(compositeScore(s)).toBe(40);
    expect(compositeScore(s, { pronunciation: 40, tone: 30, fluency: 20, completeness: 10 })).toBe(40);
    expect(compositeScore(s, { pronunciation: 1, tone: 1, fluency: 1, completeness: 1 })).toBe(25);
    expect(normalizeWeights({ pronunciation: 0, tone: 0, fluency: 0, completeness: 0 }).pronunciation).toBeCloseTo(0.4);
    expect(normalizeWeights({ pronunciation: -5, tone: 50, fluency: 50, completeness: 0 })).toEqual({ pronunciation: 0, tone: 0.5, fluency: 0.5, completeness: 0 });
  });
  it("status thresholds", () => {
    expect([95, 80, 79, 60, 59, 1, 0].map(statusForScore)).toEqual([
      "correct", "correct", "needs_improvement", "needs_improvement", "mispronounced", "mispronounced", "undetected",
    ]);
  });
});

describe("Vietnamese feedback", () => {
  const syl = (p: Partial<SyllableResult> & { expected: string }): SyllableResult => ({ initialOk: true, finalOk: true, toneExpected: 1, score: 50, ...p });
  it("names 2↔4 confusion, sandhi and retroflex problems in Vietnamese", () => {
    expect(toneIssue(syl({ expected: "lái", toneExpected: 2, toneHeard: 4 }))?.tip).toMatch(/thanh 2.*thanh 4/);
    expect(toneIssue(syl({ expected: "nǐ", toneExpected: 2, toneWritten: 3, sandhi: "third_tone", toneHeard: 3 }))?.tip).toMatch(/Biến điệu thanh 3/);
    const words: WordResult[] = [
      { text: "中", start: 0, end: 1, status: "mispronounced", score: 40, syllables: [syl({ expected: "zhōng", initialOk: false, toneHeard: 1 })] },
      { text: "说", start: 1, end: 2, status: "needs_improvement", score: 65, syllables: [syl({ expected: "shuō", initialOk: false, toneHeard: 1 })] },
      { text: "了", start: 2, end: 3, status: "undetected", score: 0, syllables: [syl({ expected: "le", toneExpected: 5, score: 0 })] },
    ];
    const fb = buildFeedback(words);
    expect(fb.tips[0]).toMatch(/zh\/ch\/sh\/r/);
    expect(fb.words[0].feedbackVi).toMatch(/cong lưỡi/);
    expect(fb.words[2].feedbackVi).toMatch(/Chưa nghe thấy/);
    expect(fb.tips.every((t) => t === t.normalize("NFC"))).toBe(true);
  });
});

describe("audio", () => {
  it("WAV round-trips and resamples 48k → 16k", () => {
    const s = speechLike([[100, 400]], 600);
    const d = decodeWav(wav(s))!;
    expect(d.sampleRate).toBe(RATE);
    expect(d.samples.length).toBe(s.length);
    expect(Math.abs(d.samples[2000] - s[2000])).toBeLessThan(1e-3);
    expect(resample(new Float32Array(48_000), 48_000, 16_000).length).toBe(16_000);
  });
  it("VAD finds voiced bursts and pauses", () => {
    const a = detectSpeech(speechLike([[200, 900], [1500, 2200]], 2600), RATE);
    expect(a.segments).toHaveLength(2);
    expect(a.voicedMs).toBeGreaterThan(1200);
    expect(a.longPauses).toBe(1);
    expect(detectSpeech(speechLike([], 1500), RATE).voicedMs).toBe(0);
  });
});

describe("mock assessment provider", () => {
  const ref = tokens([["我", ["wǒ"]], ["很", ["hěn"]], ["喜欢", ["xǐ", "huan"]], ["学习", ["xué", "xí"]], ["中文", ["zhōng", "wén"]], ["。", []]]);
  const req = (audio: ArrayBuffer, durationMs: number) => ({ referenceText: "我很喜欢学习中文。", referenceTokens: ref, audio, mimeType: "audio/wav", durationMs });
  const p = new MockSpeechAssessmentProvider();

  it("is deterministic per take and applies sandhi to expected tones", async () => {
    const audio = wav(speechLike([[150, 2600]], 2900));
    const a = await p.assess(req(audio, 2900));
    const b = await p.assess(req(audio, 2900));
    expect(a).toEqual(b);
    expect(a.words).toHaveLength(5); // punctuation is not a word
    expect(a.words[0].syllables[0]).toMatchObject({ toneExpected: 2, toneWritten: 3, sandhi: "third_tone" });
    expect(a.completenessScore).toBe(100);
    expect(a.overallScore).toBeGreaterThan(30);
  });
  it("silence → every word undetected, zero score", async () => {
    const r = finalizeAssessment(await p.assess(req(wav(speechLike([], 2000)), 2000)));
    expect(r.words.every((w) => w.status === "undetected")).toBe(true);
    expect(r.overallScore).toBe(0);
  });
  it("stopping halfway leaves the tail undetected", async () => {
    const r = await p.assess(req(wav(speechLike([[100, 700]], 900)), 900));
    expect(r.completenessScore).toBeLessThan(100);
    expect(r.words[0].status).not.toBe("undetected");
    expect(r.words.at(-1)!.status).toBe("undetected");
  });
  it("finalize recomputes the composite with learner weights and adds Vietnamese tips", async () => {
    const raw = await p.assess(req(wav(speechLike([[150, 2600]], 2900)), 2900));
    const toneOnly = finalizeAssessment(raw, { pronunciation: 0, tone: 100, fluency: 0, completeness: 0 });
    expect(toneOnly.overallScore).toBe(raw.toneScore);
    expect(toneOnly.weights?.tone).toBe(1);
  });
});

describe("line breaking", () => {
  it("keeps closing punctuation with the previous word and opening quotes with the next", () => {
    const t = (text: string, isHan = false) => ({ text, isHan });
    expect(groupForLineBreak([t("他", true), t("说", true), t("："), t("“"), t("好", true), t("。”")])).toEqual([[0], [1, 2], [3, 4, 5]]);
  });
});
