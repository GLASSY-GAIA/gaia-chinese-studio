import { afterEach, describe, expect, it, vi } from "vitest";
import { EDITION } from "@/config/appEdition";
import { isVirtualMic, rankMics, waitForUnmute } from "@/lib/audio/mic";
import { startRecognition } from "@/lib/speech/recognition";
import { micError, recorderMessages } from "@/lib/state/recorder";
import { noticeMatches } from "@/components/speaking/MicNotice";
import { TEST_METER_SEGMENTS, testMeterSegments } from "@/components/speaking/MicPicker";

const SAID = { zh: ["我站在", "这里"], ja: ["私はここに", "立っている"], ko: ["저는 여기", " 서 있어요"] }[EDITION.target];

/** A Chrome-like recognizer: ends a continuous session by itself after each result. */
function fakeRecognizer(script: Array<string | null>) {
  const made: FakeRec[] = [];
  class FakeRec {
    lang = "";
    continuous = false;
    interimResults = false;
    maxAlternatives = 1;
    onresult: ((e: unknown) => void) | null = null;
    onerror: ((e: { error: string }) => void) | null = null;
    onend: (() => void) | null = null;
    onsoundstart: (() => void) | null = null;
    constructor() {
      made.push(this);
    }
    start() {
      const said = script[made.length - 1];
      queueMicrotask(() => {
        if (said) {
          this.onsoundstart?.();
          this.onresult?.({ resultIndex: 0, results: { length: 1, 0: { isFinal: true, length: 1, 0: { transcript: said } } } });
        }
        // Chrome closes the session after a pause, even with continuous = true.
        if (made.length < script.length) this.onend?.();
      });
    }
    stop() {
      queueMicrotask(() => this.onend?.());
    }
    abort() {}
  }
  return { FakeRec, made };
}

const flush = () => new Promise((r) => setTimeout(r, 0));

describe("speech recognition keeps listening for the whole take", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("restarts after Chrome ends a session and keeps every part of the transcript", async () => {
    const { FakeRec, made } = fakeRecognizer([SAID[0], null, SAID[1]]);
    vi.stubGlobal("window", { webkitSpeechRecognition: FakeRec });
    const s = startRecognition();
    for (let i = 0; i < 5; i++) await flush();
    expect(made.length).toBe(3);
    expect(made.every((r) => r.lang === EDITION.locale && r.continuous && r.interimResults && r.maxAlternatives === 3)).toBe(true);
    expect(s.heardSound()).toBe(true);
    const out = await s.finish();
    expect(out.transcript).toBe((SAID[0] + SAID[1]).trim());
  });

  it("does not restart after a permission error, and reports it", async () => {
    class Denied {
      lang = "";
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      onresult = null;
      onerror: ((e: { error: string }) => void) | null = null;
      onend: (() => void) | null = null;
      static n = 0;
      constructor() {
        Denied.n++;
      }
      start() {
        queueMicrotask(() => {
          this.onerror?.({ error: "not-allowed" });
          this.onend?.();
        });
      }
      stop() {}
      abort() {}
    }
    vi.stubGlobal("window", { webkitSpeechRecognition: Denied });
    const s = startRecognition();
    await flush();
    expect(Denied.n).toBe(1);
    expect(s.lastError()).toBe("not-allowed");
    expect((await s.finish()).transcript).toBe("");
  });

  it("reports an unsupported browser without throwing", async () => {
    vi.stubGlobal("window", {});
    const s = startRecognition();
    expect(s.lastError()).toBe("unsupported");
    expect(s.heardSound()).toBe(false);
  });
});

describe("microphone selection", () => {
  it("recognises virtual / loopback inputs", () => {
    for (const l of ["Stereo Mix (Realtek(R) Audio)", "CABLE Output (VB-Audio Virtual Cable)", "Steam Streaming Microphone", "OBS Virtual Audio", "BlackHole 2ch", "Voicemeeter Out B1"]) expect(isVirtualMic(l)).toBe(true);
    for (const l of ["Microphone Array (Intel® Smart Sound Technology)", "MacBook Pro Microphone", "Headset (AirPods Pro)", "Microphone (Realtek(R) Audio)"]) expect(isVirtualMic(l)).toBe(false);
  });

  it("ranks real microphones before virtual ones without dropping any", () => {
    const ranked = rankMics([{ label: "Stereo Mix" }, { label: "USB Microphone" }, { label: "Steam Streaming Microphone" }, { label: "Headset" }]);
    expect(ranked.map((m) => m.label)).toEqual(["USB Microphone", "Headset", "Stereo Mix", "Steam Streaming Microphone"]);
  });

  it("waits for a waking mic to unmute, up to 300 ms", async () => {
    const make = (muted: boolean) => {
      const t = new EventTarget() as EventTarget & { muted: boolean };
      t.muted = muted;
      return t as unknown as MediaStreamTrack & { muted: boolean };
    };
    expect(await waitForUnmute(make(false))).toBe(true);
    const waking = make(true);
    setTimeout(() => {
      (waking as { muted: boolean }).muted = false;
      waking.dispatchEvent(new Event("unmute"));
    }, 50);
    expect(await waitForUnmute(waking)).toBe(true);
    const t0 = Date.now();
    expect(await waitForUnmute(make(true), 120)).toBe(false);
    expect(Date.now() - t0).toBeGreaterThanOrEqual(100);
  });
});

describe("speaking notices", () => {
  it("dock next to the card whose take failed (and free takes on the player)", () => {
    expect(noticeMatches("s1", "s1")).toBe(true);
    expect(noticeMatches("s1", "s2")).toBe(false);
    expect(noticeMatches(null, "s2")).toBe(false);
    expect(noticeMatches(null, "s2", true)).toBe(true);
    expect(noticeMatches("s1", null, true)).toBe(false);
  });

  it("name the silent device and the OS privacy setting", () => {
    const m = recorderMessages.silent("USB Mic");
    expect(m).toMatch(/USB Mic/);
    expect(m).toMatch(/Test mic|Thử micro/);
    expect(m).toMatch(/Privacy|Quyền riêng tư/);
    expect(micError(new DOMException("x", "NotAllowedError"))).toBe(recorderMessages.blocked());
  });

  it("maps −60…−6 dBFS onto the 12-segment Test mic bar", () => {
    expect(testMeterSegments(-Infinity)).toBe(0);
    expect(testMeterSegments(-70)).toBe(0);
    expect(testMeterSegments(-33)).toBe(6);
    expect(testMeterSegments(-6)).toBe(TEST_METER_SEGMENTS);
    expect(testMeterSegments(0)).toBe(TEST_METER_SEGMENTS);
  });
});
