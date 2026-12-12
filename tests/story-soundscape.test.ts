import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { STORIES } from "@/data/stories";
import { parseStoryAudio } from "@/lib/story/audioSettings";
import { BEDS, barPlan, CAMPAIGN_PROFILE, campaignProfileFor, PROFILE_LABEL, STORY_AUDIO_PROFILES, stepSeconds } from "@/lib/story/storySynth";
import { DUCKING, duckTargets, shouldDuck, toDb, VoiceDuckingController } from "@/lib/story/voiceDucking";

/*
 * 4-layer story soundscape: synthesized campaign beds, the speech-band notch and voice / mic ducking.
 */

const seeded = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

describe("campaign music beds", () => {
  it("each of the six campaigns maps to its own bed, and every mapped story exists", () => {
    expect(new Set(Object.values(CAMPAIGN_PROFILE))).toEqual(new Set(STORY_AUDIO_PROFILES));
    for (const id of Object.keys(CAMPAIGN_PROFILE)) expect(STORIES.some((s) => s.id === id)).toBe(true);
    expect(campaignProfileFor("meiyijia-adventure")).toBeNull();
    for (const p of STORY_AUDIO_PROFILES) expect(PROFILE_LABEL[p].zh).toMatch(/\p{Script=Han}/u);
  });

  it("stays in a calm 74–88 BPM", () => {
    for (const p of STORY_AUDIO_PROFILES) {
      expect(BEDS[p].bpm).toBeGreaterThanOrEqual(74);
      expect(BEDS[p].bpm).toBeLessThanOrEqual(88);
      expect(stepSeconds(p)).toBeCloseTo(30 / BEDS[p].bpm);
    }
  });

  it("四川 and 海底捞 melodies stay on the 宫商角徵羽 pentatonic", () => {
    for (const p of ["sichuan_street_food", "haidilao_hotpot"] as const) {
      const pcs = new Set(BEDS[p].scale.map((m) => m % 12));
      expect(pcs.size).toBe(5);
      const rng = seeded(7);
      for (let bar = 0; bar < 32; bar++)
        for (const n of barPlan(p, bar, rng).filter((n) => n.voice === "pluck")) expect(pcs.has(n.midi % 12)).toBe(true);
    }
  });

  it("every bar sounds its chord and bass, with notes inside the bar", () => {
    for (const p of STORY_AUDIO_PROFILES)
      for (let bar = 0; bar < 8; bar++) {
        const notes = barPlan(p, bar, seeded(bar + 1));
        expect(notes.some((n) => n.voice === "bass" && n.step === 0)).toBe(true);
        for (const n of notes) {
          expect(n.step).toBeGreaterThanOrEqual(0);
          expect(n.step).toBeLessThan(8);
          expect(n.vel).toBeGreaterThan(0);
          expect(n.vel).toBeLessThanOrEqual(1);
        }
      }
  });

  it("地铁 and 广东工厂 play a steady marimba pulse", () => {
    for (const p of ["metro_didi_transit", "guangdong_factory"] as const) {
      const a = barPlan(p, 0, seeded(1)).filter((n) => n.voice === "marimba");
      const b = barPlan(p, 4, seeded(99)).filter((n) => n.voice === "marimba");
      expect(a.length).toBeGreaterThanOrEqual(4);
      expect(a.map((n) => [n.step, n.midi])).toEqual(b.map((n) => [n.step, n.midi]));
    }
  });
});

describe("voice-priority ducking", () => {
  it("ducks music to 15% (≈ −16.5 dB) and ambience to 10% (−20 dB), deepening the 2.2 kHz notch", () => {
    const d = duckTargets(true);
    expect(toDb(d.music)).toBeCloseTo(-16.5, 0);
    expect(toDb(d.ambience)).toBeCloseTo(-20, 5);
    expect(d.notchDb).toBe(-14);
    expect(duckTargets(false)).toEqual({ music: 1, ambience: 1, notchDb: -10 });
    expect(DUCKING).toMatchObject({ attack: 0.11, release: 0.32, notchHz: 2200, notchQ: 1.1 });
  });

  it("ducks for NPC speech or 🎙 recording, only when the switch is on", () => {
    expect(shouldDuck({ enabled: true, npcSpeaking: true, micRecording: false })).toBe(true);
    expect(shouldDuck({ enabled: true, npcSpeaking: false, micRecording: true })).toBe(true);
    expect(shouldDuck({ enabled: true, npcSpeaking: false, micRecording: false })).toBe(false);
    expect(shouldDuck({ enabled: false, npcSpeaking: true, micRecording: true })).toBe(false);
  });

  afterEach(() => vi.useRealTimers());

  it("attacks at once over 110 ms, holds through a quick replay, releases over 320 ms", () => {
    vi.useFakeTimers();
    const calls: string[] = [];
    const param = (name: string) =>
      ({
        value: 1,
        cancelScheduledValues: () => undefined,
        setValueAtTime: () => undefined,
        exponentialRampToValueAtTime: (v: number, t: number) => calls.push(`${name} exp ${v} @${t.toFixed(2)}`),
        linearRampToValueAtTime: (v: number, t: number) => calls.push(`${name} lin ${v} @${t.toFixed(2)}`),
      }) as unknown as AudioParam;
    const ctx = { currentTime: 10 } as BaseAudioContext;
    const changes: boolean[] = [];
    const c = new VoiceDuckingController(ctx, { music: param("music"), ambience: param("amb"), notch: param("notch") }, (d) => changes.push(d));
    c.set(true);
    expect(calls).toEqual(["music exp 0.15 @10.11", "amb exp 0.1 @10.11", "notch lin -14 @10.11"]);
    calls.length = 0;
    // [R] replay: speech stops and starts again within the hold, so nothing moves.
    c.set(false);
    vi.advanceTimersByTime(100);
    c.set(true);
    vi.advanceTimersByTime(500);
    expect(calls).toEqual([]);
    c.set(false);
    vi.advanceTimersByTime(DUCKING.hold * 1000 + 1);
    expect(calls).toEqual(["music exp 1 @10.32", "amb exp 1 @10.32", "notch lin -10 @10.32"]);
    expect(changes).toEqual([true, false]);
  });
});

describe("story audio settings", () => {
  it("scene master switch and ducking default on, and persist", () => {
    expect(parseStoryAudio(null)).toMatchObject({ sceneAudioOn: true, duckingOn: true });
    expect(parseStoryAudio(JSON.stringify({ sceneAudioOn: false, duckingOn: false }))).toMatchObject({ sceneAudioOn: false, duckingOn: false });
  });

  it("the prop foley ids are the ten from the brief", () => {
    const src = readFileSync(join(__dirname, "..", "src/lib/story/propFoleyIds.ts"), "utf8");
    const ids = [...src.matchAll(/"([a-z_]+)"/g)].map((m) => m[1]);
    expect(ids).toEqual([
      "ceramic_bowl_clink",
      "chopsticks_tap",
      "soup_simmer_sizzle",
      "glass_bottle_clink",
      "paper_contract_rustle",
      "stamp_seal_thud",
      "livestream_pop_chime",
      "cardboard_box_tap",
      "transit_card_beep",
      "factory_switch_click",
    ]);
  });
});
