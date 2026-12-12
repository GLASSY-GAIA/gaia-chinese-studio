/*
 * Haidilao scenes: every prop the stage draws (slot props and the table dressing) answers with its
 * own word when clicked, never with the table, wall or floor under it.
 *
 * For each Haidilao background it opens one story event, then for every drawn prop group finds the
 * points that prop actually paints on top (the same probe the stage uses on click), really clicks
 * one of them, and checks the label that pops up. A prop that is untagged, hidden under something
 * else, or that resolves to another word fails.
 *
 *   npx next dev -p 3123 &   node scripts/e2e-haidilao-props.mjs [baseUrl]
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const { chromium } = require("playwright");
const jiti = createJiti(import.meta.url, { alias: { "@": path.join(root, "src") } });
const { surfaceWord } = await jiti.import(path.join(root, "src/data/story/surfaces.ts"));

const BASE = process.argv[2] ?? "http://localhost:3123";
/** One event per Haidilao background: [background, level, event id]. */
const EVENTS = [
  ["reception_desk", 1, "hsk1-arc1-e2"],
  ["dining_booth", 1, "hsk1-arc2-e2"],
  ["sauce_bar", 2, "hsk2-arc2-e2"],
  ["noodle_stage", 3, "hsk3-arc2-e1"],
  ["waiting_area", 5, "hsk5-arc2-e2"],
  ["checkout_counter", 6, "hsk6-arc2-e2"],
];

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 860 } })).newPage();
page.on("pageerror", (e) => console.log("pageerror", e.message));
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]', { timeout: 180000 });
await page.evaluate(() => {
  const k = "gaia_zh_studio_story_progress";
  const x = JSON.parse(localStorage.getItem(k) || "{}");
  x.unlockAll = true;
  localStorage.setItem(k, JSON.stringify(x));
});

const failures = [];
let checked = 0;
for (const [bg, level, ev] of EVENTS) {
  await page.goto(`${BASE}/story`);
  await page.waitForSelector('[data-testid="arc-list"]');
  await page.locator(`[data-testid="story-card"][data-story="haidilao-adventure"] [data-testid="level-${level}"]`).first().click().catch(() => page.locator(`[data-testid="level-${level}"]`).first().click());
  await page.locator(`[data-event="${ev}"]`).first().click();
  await page.waitForSelector('[data-testid="event-player"]');
  await page.waitForTimeout(500);
  const done = page.locator('[data-testid="explore-done"]');
  if (await done.isVisible().catch(() => false)) await done.click();
  if ((await page.locator('[data-testid="skip-intro"]').count()) > 0) await page.locator('[data-testid="skip-intro"]').click().catch(() => {});
  await page.waitForTimeout(1200);
  const stageBg = await page.locator('[data-testid="story-stage"]').getAttribute("data-background");
  if (stageBg !== bg) {
    failures.push(`${bg}: event ${ev} opened ${stageBg}`);
    continue;
  }

  await page.waitForTimeout(1500);
  const count = await page.evaluate(() => {
    const stage = document.querySelector('[data-testid="story-stage"]');
    return stage.querySelectorAll("svg [data-slot]").length + stage.querySelectorAll('[data-testid="scene-dressing"] > g').length;
  });
  for (let i = 0; i < count; i++) {
    // Where this prop paints on top (probed as the stage probes a click), at a point the click really reaches the stage.
    const p = await page.evaluate((i) => {
      const stage = document.querySelector('[data-testid="story-stage"]');
      const g = [...stage.querySelectorAll("svg [data-slot]"), ...stage.querySelectorAll('[data-testid="scene-dressing"] > g')][i];
      const name = g.getAttribute("data-slot") ? `slot ${g.getAttribute("data-slot")}` : `dressing #${i}`;
      const key = g.getAttribute("data-surface");
      // A prop the current line asks about answers with that hotspot's word instead.
      const own = g.getAttribute("data-hotspot") ? g.getAttribute("data-word") : null;
      const r = g.getBoundingClientRect();
      const vw = innerWidth, vh = innerHeight;
      const painted = [], reach = [], others = new Set();
      for (let fy = 0.1; fy <= 0.95; fy += 0.05)
        for (let fx = 0.1; fx <= 0.9; fx += 0.05) {
          const x = r.left + r.width * fx, y = r.top + r.height * fy;
          if (x < 2 || y < 2 || x > vw - 2 || y > vh - 2) continue;
          stage.classList.add("story-hit-probe");
          const top = document.elementsFromPoint(x, y).find((el) => stage.contains(el) && el instanceof SVGElement && el.closest("[data-surface],[data-hotspot]"));
          stage.classList.remove("story-hit-probe");
          const hit = top?.closest("[data-surface],[data-hotspot]");
          // On top is this prop, or the backdrop's own drawing of the same thing (it answers the same word).
          if (!hit || (hit !== g && !(key && !own && hit.getAttribute("data-surface") === key && !hit.getAttribute("data-hotspot")))) {
            if (hit) others.add(hit.getAttribute("data-surface") ?? hit.getAttribute("data-word"));
            continue;
          }
          painted.push([x, y]);
          // The click must land on the stage's surface layer, not a hotspot, the dialogue or the HUD.
          if (document.elementFromPoint(x, y)?.getAttribute("data-testid") === "scene-surface") reach.push([x, y]);
        }
      const visible = r.right > 0 && r.bottom > 0 && r.left < vw && r.top < vh && r.width > 4;
      return { other: [...others].join(", "), name, key, own, visible, painted: painted.length, at: reach[Math.floor(reach.length / 2)] ?? null };
    }, i);
    if (!p.visible) continue;
    const label = `${bg}: ${p.name}`;
    if (!p.key && !p.own) { failures.push(`${label}: drawn prop has no word (no data-surface or hotspot), a click falls through to the table`); continue; }
    const want = p.own ?? surfaceWord(p.key)?.[0];
    if (!want) { failures.push(`${label}: unknown word key "${p.key}"`); continue; }
    if (!p.painted) { failures.push(`${label} (${want}): nothing of it is clickable on top (hidden under another layer: ${p.other})`); continue; }
    if (!p.at) { console.log(`  ${label}: ${want} is under the line's own hotspot or the dialogue here`); continue; }
    // The picked word opens in the dictionary panel (labelled "Dictionary: <word>"); the panel may
    // reflow the stage, so the hover label is not reliable and the next point is probed afresh.
    const before = await page.evaluate(() => [...document.querySelectorAll('[aria-label*=": "]')].map((e) => e.getAttribute("aria-label")).join("|"));
    await page.mouse.click(p.at[0], p.at[1]);
    await page.waitForFunction((b) => [...document.querySelectorAll('[aria-label*=": "]')].map((e) => e.getAttribute("aria-label")).join("|") !== b, before, { timeout: 4000 }).catch(() => {});
    const text = await page.evaluate(() => {
      const d = [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute("aria-label")).filter((l) => /^(Dictionary|Từ điển): /.test(l));
      return d.length ? d[d.length - 1].replace(/^[^:]+: /, "") : "";
    });
    checked++;
    if (!text.includes(want) && process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${bg}-${i}.png` });
    if (!text.includes(want)) failures.push(`${label}: click at (${p.at.map(Math.round).join(", ")}) says "${text.trim().slice(0, 30)}", expected ${want}`);
    else console.log(`  ${label}: ${want} ✓`);
    await page.keyboard.press("Escape").catch(() => {});
    await page.waitForTimeout(150);
  }
  console.log(`ok ${bg}`);
}
await browser.close();
if (failures.length) {
  console.log(`\nFAIL ${failures.length}:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`\nAll ${checked} drawn Haidilao props answer with their own word.`);
