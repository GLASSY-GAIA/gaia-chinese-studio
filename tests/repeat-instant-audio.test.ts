import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { MediaLike } from "@/lib/video/youtube-player";

const line = (i: number, startMs: number | null, endMs: number | null, text = `第${i}句。`) =>
  ({ id: `s${i}`, contentId: "c", seqIndex: i, paragraphIndex: 0, rawText: text, startChar: 0, endChar: 3, startMs, endMs, tokens: [], pinyinText: "", viTranslation: "" }) as never;

/** A media clock that, like YouTube right after seekTo, keeps reporting the old position. */
function staleMedia(at: number) {
  const seeks: number[] = [];
  const m = {
    get currentTime() {
      return at;
    },
    set currentTime(s: number) {
      seeks.push(s);
    },
    paused: false,
    playbackRate: 1,
    duration: 60,
    currentSrc: "",
    play: async () => undefined,
    pause() {},
    addEventListener() {},
    removeEventListener() {},
  };
  return { media: m as unknown as MediaLike, seeks };
}

describe("Lặp câu hiện tại (VIDEO)", () => {
  beforeEach(async () => {
    vi.stubGlobal("requestAnimationFrame", () => 0);
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
    (await import("@/lib/state/video"))._resetLoopSeek();
  });
  afterEach(() => vi.unstubAllGlobals());

  it("never seeks to a missing or invalid start, or without a player", async () => {
    const { loopSeek } = await import("@/lib/state/video");
    const { media, seeks } = staleMedia(5);
    expect(loopSeek(media, null, 10_000)).toBe(false);
    expect(loopSeek(media, Number.NaN, 10_000)).toBe(false);
    expect(loopSeek(media, -5, 10_000)).toBe(false);
    expect(loopSeek(null, 1000, 10_000)).toBe(false);
    expect(seeks).toEqual([]);
  });

  it("throttles loop seeks to one per 350 ms", async () => {
    const { loopSeek } = await import("@/lib/state/video");
    const { media, seeks } = staleMedia(5);
    expect(loopSeek(media, 1000, 10_000)).toBe(true);
    expect(loopSeek(media, 1000, 10_100)).toBe(false);
    expect(loopSeek(media, 1000, 10_349)).toBe(false);
    expect(loopSeek(media, 1000, 10_350)).toBe(true);
    expect(seeks).toHaveLength(2);
    expect(seeks[0]).toBeCloseTo(0.92); // 80 ms lead
  });

  it("a stale clock past the line end can't start a seek storm (the old crash)", async () => {
    const { useVideo } = await import("@/lib/state/video");
    const { media, seeks } = staleMedia(2.5); // 2500 ms, past the line's end
    useVideo.setState({ sentences: [line(0, 1000, 2000), line(1, 2000, 3000)], active: 0, range: null, loopSentence: true, content: null });
    useVideo.getState().attach(media);
    const renders = vi.fn();
    const off = useVideo.subscribe(renders);
    for (let k = 0; k < 500; k++) useVideo.getState().sync();
    off();
    expect(seeks).toHaveLength(1);
    expect(renders).not.toHaveBeenCalled(); // no store updates while looping back
    expect(useVideo.getState().active).toBe(0);
    useVideo.getState().attach(null);
  });

  it("R on a paused video turns the loop on and starts the line", async () => {
    const { useVideo } = await import("@/lib/state/video");
    const { media, seeks } = staleMedia(0);
    (media as unknown as { paused: boolean }).paused = true;
    const play = vi.spyOn(media, "play");
    useVideo.setState({ sentences: [line(0, 1000, 2000)], active: 0, range: null, loopSentence: false, content: null });
    useVideo.getState().attach(media);
    useVideo.getState().setLoop(true);
    expect(useVideo.getState().loopSentence).toBe(true);
    expect(seeks[0]).toBeCloseTo(0.92);
    expect(play).toHaveBeenCalled();
    useVideo.getState().setLoop(false);
    expect(useVideo.getState().loopSentence).toBe(false);
    useVideo.getState().attach(null);
  });
});

describe("Lặp câu hiện tại (ĐỌC)", () => {
  let speaks = 0;
  beforeEach(() => {
    speaks = 0;
    class Utterance {
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      onstart: (() => void) | null = null;
      onboundary: (() => void) | null = null;
      constructor(public text: string) {}
    }
    vi.stubGlobal("SpeechSynthesisUtterance", Utterance);
    // A device voice that "finishes" instantly: before the fix this replayed in a tight loop.
    vi.stubGlobal("window", {
      speechSynthesis: {
        speak(u: Utterance) {
          speaks++;
          queueMicrotask(() => u.onend?.());
        },
        cancel() {},
        getVoices: () => [],
      },
    });
    vi.stubGlobal("requestAnimationFrame", () => 0);
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("replays after a 250 ms breath instead of spinning, and stops replaying when toggled off", async () => {
    const { useSettings } = await import("@/lib/state/settings");
    useSettings.setState({ settings: { ...useSettings.getState().settings, ttsEngine: "device", sentencePauseMs: 0 } });
    const { usePlayer, REPEAT_BREATH_MS } = await import("@/lib/state/player");
    expect(REPEAT_BREATH_MS).toBe(250);
    usePlayer.setState({ sentences: [line(0, null, null), line(1, null, null)], active: 0, range: null, playing: false, loopSentence: false, content: null });
    usePlayer.getState().setLoop(true); // R while stopped: starts the sentence on repeat
    await new Promise((r) => setTimeout(r, 640));
    expect(speaks).toBeGreaterThanOrEqual(2);
    expect(speaks).toBeLessThanOrEqual(4);
    expect(usePlayer.getState().active).toBe(0);
    usePlayer.getState().setLoop(false);
    const before = speaks;
    await new Promise((r) => setTimeout(r, 400));
    expect(speaks - before).toBeLessThanOrEqual(1);
    expect(usePlayer.getState().playing).toBe(false);
    usePlayer.getState().pause();
  });
});

describe("instant word audio", () => {
  const started: number[] = [];
  let spoken: string[] = [];
  beforeEach(async () => {
    started.length = 0;
    spoken = [];
    class Ctx {
      state = "running";
      destination = {};
      createGain() {
        return { gain: { value: 1 }, connect() {} };
      }
      createBufferSource() {
        return { buffer: null, connect() {}, onended: null, start: () => started.push(performance.now()), stop() {} };
      }
      resume() {
        return Promise.resolve();
      }
      decodeAudioData = async () => ({ duration: 0.3 }) as AudioBuffer;
    }
    class Utterance {
      lang = "";
      rate = 1;
      pitch = 1;
      voice: unknown = null;
      constructor(public text: string) {}
    }
    vi.stubGlobal("SpeechSynthesisUtterance", Utterance);
    vi.stubGlobal("window", {
      AudioContext: Ctx,
      speechSynthesis: {
        speak: (u: Utterance) => spoken.push(u.text),
        cancel() {},
        getVoices: () => [{ name: "Microsoft Xiaoxiao Online (Natural)", lang: "zh-CN" }],
        addEventListener() {},
      },
      addEventListener() {},
      dispatchEvent() {},
      location: { pathname: "/text" },
    });
    const { useSettings } = await import("@/lib/state/settings");
    useSettings.setState({ settings: { ...useSettings.getState().settings, ttsEngine: "provider" } });
    (await import("@/lib/services/word-audio"))._clearWordAudioMemory();
    (await import("@/lib/audio/instantWordAudio"))._resetInstantWordAudio();
  });
  afterEach(() => vi.unstubAllGlobals());

  it("a word not cached anywhere is spoken by the device voice in the click, HD audio warms in the background", async () => {
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } }));
    vi.stubGlobal("fetch", fetchMock);
    const { warmWordAudioDisk, wordAudioHot, wordAudioKey } = await import("@/lib/services/word-audio");
    const { playWordInstant, primeWordAudio, wordVoice } = await import("@/lib/audio/instantWordAudio");
    primeWordAudio();
    await warmWordAudioDisk();
    const t0 = performance.now();
    expect(playWordInstant("老师")).toBe("device");
    expect(performance.now() - t0).toBeLessThan(20);
    expect(spoken).toEqual(["老师"]); // synchronous: no await before speak()
    await vi.waitFor(() => expect(wordAudioHot(wordAudioKey("老师", wordVoice()))).toBeDefined());
    expect(fetchMock).toHaveBeenCalledTimes(1);
    // Second click: decoded HD audio from memory, started in the same task.
    const t1 = performance.now();
    expect(playWordInstant("老师")).toBe("memory");
    expect(started).toHaveLength(1);
    expect(started[0] - t1).toBeLessThan(20);
    expect(spoken).toEqual(["老师"]);
  });

  it("prefetch fills the memory cache, so the first click on a word in view is HD and instant", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(new Uint8Array([4, 5]), { headers: { "content-type": "audio/mpeg" } })));
    const { prefetchWords, playWordInstant, wordVoice } = await import("@/lib/audio/instantWordAudio");
    const { wordAudioHot, wordAudioKey } = await import("@/lib/services/word-audio");
    prefetchWords(["我们", "学习", "我们", "中文"]);
    await vi.waitFor(() => {
      for (const w of ["我们", "学习", "中文"]) expect(wordAudioHot(wordAudioKey(w, wordVoice()))).toBeDefined();
    });
    expect(playWordInstant("学习")).toBe("memory");
    expect(spoken).toEqual([]);
  });

  it("wordsInView lists the first unique words from the active sentence on", async () => {
    const { wordsInView } = await import("@/lib/state/wordAutoplay");
    const tok = (text: string) => ({ text, pinyin: [], isHan: true, start: 0, end: 0 });
    const s = (i: number, words: string[]) => ({ ...(line(i, null, null) as object), tokens: words.map(tok) }) as never;
    expect(wordsInView([s(0, ["旧"]), s(1, ["我", "，", "学习", "我"]), s(2, ["中文", "。"])], 1, 20)).toEqual(["我", "学习", "中文"]);
    expect(wordsInView([s(0, ["一", "二", "三"])], 0, 2)).toEqual(["一", "二"]);
  });
});
