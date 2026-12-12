import { describe, expect, it } from "vitest";
import { isMobilityScene } from "@/data/stories/metro/world";
import { isLivestreamScene } from "@/data/stories/livestream/world";
import { isGuangdongScene } from "@/data/stories/guangdong/world";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { backdropItems } from "@/components/story/art/Backdrop";
import type { BackgroundId } from "@/types/story";

// The set dressing must never sit on a clickable slot: a learner tapping a word should hit the prop.
// 瑞幸 (lk_*) and 蜜雪冰城 (mx_*) scenes draw their own set dressing in their own stage, and 零售求职 rooms (rj_*) are drawn whole by RetailCareerArt, 北大租房 rooms (pku_*) by PkuRentalArt, so they have no Backdrop entries.
// 城市出行记 scenes are drawn whole by MetroDidiArt and 四川街头美食 scenes (sc_*) by SichuanFoodScenes and 中国直播间购物记 scenes by LivestreamShoppingScenes and 广东工厂参观记 scenes by GuangdongFactoryScenes, so they have none either.
const BGS = Object.keys(HOTSPOT_SLOTS).filter((k) => k !== "npc" && !k.startsWith("lk_") && !k.startsWith("mx_") && !k.startsWith("rj_") && !k.startsWith("pku_") && !k.startsWith("sc_") && !isMobilityScene(k) && !isLivestreamScene(k) && !isGuangdongScene(k)) as BackgroundId[];
const overlap = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

describe("scene backdrops", () => {
  it("dress every background of all three stories", () => {
    const bare = BGS.filter((bg) => backdropItems(bg).length === 0);
    expect(bare).toEqual([]);
  });

  it.each(BGS)("%s: set dressing stays clear of the clickable slots", (bg) => {
    const slots = HOTSPOT_SLOTS[bg] as Record<string, { x: number; y: number; w: number; h: number }>;
    const hits: string[] = [];
    backdropItems(bg).forEach((it, i) => {
      for (const [name, s] of Object.entries(slots)) {
        const box = { x: s.x * 16, y: s.y * 9, w: s.w * 16, h: s.h * 9 };
        // Full-width ceiling bands may pass above a slot's top edge by a few units.
        if (overlap(it.box, box) > 0.04 * it.box.w * it.box.h && overlap(it.box, box) > 400) hits.push(`#${i} on ${name}`);
      }
    });
    expect(hits).toEqual([]);
  });
});
