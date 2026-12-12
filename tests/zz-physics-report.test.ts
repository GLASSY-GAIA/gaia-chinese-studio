import { it } from "vitest";
import { HOTSPOT_SLOTS } from "@/data/story/scenes";
import { SCENE_PHYSICS } from "@/data/story/scenePhysics";
import { checkScene, type Box } from "@/lib/story/scenePhysics";
it("report", () => {
  const pre = process.env.PHYS ?? "";
  for (const [bg, phys] of Object.entries(SCENE_PHYSICS)) {
    if (!bg.startsWith(pre)) continue;
    for (const i of checkScene(bg, HOTSPOT_SLOTS[bg as keyof typeof HOTSPOT_SLOTS] as Record<string, Box>, phys!)) console.log(`ISSUE ${i.scene}:${i.prop} [${i.rule}] ${i.detail}`);
  }
});
