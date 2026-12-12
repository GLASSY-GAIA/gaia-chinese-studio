import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/*
 * Zero-lag NPC voice: every line an NPC can say is fetched ahead, a line already being fetched is
 * never fetched twice, and a long line starts on its first clause without waiting for the rest.
 */

const calls: string[] = [];
const gates = new Map<string, () => void>();
let gated = false;

vi.mock("@/lib/services/tts-client", () => ({
  getSentenceAudio: vi.fn(async ({ text }: { text: string }) => {
    calls.push(text);
    if (gated) await new Promise<void>((r) => gates.set(text, r));
    return { hash: text, blob: new Blob([new Uint8Array(8)]), durationMs: 500, marks: [], provider: "test" };
  }),
}));

const started: { at: number; text: string }[] = [];
let decodeText: string[] = [];
const fakeCtx = {
  currentTime: 0,
  state: "running",
  async resume() {},
  async decodeAudioData() {
    return { duration: 0.5, label: decodeText.shift() } as unknown as AudioBuffer;
  },
  createGain: () => ({ gain: { value: 1 }, connect() {}, context: fakeCtx }),
  createAnalyser: () => ({ fftSize: 0, connect() {}, getByteTimeDomainData() {} }),
  createBufferSource() {
    const src = {
      buffer: null as unknown,
      onended: null as null | (() => void),
      connect() {},
      start(at: number) {
        started.push({ at, text: (src.buffer as { label?: string })?.label ?? "" });
        queueMicrotask(() => src.onended?.());
      },
      stop() {},
    };
    return src;
  },
};
vi.mock("@/lib/audio/engine", () => ({ getAudioEngine: () => ({ ctx: fakeCtx, voice: {}, resume: async () => undefined }) }));
vi.mock("@/lib/services/speak-word", () => ({ stopSpeaking: () => undefined }));

beforeEach(() => {
  calls.length = 0;
  started.length = 0;
  decodeText = [];
  gates.clear();
  gated = false;
});

afterEach(async () => {
  // Let every queued fetch finish so the next test starts with an idle queue.
  gated = false;
  for (let i = 0; i < 5; i++) {
    gates.forEach((open) => open());
    await new Promise((r) => setTimeout(r, 5));
  }
  vi.unstubAllGlobals();
});

describe("NPC voice prefetch plan", () => {
  it("lists every line the NPC can say in a scene, from the current turn on, without repeats", async () => {
    const { STORIES } = await import("@/data/stories");
    const { npcLinesAhead, turnsForPlay } = await import("@/lib/story/npcPrefetch");
    const { emptyMemory, fillLine } = await import("@/lib/story/scenarioMemory");
    const mem = emptyMemory();
    for (const story of STORIES) {
      const event = story.levels()[0].arcs[0].events[0];
      const turns = turnsForPlay(event, event.variants[0], 0);
      const lines = npcLinesAhead(turns, 0, mem);
      expect(new Set(lines).size, story.id).toBe(lines.length);
      expect(lines[0], story.id).toBe(fillLine(turns[0].npcLine, mem).chinese);
      for (const t of turns) {
        expect(lines).toContain(fillLine(t.npcLine, mem).chinese);
        expect(lines).toContain(fillLine(t.npcFollowUpSuccess, mem).chinese);
        expect(lines).toContain(fillLine(t.npcFollowUpConfused, mem).chinese);
        for (const o of t.options) if (o.npcReplyOverride) expect(lines).toContain(fillLine(o.npcReplyOverride, mem).chinese);
      }
      // From the last turn, earlier turns are no longer fetched.
      if (turns.length > 1) expect(npcLinesAhead(turns, turns.length - 1, mem)).not.toContain(fillLine(turns[0].npcLine, mem).chinese);
    }
  });
});

describe("NPC voice playback", () => {
  it("never fetches a prefetched line again when it is spoken", async () => {
    const { prefetchNpcLines, speakNpcLine } = await import("@/lib/story/ttsEngine");
    vi.stubGlobal("window", {}); // prefetching is browser-only
    gated = true;
    prefetchNpcLines(["欢迎光临！"], "greeter_xiaolin", 1.01);
    await Promise.resolve();
    const speaking = speakNpcLine("欢迎光临！", "greeter_xiaolin", 1.01);
    await new Promise((r) => setTimeout(r, 0));
    gates.forEach((open) => open());
    await speaking;
    expect(calls.filter((c) => c === "欢迎光临！")).toHaveLength(1);
    expect(started).toHaveLength(1);
  });

  it("fetches at most three prefetch lines at a time, and the spoken line jumps the queue", async () => {
    const { prefetchNpcLines, speakNpcLine } = await import("@/lib/story/ttsEngine");
    vi.stubGlobal("window", {}); // prefetching is browser-only
    gated = true;
    const lines = ["一号桌请。", "二号桌请。", "三号桌请。", "四号桌请。", "五号桌请。"];
    prefetchNpcLines(lines, "greeter_xiaolin", 1.02);
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toEqual(lines.slice(0, 3));
    // The learner reaches line 5 before the queue does: it starts now.
    const speaking = speakNpcLine("五号桌请。", "greeter_xiaolin", 1.02);
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toContain("五号桌请。");
    gates.get("五号桌请。")!();
    await speaking;
    expect(started).toHaveLength(1);
    gates.forEach((open) => open());
  });

  it("starts a long line on its first clause without waiting for the later ones", async () => {
    const { speakNpcLine, splitClauses } = await import("@/lib/story/ttsEngine");
    const text = "您好，欢迎来到我们店，今天想吃点什么呢？我们有很多新菜品，您可以慢慢看。";
    const clauses = splitClauses(text);
    expect(clauses.length).toBeGreaterThan(1);
    gated = true;
    const speaking = speakNpcLine(text, "greeter_xiaolin", 1.03);
    await new Promise((r) => setTimeout(r, 0));
    decodeText.push(clauses[0]);
    gates.get(clauses[0])!();
    await new Promise((r) => setTimeout(r, 0));
    // Clause 1 is already playing while clause 2 is still on its way.
    expect(started).toHaveLength(1);
    for (const c of clauses.slice(1)) {
      decodeText.push(c);
      gates.get(c)!();
      await new Promise((r) => setTimeout(r, 0));
    }
    await speaking;
    expect(started).toHaveLength(clauses.length);
  });
});

describe("NPC voice speed warm-up", () => {
  it("puts a line's other speeds ahead of the scene's queued lines", async () => {
    const { prefetchNpcLines, prefetchNpcSpeeds } = await import("@/lib/story/ttsEngine");
    vi.stubGlobal("window", {});
    gated = true;
    prefetchNpcLines(["甲桌。", "乙桌。", "丙桌。", "丁桌。", "戊桌。"], "greeter_xiaolin", 1.04);
    prefetchNpcSpeeds("请慢用。", "greeter_xiaolin", [0.5, 2], "soon");
    await new Promise((r) => setTimeout(r, 0));
    expect(calls).toEqual(["甲桌。", "乙桌。", "丙桌。"]);
    // Finish one: the speed warm-up goes next, not 丁桌.
    gates.get("甲桌。")!();
    await new Promise((r) => setTimeout(r, 10));
    expect(calls[3]).toBe("请慢用。");
  });
});

describe("NPC voice: a new speed plays at once", () => {
  it("time-stretches the copy at the old speed until the new speed is fetched", async () => {
    const { planPlayback, speakNpcLine, signatureFor } = await import("@/lib/story/ttsEngine");
    await speakNpcLine("请往这边走。", "greeter_xiaolin", 1);
    const sig = signatureFor("greeter_xiaolin");
    const voice = { personality: sig.persona, pitch: sig.pitchOffset, speed: 1 * (1 + sig.rateOffset) };
    expect(planPlayback(["请往这边走。"], voice).mode).toBe("exact");
    const faster = planPlayback(["请往这边走。"], { ...voice, speed: voice.speed * 1.5 });
    expect(faster.mode).toBe("stretch");
    expect(faster.mode === "stretch" && faster.clips[0].rate).toBeCloseTo(1.5);
    // Never heard at any speed: nothing to stretch, wait for the real render.
    expect(planPlayback(["没听过的句子。"], voice).mode).toBe("exact");
  });
});
