import { describe, expect, it } from "vitest";
import { sanitizeForTts } from "@/lib/nlp/text";
import { alignOffsets } from "@/lib/providers/tts/align";
import { boundariesToMarks } from "@/lib/providers/tts/edge";
import { planVoice } from "@/lib/providers/tts/voices";
import { normalizePersonality } from "@/lib/providers/tts/types";
import { FallbackTTSProvider } from "@/lib/providers/registry.server";
import type { ITTSProvider } from "@/lib/providers/tts/types";
import { VOICES } from "@/lib/providers/tts/types";

const voice = { personality: "xiaoxiao", speed: 1, emotion: "neutral", style: "audiobook" } as const;

describe("TTS text sanitization", () => {
  it("keeps only Mandarin characters, digits and sentence punctuation", () => {
    expect(sanitizeForTts("我<b>认为</b>(rèn wéi) 这些 **回答** 都是正确的。")).toBe("我认为这些回答都是正确的。");
    expect(sanitizeForTts("你好！Nǐ hǎo! Xin chào bạn.")).toBe("你好！");
    expect(sanitizeForTts("有 3 000 人")).toBe("有3 000人");
    expect(sanitizeForTts("2024年")).toBe("2024年");
    expect(sanitizeForTts("Chỉ có tiếng Việt")).toBe("");
  });
});

describe("voice mapping", () => {
  it("maps every personality to a zh-CN neural voice", () => {
    for (const v of VOICES) expect(planVoice({ ...voice, personality: v.id }).voice).toMatch(/^zh-CN-\w+Neural$/);
  });
  it("maps emotion/style to express-as styles and prosody, honouring speed", () => {
    const sad = planVoice({ ...voice, emotion: "sad", speed: 0.8 });
    expect(sad.expressAs?.style).toBe("sad");
    expect(sad.rate).toBe("-36%"); // speed −20, storyteller pace −4, sad −8, audiobook −4
    expect(planVoice({ ...voice, emotion: "soothing" }).expressAs?.style).toBe("gentle");
    expect(planVoice({ ...voice, personality: "yunyang" }).voice).toBe("zh-CN-YunyangNeural");
    expect(planVoice({ ...voice, personality: "yunyang", style: "conversational" }).expressAs?.style).toBe("friendly");
    expect(planVoice({ ...voice, personality: "yunyang" }).expressAs?.style).toBe("narration-professional");
    // Speed follows the 0.5–2.0 slider (podcast pace −4%); above 2 it is clamped.
    expect(planVoice({ ...voice, speed: 1.5, style: "podcast" }).rate).toBe("+46%");
    expect(planVoice({ ...voice, speed: 3 }).rate).toBe(planVoice({ ...voice, speed: 2 }).rate);
    expect(planVoice({ ...voice, pitch: 8 }).pitch).toBe("+8%");
  });
  it("gives every persona a distinct studio voice and an Edge fallback", () => {
    const azure = new Set(VOICES.map((v) => planVoice({ ...voice, personality: v.id }).voice));
    expect(azure.size).toBe(VOICES.length);
    for (const v of VOICES) expect(planVoice({ ...voice, personality: v.id }, "edge").voice).toMatch(/^zh-CN-(Xiaoxiao|Xiaoyi|Yunxi|Yunjian|Yunyang|Yunxia)Neural$/);
    expect(VOICES).toHaveLength(8);
    expect(planVoice({ ...voice, personality: "xiaomeng" }, "edge").pitch).toBe("-6%");
    expect(planVoice({ ...voice, personality: "xiaorui" }).voice).toBe("zh-CN-XiaoruiNeural");
  });
  it("maps legacy persona ids", () => {
    expect(normalizePersonality("calm_male")).toBe("yunjian");
    expect(normalizePersonality("f_bright")).toBe("xiaoyi");
    expect(normalizePersonality("nope")).toBe("xiaoxiao");
  });
});

describe("word-boundary marks", () => {
  it("map back to offsets in the original (unsanitized) sentence", () => {
    const original = "我（wǒ）认为对。";
    const spoken = sanitizeForTts(original);
    expect(spoken).toBe("我认为对。");
    expect(alignOffsets(original, spoken).slice(0, 3)).toEqual([0, 5, 6]);
    const marks = boundariesToMarks(original, spoken, [
      { offsetMs: 100, text: "我" },
      { offsetMs: 400, text: "认为" },
      { offsetMs: 800, text: "对" },
    ]);
    expect(marks.map((m) => m.charIndex)).toEqual([0, 5, 6, 7]);
    expect(marks[0].timeMs).toBe(100);
  });
});

describe("server TTS fallback chain", () => {
  const ok: ITTSProvider = {
    id: "ok",
    listVoices: () => VOICES,
    synthesize: async () => ({ audio: new Uint8Array([1, 2, 3]).buffer, mimeType: "audio/mpeg", durationMs: 10, marks: [], provider: "ok" }),
  };
  const broken: ITTSProvider = { id: "broken", listVoices: () => VOICES, synthesize: async () => Promise.reject(new Error("403")) };
  const empty: ITTSProvider = { ...ok, id: "empty", synthesize: async () => ({ audio: new ArrayBuffer(0), mimeType: "audio/mpeg", durationMs: 0, marks: [], provider: "empty" }) };

  it("skips failing and empty providers", async () => {
    const r = await new FallbackTTSProvider([broken, empty, ok]).synthesize({ text: "你好", voice });
    expect(r.provider).toBe("ok");
  });
  it("throws (never returns silence) when every provider fails", async () => {
    await expect(new FallbackTTSProvider([broken, empty]).synthesize({ text: "你好", voice })).rejects.toThrow(/broken: 403; empty: empty audio/);
  });
});
