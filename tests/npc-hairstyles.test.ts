import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HairBack, HairFront, FEMALE_HAIR_STYLES, MALE_HAIR_STYLES } from "@/components/story/art/HairStyles";
import { NpcCharacter } from "@/components/story/art/NpcCharacter";
import { MeiyijiaClerk } from "@/components/story/art/MeiyijiaArt";
import { LuckinNpc } from "@/components/story/art/LuckinArt";
import { MixueNpc } from "@/components/story/art/MixueArt";
import { PkuPerson } from "@/components/story/art/PkuRentalArt";
import { SichuanPerson } from "@/components/story/scenes/SichuanFoodScenes";
import { RetailPerson } from "@/components/story/art/RetailCareerArt";

const svg = (el: ReturnType<typeof h>) => renderToStaticMarkup(h("svg", null, el));
const style = (html: string) => html.match(/data-hair="([a-z_]+)"/)?.[1];
const mood = "idle" as never;

describe("shared NPC hairstyles", () => {
  it("draws every style in front, and the women's styles behind the body too", () => {
    for (const s of [...FEMALE_HAIR_STYLES, ...MALE_HAIR_STYLES]) expect(style(svg(h(HairFront, { style: s, color: "#222" })))).toBe(s);
    for (const s of FEMALE_HAIR_STYLES) expect(svg(h(HairBack, { style: s, color: "#222" }))).toContain(`data-hair-back="${s}"`);
    for (const s of MALE_HAIR_STYLES) expect(svg(h(HairBack, { style: s, color: "#222" }))).toBe("<svg></svg>");
  });

  // within each story the cast should not share one haircut
  const stories: Record<string, Record<string, string | undefined>> = {
    haidilao: Object.fromEntries(["greeter_xiaolin", "manager_zhou", "cashier_xiaoyu", "local_friend_anu", "server_xiaochen"].map((id) => [id, style(svg(h(NpcCharacter, { id: id as never, mood })))])),
    luckin: Object.fromEntries(["lk_coworker", "lk_manager", "lk_barista", "lk_friend", "lk_supervisor"].map((id) => [id, style(svg(h(LuckinNpc, { id: id as never, mood })))])),
    mixue: Object.fromEntries(["mx_friend", "mx_coworker", "mx_club_lead", "mx_classmate", "mx_manager", "mx_club_member"].map((id) => [id, style(svg(h(MixueNpc, { id: id as never, mood })))])),
    retail: Object.fromEntries(["rjob_lin", "rjob_liu", "rjob_friend", "rjob_wang", "rjob_li", "rjob_zhou", "rjob_zhao"].map((id) => [id, style(svg(h(RetailPerson, { id: id as never, mood })))])),
    metro: Object.fromEntries(["colleague_xiaoli", "didi_support", "driver_wang", "friend_xiaozhang"].map((id) => [id, style(svg(h(RetailPerson, { id: id as never, mood })))])),
    sichuan: Object.fromEntries(["sc_anna", "sc_prof", "sc_wang", "sc_jie"].map((id) => [id, style(svg(h(SichuanPerson, { id: id as never, mood })))])),
  };
  it.each(Object.keys(stories))("%s: every restyled character has its own hairstyle", (story) => {
    const styles = Object.values(stories[story]);
    expect(styles.every(Boolean)).toBe(true);
    expect(new Set(styles).size).toBe(styles.length);
  });

  it("keeps a recurring character's hairstyle the same across stories (安娜)", () => {
    const pku = style(svg(h(PkuPerson, { id: "pku_anna" as never, expression: "neutral" as never })));
    expect(pku).toBe("blunt_pony");
    expect(stories.sichuan.sc_anna).toBe(pku);
  });

  it("gives the Meiyijia clerk (female) the hime cut", () => {
    expect(style(svg(h(MeiyijiaClerk, { gender: "female", mood })))).toBe("hime");
  });
});
