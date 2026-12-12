import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STORIES } from "@/data/stories";
import { SCENE_SOUNDS, sceneSoundFiles, sceneSoundFor } from "@/lib/story/sceneAmbience";
import { STORY_BEDS } from "@/lib/story/soundscapeEngine";
import { parseStoryAudio } from "@/lib/story/audioSettings";

/*
 * Scene ambience (src/lib/story/sceneAmbience.ts): every scene sounds like its background, every
 * file exists and is credited, and the music has its own switch.
 */

const ROOT = join(__dirname, "..");
const pub = (f: string) => join(ROOT, "public", f);
const events = STORIES.flatMap((s) => s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.map((e) => ({ story: s, event: e })))));

describe("scene ambience", () => {
  it("covers all eleven stories", () => {
    expect(STORIES).toHaveLength(11);
    expect(new Set(events.map((x) => x.story.id)).size).toBe(11);
  });

  it("every metro, PKU, Sichuan, livestream and factory scene has its own sound (their story beds are shop / office rooms)", () => {
    const own = ["metro-didi-mobility", "pku-rental-adventure", "sichuan-street-food", "livestream-shopping", "guangdong-factory"];
    expect(own.every((id) => STORIES.some((s) => s.id === id))).toBe(true);
    const missing = events.filter((x) => own.includes(x.story.id) && !SCENE_SOUNDS[x.event.backgroundId]).map((x) => x.event.backgroundId);
    expect([...new Set(missing)]).toEqual([]);
  });

  it("every outdoor shop front plays the street, not the inside of the shop", () => {
    for (const bg of ["entrance_facade", "myj_storefront", "gzm_entrance", "lk_outside", "mx_outside"] as const) {
      expect(sceneSoundFiles(SCENE_SOUNDS[bg]!).some((f) => /street|traffic/.test(f)), bg).toBe(true);
    }
  });

  it("matches the background: rain, trains, wok, airport, car", () => {
    const has = (bg: keyof typeof SCENE_SOUNDS, re: RegExp) => expect(sceneSoundFiles(SCENE_SOUNDS[bg]!).some((f) => re.test(f)), bg).toBe(true);
    has("rainy_hangzhou_street", /city-rain/);
    has("metro_platform_train", /metro-platform/);
    has("metro_platform_train", /train-arrive/);
    has("sc_noodle_shop", /wok/);
    has("sc_kitchen", /chopping/);
    has("sc_night_market", /night-market/);
    has("guangzhou_airport_terminal", /airport/);
    has("didi_car_interior", /car-interior/);
    has("sc_teahouse", /teahouse/);
    // The rain is the loudest layer of the rainy street.
    const rain = SCENE_SOUNDS.rainy_hangzhou_street!.layers;
    expect(rain[0].file).toMatch(/city-rain/);
    expect(Math.max(...rain.slice(1).map((l) => l.gain))).toBeLessThan(rain[0].gain);
  });

  it("rush hour adds a crowd and horns without doubling layers", () => {
    const e = events.find((x) => x.event.rush && SCENE_SOUNDS[x.event.backgroundId])!.event;
    const s = sceneSoundFor(e)!;
    expect(s.layers.some((l) => /crowd-cn/.test(l.file))).toBe(true);
    expect(s.accents!.filter((a) => /horn/.test(a.file))).toHaveLength(1);
    expect(new Set(s.layers.map((l) => l.file)).size).toBe(s.layers.length);
    expect(sceneSoundFor({ backgroundId: "dining_booth" })).toBeNull(); // keeps the hot pot room
  });

  it("every file exists, levels stay quiet, and accents wait between plays", () => {
    for (const [bg, s] of Object.entries(SCENE_SOUNDS)) {
      for (const f of sceneSoundFiles(s!)) expect(existsSync(pub(f)), `${bg}: ${f}`).toBe(true);
      for (const l of s!.layers) {
        expect(l.gain).toBeGreaterThan(0);
        expect(l.gain).toBeLessThanOrEqual(1);
      }
      expect(s!.layers.reduce((n, l) => n + l.gain, 0), bg).toBeLessThanOrEqual(1.3);
      for (const a of s!.accents ?? []) expect(a.once || a.every[0] >= 6, `${bg}: ${a.file}`).toBe(true);
    }
    for (const b of Object.values(STORY_BEDS)) for (const a of b.ambience) expect(existsSync(pub(a.file.startsWith("/") ? a.file : `/audio/story/${a.file}`))).toBe(true);
  });

  it("the scene files are small and all credited", () => {
    const dir = pub("/audio/scenes");
    const credits = readFileSync(join(dir, "CREDITS.md"), "utf8");
    let total = 0;
    for (const f of readdirSync(dir).filter((f) => f.endsWith(".mp3"))) {
      const size = readFileSync(join(dir, f)).length;
      total += size;
      expect(size, f).toBeLessThan(220_000);
      expect(credits, f).toContain(`| ${f} |`);
    }
    expect(total).toBeLessThan(4_000_000);
  });
});

describe("music switch", () => {
  it("music has its own switch and follows the old shared switch until saved", () => {
    expect(parseStoryAudio(null)).toMatchObject({ ambienceOn: true, musicOn: true });
    expect(parseStoryAudio(JSON.stringify({ ambienceOn: false, ambienceVolume: 0.3 }))).toMatchObject({ ambienceOn: false, musicOn: false, musicVolume: 0.3 });
    expect(parseStoryAudio(JSON.stringify({ ambienceOn: true, musicOn: false }))).toMatchObject({ ambienceOn: true, musicOn: false });
  });
});
