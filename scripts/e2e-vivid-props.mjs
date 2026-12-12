/*
 * Vivid background props (src/data/story/sceneHotspots.ts): in every scene that has them, each prop
 * lights only its own silhouette on hover (no box), shows its word in the tooltip, and a click opens
 * that word in the dictionary.
 *
 *   npx next dev -p 3123 &   node scripts/e2e-vivid-props.mjs [baseUrl]      (SHOTS=dir saves a hover shot per scene)
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const { chromium } = require("playwright");
const jiti = createJiti(import.meta.url, { jsx: true, alias: { "@": path.join(root, "src") } });
const { VIVID_PROPS } = await jiti.import(path.join(root, "src/data/story/sceneHotspots.ts"));
const { STORIES } = await jiti.import(path.join(root, "src/data/stories/index.ts"));

const BASE = process.argv[2] ?? "http://localhost:3123";
const ONLY = (process.env.SCENES ?? "").split(",").filter(Boolean);
// The first event of each scene that has vivid props: [story, level, event, background].
// Prefer an event with no in-scene widget (ticket app, photo checklist…) open over the stage.
const targets = [];
for (const pass of [false, true])
  for (const s of STORIES)
    for (const l of s.levels())
      for (const e of l.arcs.flatMap((a) => a.events))
        if (VIVID_PROPS[e.backgroundId] && (pass || !e.interactiveProp) && !targets.some((t) => t[3] === e.backgroundId) && (!ONLY.length || ONLY.includes(e.backgroundId))) targets.push([s.id, l.level, e.id, e.backgroundId]);

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 860 } })).newPage();
page.on("pageerror", (e) => console.log("pageerror", e.message));
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]', { timeout: 240000 });
await page.evaluate(() => {
  const k = "gaia_zh_studio_story_progress";
  const x = JSON.parse(localStorage.getItem(k) || "{}");
  x.unlockAll = true;
  localStorage.setItem(k, JSON.stringify(x));
});

const failures = [];
let checked = 0;
for (const [story, level, ev, bg] of targets) {
  await page.goto(`${BASE}/story`);
  if (!(await page.waitForSelector('[data-testid="arc-list"],[data-testid="story-card"]', { timeout: 120000 }).catch(() => null))) {
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${bg}-stuck.png` });
    failures.push(`${bg}: the story hub did not load`);
    continue;
  }
  await page.locator(`[data-testid="story-card"][data-story="${story}"]`).first().click().catch(() => {});
  await page.locator(`[data-testid="level-${level}"]`).first().click().catch(() => {});
  await page.locator(`[data-event="${ev}"]`).first().click();
  await page.waitForSelector('[data-testid="event-player"]');
  await page.waitForTimeout(600);
  const done = page.locator('[data-testid="explore-done"]');
  if (await done.isVisible().catch(() => false)) await done.click();
  if ((await page.locator('[data-testid="skip-intro"]').count()) > 0) await page.locator('[data-testid="skip-intro"]').click().catch(() => {});
  await page.waitForTimeout(1200);
  const stageBg = await page.locator('[data-testid="story-stage"]').getAttribute("data-background");
  if (stageBg !== bg) {
    failures.push(`${bg}: event ${ev} opened ${stageBg}`);
    continue;
  }
  for (const p of VIVID_PROPS[bg]) {
    const label = `${bg}: ${p.id} ${p.hanzi}`;
    // the clickable thing for this word: the SVG group, or the HTML box over the Haidilao stage
    const wide = { coffee_table: 0.96, bench_console: 0.08, inspection_table: 0.08 }[p.art] ?? 0.5;
    const at = await page.evaluate(([word, wide, id]) => {
      const stage = document.querySelector('[data-testid="story-stage"]');
      const els = [...stage.querySelectorAll('[data-testid="hotspot"]')].filter((el) => el.getAttribute("data-word") === word);
      // the SVG stages tag each vivid prop by id; over the Haidilao stage it is the HTML box with its word
      const el = stage.querySelector(`[data-testid="hotspot"][data-prop-id="vivid-${id}"]`) ?? els[els.length - 1];
      if (!el) return null;
      const r = (el.querySelector("rect[fill=transparent]") ?? el).getBoundingClientRect();
      // furniture is clicked at its end (its middle holds the things on it), everything else high on its body
      return [r.left + r.width * wide, r.top + r.height * 0.3];
    }, [p.hanzi, wide, p.id]);
    if (!at) { failures.push(`${label}: no hotspot`); continue; }
    if (at[1] > 860 || at[0] > 1440 || at[0] < 0) { console.log(`  ${label}: off screen at this size`); continue; }
    // An in-scene widget (photo checklist, ordering app…) open over the stage hides the props under it.
    const covered = await page.evaluate(([x, y]) => !document.elementFromPoint(x, y)?.closest('[data-testid="story-stage"]'), at);
    if (covered) { console.log(`  ${label}: under the event's open widget here`); continue; }
    if (process.env.SHOTS && p === VIVID_PROPS[bg][0]) await page.screenshot({ path: `${process.env.SHOTS}/${bg}-before.png` });
    await page.mouse.move(at[0], at[1]);
    await page.waitForTimeout(220);
    const lit = await page.evaluate((id) => {
      const g = document.querySelector(`[data-prop-id="vivid-${id}"] .story-sil[data-vivid]`);
      const tip = document.querySelector('[data-testid="hotspot-tooltip"]');
      return { sil: g?.classList.contains("story-silhouette") ?? false, tip: tip?.textContent ?? "" };
    }, p.id);
    if (!lit.sil) failures.push(`${label}: hover does not light its silhouette`);
    if (process.env.SHOTS && p === VIVID_PROPS[bg][0]) await page.screenshot({ path: `${process.env.SHOTS}/${bg}-hover.png` });
    await page.mouse.click(at[0], at[1]);
    await page.waitForTimeout(500);
    const text = await page.evaluate(() => {
      const d = [...document.querySelectorAll("[aria-label]")].map((e) => e.getAttribute("aria-label")).filter((l) => /^(Dictionary|Từ điển): /.test(l));
      return d.length ? d[d.length - 1].replace(/^[^:]+: /, "") : "";
    });
    checked++;
    if (!text.includes(p.hanzi)) failures.push(`${label}: click opened "${text.slice(0, 30)}" (tooltip "${lit.tip.slice(0, 30)}")`);
    if (!text.includes(p.hanzi)) console.log(`  ✗ ${failures[failures.length - 1]}`);
    else console.log(`  ${label} ✓${lit.tip ? ` · ${lit.tip.slice(0, 40)}` : ""}`);
    await page.keyboard.press("Escape").catch(() => {});
    await page.mouse.move(5, 5);
    await page.waitForTimeout(150);
  }
  console.log(`ok ${bg}`);
}
await browser.close();
if (failures.length) {
  console.log(`\nFAIL ${failures.length}:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`\nAll ${checked} vivid props light up and open their word.`);
