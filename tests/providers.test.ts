import { describe, expect, it } from "vitest";
import { MockTTSProvider } from "@/lib/providers/tts/mock";
import { MockLLMProvider } from "@/lib/providers/llm/mock";
import { MockSpeechAssessmentProvider } from "@/lib/providers/assessment/mock";
import { compositeScore } from "@/lib/providers/assessment/types";
import { voiceConfigHash } from "@/lib/providers/tts/types";
import { DEFAULT_SETTINGS } from "@/lib/types/domain";

describe("mock providers", () => {
  it("TTS returns a deterministic WAV with marks, faster at higher speed", async () => {
    const tts = new MockTTSProvider();
    const a = await tts.synthesize({ text: "你好，世界。", voice: DEFAULT_SETTINGS.voice });
    const b = await tts.synthesize({ text: "你好，世界。", voice: DEFAULT_SETTINGS.voice });
    expect(new TextDecoder().decode(a.audio.slice(0, 4))).toBe("RIFF");
    expect(a.marks.map((m) => m.charIndex)).toEqual([0, 1, 3, 4]);
    expect(Buffer.from(a.audio).equals(Buffer.from(b.audio))).toBe(true);
    const fast = await tts.synthesize({ text: "你好，世界。", voice: { ...DEFAULT_SETTINGS.voice, speed: 1.5 } });
    expect(fast.durationMs).toBeLessThan(a.durationMs);
  });
  it("voice hash changes with config", () => {
    const v = DEFAULT_SETTINGS.voice;
    expect(voiceConfigHash("你好", v, "x")).not.toBe(voiceConfigHash("你好", { ...v, emotion: "happy" }, "x"));
  });
  it("mock LLM composes gloss translation and picks contextual reading", async () => {
    const llm = new MockLLMProvider();
    const t = await llm.translate({
      items: [{ id: "1", text: "我喜欢安静。", tokens: [
        { text: "我", pinyin: "wǒ", gloss: "tôi" }, { text: "喜欢", pinyin: "xǐ huan", gloss: "thích" },
        { text: "安静", pinyin: "ān jìng", gloss: "yên tĩnh" }, { text: "。", pinyin: "" }] }],
    });
    expect(t.translations[0].vi).toBe("Tôi thích yên tĩnh.");
    const d = await llm.disambiguate({ items: [{ id: "a", sentence: "银行", token: "行", contextualReading: "háng",
      candidates: [{ reading: "xíng", gloss: "đi" }, { reading: "háng", gloss: "hàng" }] }] });
    expect(d.choices[0].index).toBe(1);
  });
  it("assessment composite uses 40/30/20/10 weights and never exceeds 100", async () => {
    expect(compositeScore({ pronunciationScore: 100, toneScore: 0, fluencyScore: 0, completenessScore: 0 })).toBe(40);
    const a = new MockSpeechAssessmentProvider();
    const r = await a.assess({ referenceText: "你好", referenceTokens: [{ text: "你好", start: 0, end: 2, pinyin: ["nǐ", "hǎo"] }],
      audio: new ArrayBuffer(4000), mimeType: "audio/webm", durationMs: 600 });
    expect(r.overallScore).toBeGreaterThanOrEqual(0);
    expect(r.overallScore).toBeLessThanOrEqual(100);
    expect(r.words[0].syllables).toHaveLength(2);
  });
});
