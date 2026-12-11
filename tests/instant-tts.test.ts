import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Instant TTS: ▶ / Space flips the player on in the same task, a prefetched sentence starts without
 * any await, and a cold sentence starts on the pre-chosen neural device voice while the HD recording
 * is fetched for the next replay.
 */

const sentence = (i: number, text = `第${i}句。`) =>
  ({ id: `s${i}`, contentId: "c", seqIndex: i, paragraphIndex: 0, rawText: text, startChar: 0, endChar: 3, startMs: null, endMs: null, tokens: [], pinyinText: "", viTranslation: "" }) as never;

const content = { id: "c", title: "t", progressCursor: 0, status: "ready" } as never;

function fakeEngine() {
  const started: number[] = [];
  const ctx = {
    state: "running",
    currentTime: 0,
    resume: async () => undefined,
    decodeAudioData: async () => ({ duration: 1 }),
    createBufferSource() {
      const src = {
        buffer: null as unknown,
        onended: null as null | (() => void),
        connect() {},
        start: () => started.push(Date.now()),
        stop() {},
      };
      return src;
    },
  };
  return { engine: { ctx, voice: {}, resume: async () => undefined }, started };
}

let hot = false;
const getDecoded = vi.fn(async () => ({ audio: { marks: [] }, buffer: { duration: 1 } }));
const prefetchSentences = vi.fn();
const spoken: string[] = [];

beforeEach(() => {
  vi.resetModules();
  hot = false;
  getDecoded.mockClear();
  prefetchSentences.mockClear();
  spoken.length = 0;
  const { engine } = fakeEngine();
  (globalThis as { __engine?: unknown }).__engine = engine;
  vi.doMock("@/lib/audio/engine", () => ({ getAudioEngine: () => (globalThis as { __engine?: unknown }).__engine, peekAudioEngine: () => null }));
  vi.doMock("@/lib/services/tts-client", () => ({
    peekDecodedSentence: () => (hot ? { audio: { marks: [] }, buffer: { duration: 1 } } : undefined),
    getDecodedSentence: getDecoded,
    sentenceInFlight: () => false,
    prefetchSentences,
  }));
  vi.doMock("@/lib/audio/instantWordAudio", () => ({ prefetchWords: vi.fn() }));
  vi.stubGlobal("document", { cookie: "", documentElement: {} });
  const ls = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: (k: string) => ls.get(k) ?? null, setItem: (k: string, v: string) => ls.set(k, v), removeItem: (k: string) => ls.delete(k) });
  vi.stubGlobal("requestAnimationFrame", () => 0);
  vi.stubGlobal("cancelAnimationFrame", () => undefined);
  class Utterance {
    voice: unknown;
    lang = "";
    rate = 1;
    pitch = 1;
    constructor(public text: string) {}
  }
  vi.stubGlobal("SpeechSynthesisUtterance", Utterance);
  vi.stubGlobal("window", {
    speechSynthesis: {
      getVoices: () => [{ name: "Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)", lang: "zh-CN", voiceURI: "" }],
      speak: (u: { text: string }) => spoken.push(u.text),
      cancel() {},
      addEventListener() {},
    },
    location: { pathname: "/text" },
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.doUnmock("@/lib/audio/engine");
  vi.doUnmock("@/lib/services/tts-client");
  vi.doUnmock("@/lib/audio/instantWordAudio");
});

describe("instant ▶", () => {
  it("shows ⏸ and the active sentence in the same task, before any audio work", async () => {
    const { usePlayer } = await import("@/lib/state/player");
    usePlayer.getState().open(content, [sentence(0), sentence(1)]);
    hot = true;
    void usePlayer.getState().play(1);
    // No await yet: the first paint already has the playing state and the highlight.
    expect(usePlayer.getState().playing).toBe(true);
    expect(usePlayer.getState().active).toBe(1);
    usePlayer.getState().pause();
  });

  it("starts a prefetched sentence without awaiting anything", async () => {
    const { usePlayer } = await import("@/lib/state/player");
    const engine = (globalThis as { __engine?: { ctx: { createBufferSource: () => unknown } } }).__engine!;
    const create = vi.spyOn(engine.ctx, "createBufferSource");
    usePlayer.getState().open(content, [sentence(0)]);
    hot = true;
    void usePlayer.getState().play(0);
    expect(create).toHaveBeenCalledTimes(1);
    expect(getDecoded).not.toHaveBeenCalled();
    usePlayer.getState().pause();
  });

  it("a cold sentence speaks on the neural device voice at once and fetches the HD voice for next time", async () => {
    const { usePlayer } = await import("@/lib/state/player");
    usePlayer.getState().open(content, [sentence(0, "你好。")]);
    void usePlayer.getState().play(0);
    expect(spoken).toEqual(["你好。"]);
    expect(getDecoded).toHaveBeenCalledTimes(1);
    usePlayer.getState().pause();
  });

  it("prefetches the current sentence and the next two when a sentence is selected", async () => {
    const { usePlayer } = await import("@/lib/state/player");
    usePlayer.getState().open(content, [sentence(0), sentence(1), sentence(2), sentence(3)]);
    prefetchSentences.mockClear();
    usePlayer.getState().setActive(1);
    const reqs = prefetchSentences.mock.calls.at(-1)![0] as { text: string }[];
    expect(reqs.map((r) => r.text)).toEqual(["第1句。", "第2句。", "第3句。"]);
  });
});

describe("decoded sentence cache", () => {
  it("decodes once and starts from memory afterwards", async () => {
    vi.doUnmock("@/lib/services/tts-client");
    vi.resetModules();
    vi.doMock("@/lib/storage/localdb", () => ({
      userDb: async () => ({ get: async () => undefined, put: async () => undefined }),
      pruneTtsCache: async () => undefined,
    }));
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg", "x-tts-provider": "edge" } }));
    vi.stubGlobal("fetch", fetchMock);
    const tts = await import("@/lib/services/tts-client");
    const decode = vi.fn(async () => ({ duration: 2 }) as AudioBuffer);
    const ctx = { decodeAudioData: decode } as unknown as BaseAudioContext;
    const req = { text: "你好。", voice: { personality: "xiaoxiao", speed: 1, emotion: "neutral", style: "audiobook" } } as never;
    expect(tts.peekDecodedSentence(req)).toBeUndefined();
    await Promise.all([tts.getDecodedSentence(req, ctx), tts.getDecodedSentence(req, ctx)]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(decode).toHaveBeenCalledTimes(1);
    expect(tts.peekDecodedSentence(req)?.buffer.duration).toBe(2);
    vi.doUnmock("@/lib/storage/localdb");
  });
});
