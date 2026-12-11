import { describe, expect, it } from "vitest";
import { SpokenWordTracker, buildTimeline } from "@/lib/audio/spokenWordTracker";

const SENT = "一盏灯可以照亮一个房间，而一颗善良的心，可以照亮另一个人的世界";
const WORDS = ["一盏", "灯", "可以", "照亮", "一个", "房间", "，", "而", "一颗", "善良", "的", "心", "，", "可以", "照亮", "另", "一个", "人", "的", "世界"];
function tokens() {
  let at = 0;
  return WORDS.map((w) => {
    const t = { text: w, isHan: /\p{Script=Han}/u.test(w), start: at, end: at + w.length };
    at += w.length;
    return t;
  });
}

describe("spoken-word tracker", () => {
  it("builds exact spans and Mandarin weights", () => {
    const { tokens: tl, total } = buildTimeline(tokens());
    expect(tl.map((t) => SENT.slice(t.charStart, t.charEnd))).toEqual(WORDS);
    expect(tl[6].isPunctuation).toBe(true);
    expect(tl[10].weight).toBe(0.65);
    expect(tl[3].weight).toBe(2);
    expect(total).toBeGreaterThan(20);
  });
  it("walks every 一 in order by boundary char index (never back to the first)", () => {
    const tr = new SpokenWordTracker(tokens());
    const ones = [...SENT].flatMap((c, i) => (c === "一" ? [i] : []));
    const hit = ones.map((i) => SENT.slice(tr.atChar(i)).slice(0, 2));
    expect(hit).toEqual(["一盏", "一个", "一颗", "一个"]);
    expect(tr.atChar(0)).toBe(ones[3]); // a stale boundary can't pull it back
  });
  it("walks forward by time and skips punctuation", () => {
    const tr = new SpokenWordTracker(tokens());
    const seen: string[] = [];
    for (let ms = 0; ms <= 10000; ms += 50) {
      const c = tr.atTime(ms, 10000);
      const w = WORDS[tokens().findIndex((t) => t.start === c)];
      if (c >= 0 && seen[seen.length - 1] !== w) seen.push(w);
    }
    expect(seen).toEqual(WORDS.filter((w) => w !== "，"));
  });
});
