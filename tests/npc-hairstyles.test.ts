import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HairBack, HairFront, FEMALE_HAIR_STYLES, MALE_HAIR_STYLES, BACK_HAIR_STYLES } from "@/components/story/art/HairStyles";
import { MarketVendor } from "@/components/story/art/GuangzhouMarketArt";
import { LivestreamPerson } from "@/components/story/scenes/LivestreamShoppingScenes";
import { GuangdongPerson } from "@/components/story/scenes/GuangdongFactoryScenes";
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
  it("draws every style in front, and the long styles behind the body too", () => {
    for (const s of [...FEMALE_HAIR_STYLES, ...MALE_HAIR_STYLES]) expect(style(svg(h(HairFront, { style: s, color: "#222" })))).toBe(s);
    for (const s of [...FEMALE_HAIR_STYLES, ...MALE_HAIR_STYLES]) {
      const back = svg(h(HairBack, { style: s, color: "#222" }));
      if (BACK_HAIR_STYLES.includes(s)) expect(back).toContain(`data-hair-back="${s}"`);
      else expect(back).toBe("<svg></svg>");
    }
  });

  // within each story the cast should not share one haircut
  const stories: Record<string, Record<string, string | undefined>> = {
    haidilao: Object.fromEntries(["greeter_xiaolin", "manager_zhou", "cashier_xiaoyu", "local_friend_anu", "server_xiaochen", "noodle_master_wang"].map((id) => [id, style(svg(h(NpcCharacter, { id: id as never, mood })))])),
    luckin: Object.fromEntries(["lk_clerk", "lk_coworker", "lk_manager", "lk_barista", "lk_friend", "lk_supervisor", "lk_rider"].map((id) => [id, style(svg(h(LuckinNpc, { id: id as never, mood })))])),
    mixue: Object.fromEntries(["mx_staff", "mx_friend", "mx_coworker", "mx_club_lead", "mx_maker", "mx_classmate", "mx_manager", "mx_rider", "mx_club_member"].map((id) => [id, style(svg(h(MixueNpc, { id: id as never, mood })))])),
    retail: Object.fromEntries(["rjob_lin", "rjob_chen", "rjob_liu", "rjob_friend", "rjob_wang", "rjob_li", "rjob_zhang", "rjob_zhou", "rjob_zhao"].map((id) => [id, style(svg(h(RetailPerson, { id: id as never, mood })))])),
    metro: Object.fromEntries(["colleague_xiaoli", "auntie_chen", "metro_staff", "airport_staff", "didi_support", "driver_wang", "friend_xiaozhang", "panel_speaker"].map((id) => [id, style(svg(h(RetailPerson, { id: id as never, mood })))])),
    sichuan: Object.fromEntries(["sc_anna", "sc_prof", "sc_wang", "sc_jie", "sc_popo", "sc_zhou", "sc_vendor", "sc_uncle"].map((id) => [id, style(svg(h(SichuanPerson, { id: id as never, mood })))])),
    market: Object.fromEntries(["gzm_veg", "gzm_fruit", "gzm_tofu", "gzm_meat", "gzm_seafood", "gzm_dry", "gzm_deli"].map((id) => [id, style(svg(h(MarketVendor, { id: id as never, mood })))])),
    livestream: Object.fromEntries(["ls_wang", "ls_jie", "ls_tingting", "ls_host", "ls_cs", "ls_ayi"].map((id) => [id, style(svg(h(LivestreamPerson, { id: id as never, mood })))])),
    guangdong: Object.fromEntries(["gd_chen", "gd_aming", "gd_wang", "gd_li", "gd_zhang", "gd_liu", "gd_zhao", "gd_huang", "gd_lin"].map((id) => [id, style(svg(h(GuangdongPerson, { id: id as never, mood })))])),
  };
  it.each(Object.keys(stories))("%s: every character has its own hairstyle", (story) => {
    const styles = Object.values(stories[story]);
    expect(styles.every(Boolean)).toBe(true);
    expect(new Set(styles).size).toBe(styles.length);
  });

  it("keeps a recurring character's hairstyle the same across stories (安娜)", () => {
    const pku = style(svg(h(PkuPerson, { id: "pku_anna" as never, expression: "neutral" as never })));
    const pkuCast = ["pku_li", "pku_anna", "pku_legal", "pku_office", "pku_wang", "pku_zhang", "pku_chen", "pku_wuye", "pku_neighbor"].map((id) => style(svg(h(PkuPerson, { id: id as never, expression: "neutral" as never }))));
    expect(new Set(pkuCast).size).toBe(pkuCast.length);
    expect(pku).toBe("blunt_pony");
    expect(stories.sichuan.sc_anna).toBe(pku);
  });

  it("gives the Meiyijia clerk (female) the hime cut", () => {
    expect(style(svg(h(MeiyijiaClerk, { gender: "female", mood })))).toBe("hime");
  });
});

describe("shared NPC wardrobe", () => {
  const garment = (html: string) => html.match(/data-garment="([a-z_]+)"/)?.[1];
  it("dresses casual and office characters from the wardrobe, keeping staff uniforms", () => {
    expect(garment(svg(h(NpcCharacter, { id: "local_friend_anu" as never, mood })))).toBe("cardigan");
    expect(garment(svg(h(NpcCharacter, { id: "greeter_xiaolin" as never, mood })))).toBeUndefined();
    expect(garment(svg(h(RetailPerson, { id: "rjob_zhang" as never, mood })))).toBe("blazer");
    expect(garment(svg(h(RetailPerson, { id: "metro_staff" as never, mood })))).toBeUndefined();
    expect(garment(svg(h(LuckinNpc, { id: "lk_friend" as never, mood })))).toBe("streetwear");
    expect(garment(svg(h(MixueNpc, { id: "mx_club_lead" as never, mood })))).toBe("sweater_vest");
    expect(garment(svg(h(SichuanPerson, { id: "sc_popo" as never, mood })))).toBe("tangzhuang");
    expect(garment(svg(h(LivestreamPerson, { id: "ls_jie" as never, mood })))).toBe("trucker");
    expect(garment(svg(h(LivestreamPerson, { id: "ls_host" as never, mood })))).toBeUndefined();
  });

  it("keeps 安娜 in the same coral flower knit in both stories", () => {
    expect(garment(svg(h(PkuPerson, { id: "pku_anna" as never, expression: "neutral" as never })))).toBe("knit_sweater");
    expect(garment(svg(h(SichuanPerson, { id: "sc_anna" as never, mood })))).toBe("knit_sweater");
  });
});
