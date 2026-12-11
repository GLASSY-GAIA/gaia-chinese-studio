import { afterEach, describe, expect, it } from "vitest";
import { readPublicAuthEnv } from "@/lib/auth/public-env";
import { itemHskLevels, matchesHsk } from "@/lib/save/hsk";

describe("public auth config at runtime", () => {
  const keep = { ...process.env };
  afterEach(() => {
    process.env = { ...keep };
  });
  it("reads NEXT_PUBLIC_* or the plain names per request", () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    process.env.SUPABASE_URL = "https://abc.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";
    expect(readPublicAuthEnv()).toEqual({ supabaseUrl: "https://abc.supabase.co", supabaseAnonKey: "anon" });
  });
});

describe("ĐÃ LƯU HSK filter", () => {
  it("matches the item's two hardest HSK levels, or untagged items", () => {
    const item = { search: { hskLevels: [1, 2, 4] } } as never;
    const lv = itemHskLevels(item);
    expect(lv).toEqual([2, 4]);
    expect(matchesHsk(lv, "4")).toBe(true);
    expect(matchesHsk(lv, "1")).toBe(false);
    expect(matchesHsk(lv, "any")).toBe(true);
    expect(matchesHsk([], "none")).toBe(true);
    expect(matchesHsk(lv, "none")).toBe(false);
  });
});

describe("ĐỌC TRÌNH PHÁT chunk", () => {
  it("+/− grows and trims the chunk on both edges, a row click resets it", async () => {
    const { usePlayer, playerUnit } = await import("@/lib/state/player");
    const mk = (i: number) => ({ id: `s${i}`, contentId: "c", seqIndex: i, paragraphIndex: 0, rawText: `第${i}句。`, startChar: 0, endChar: 3, startMs: null, endMs: null, tokens: [], pinyinText: "", viTranslation: `câu ${i}` }) as never;
    usePlayer.setState({ sentences: [0, 1, 2, 3, 4].map(mk), active: 2, range: null, playing: false });
    const p = () => usePlayer.getState();
    p().extendStart();
    expect(p().range).toEqual({ start: 1, end: 2 });
    p().extendEnd();
    p().extendEnd();
    expect(p().range).toEqual({ start: 1, end: 4 });
    p().extendEnd(); // already at the last sentence
    expect(p().range).toEqual({ start: 1, end: 4 });
    p().shrinkStart();
    p().shrinkEnd();
    expect(p().range).toEqual({ start: 2, end: 3 });
    const unit = playerUnit(p());
    expect(unit?.rawText).toBe("第2句。第3句。");
    expect(unit?.mergedLineIds).toEqual(["s2", "s3"]);
    p().shrinkEnd(); // one line left: back to "no chunk"
    expect(p().range).toBeNull();
    p().extendEnd();
    p().selectLine(0);
    expect(p().range).toBeNull();
    expect(p().active).toBe(0);
  });
});

describe("Chọn dự án mới unlock tiers", () => {
  it("every species has an XP cost; 3 plants and 3 animals are open from the start", async () => {
    const { GARDEN_CATALOG, isUnlocked, tierFor } = await import("@/lib/garden/catalog");
    expect(GARDEN_CATALOG.every((c) => Number.isFinite(c.unlockXp))).toBe(true);
    const open = GARDEN_CATALOG.filter((c) => isUnlocked(c, 0)).map((c) => c.id).sort();
    expect(open).toEqual(["lily", "milo_dog", "mimi_bunny", "pine", "pipi_duck", "sakura"]);
    expect(GARDEN_CATALOG.find((c) => c.id === "luna_unicorn")?.unlockXp).toBe(650);
    expect(tierFor(120).name).toBe("Tinh tế");
    expect(tierFor(420).name).toBe("Huyền thoại");
  });
});
