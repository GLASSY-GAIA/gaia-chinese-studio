import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { STORIES } from "@/data/stories";
import { propHelp } from "@/components/story/propHelp";
import { PropHelpBar } from "@/components/story/PropHelpBar";
import { buyMatches, evidenceMatches } from "@/components/story/LivestreamProps";
import { flavorMatches, storyboardOk } from "@/components/story/SichuanProps";
import { LIVE_PRODUCTS, manjianTotal } from "@/data/stories/livestream/world";
import { DOC_THESES } from "@/data/stories/sichuan/world";
import type { InteractivePropConfig, StoryEvent } from "@/types/story";

const props: Array<{ story: string; event: StoryEvent; config: InteractivePropConfig }> = STORIES.flatMap((s) =>
  s.levels().flatMap((l) => l.arcs.flatMap((a) => a.events.filter((e) => e.interactiveProp).map((e) => ({ story: s.id, event: e, config: e.interactiveProp! })))),
);
/** Widgets whose own Done button is always available: they need hints, not a skip. */
const NEVER_BLOCKS = new Set(["queue_kiosk", "bill_scanner", "store_explore"]);

describe("story widget fallback (hints, answer, skip)", () => {
  it("covers every interactive widget in every story", () => {
    expect(props.length).toBeGreaterThan(50);
    expect(new Set(props.map((p) => p.story)).size).toBeGreaterThanOrEqual(8);
  });

  it("gives every widget hints and every blocking widget a worked answer the dialogue can use", () => {
    for (const { event, config } of props) {
      const h = propHelp(config);
      expect(h.hints.length, event.id).toBeGreaterThan(0);
      for (const hint of h.hints) expect(hint.trim(), event.id).not.toBe("");
      if (NEVER_BLOCKS.has(config.type)) continue;
      expect(h.answer, event.id).toBeTruthy();
      expect(h.answer!.zh.trim(), event.id).not.toBe("");
      expect(h.answer!.byLang.en?.trim(), event.id).toBeTruthy();
      expect(h.answer!.byLang.vi?.trim(), event.id).toBeTruthy();
      // Steps go one further each time: at least two for anything but trivial pickers.
      if (!["metro_ticket_machine", "jin_scale"].includes(config.type)) expect(h.hints.length, event.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("answers the way each widget's own check would accept", () => {
    for (const { event, config } of props) {
      const a = propHelp(config).answer;
      if (!a) continue;
      const goal = config.livestream;
      if (config.type === "douyin_livestream_room" && goal?.mode !== "ask") {
        const p = LIVE_PRODUCTS.find((x) => x.id === goal?.product) ?? LIVE_PRODUCTS[0];
        const color = p.colors.findIndex((c) => a.ids.includes(c.zh));
        const size = p.sizes ? p.sizes.findIndex((s) => a.ids.includes(s.zh)) : 0;
        const qty = Number(a.ids.find((x) => x.startsWith("x"))!.slice(1));
        expect(buyMatches(goal, p, color, size, qty), event.id).toBe(true);
      }
      if (config.type === "evidence_dispute_builder") expect(evidenceMatches(goal?.mode === "platform", a.ids), event.id).toBe(true);
      if (config.type === "double11_manjian_calculator" && goal?.mode !== "bundle") expect(a.total, event.id).toBe(manjianTotal(["curtain", "sheet", "pillow", "storage"], ["platform", "store"]).total);
      if (config.type === "flavor_spice_profiler") {
        const la = Number(a.ids.find((x) => x.startsWith("la:"))!.slice(3));
        const ma = Number(a.ids.find((x) => x.startsWith("ma:"))!.slice(3));
        expect(flavorMatches(config.culinary, la, ma, a.ids.includes("cool")), event.id).toBe(true);
      }
      if (config.type === "documentary_storyboard") {
        const thesis = a.ids.find((x) => DOC_THESES.some((t) => t.id === x)) ?? null;
        expect(storyboardOk(config.culinary?.set, thesis, a.ids.filter((x) => x !== thesis)), event.id).toBe(true);
      }
      if (config.type === "skewer_pot_counter") expect(a.ids.length, event.id).toBe(config.culinary?.sticks ?? 8);
      if (config.type === "jin_scale") expect(a.liang, event.id).toBe(config.targetLiang ?? 10);
    }
  });

  it("shows the hint button and a skip under the 满减 calculator", () => {
    const d11 = props.find((p) => p.config.type === "double11_manjian_calculator" && p.config.livestream?.mode !== "bundle")!;
    const html = renderToStaticMarkup(createElement(PropHelpBar, { config: d11.config, onAnswer: () => undefined }));
    expect(html).toContain('data-testid="prop-help-toggle"');
    expect(html).toContain('data-testid="prop-skip"');
    expect(html).toContain('data-testid="prop-hint"');
  });
});
