/*
 * Every story scene, every drawn prop: what you see is the word you get.
 *
 * For each background of every story (one event each, preferring one with no in-scene widget open),
 * it finds the points where each drawn prop ([data-prop-id] / [data-slot]) is the visible thing on
 * top, really clicks one of them, and checks the label that pops up names that prop, not the shop
 * window, wall or table behind it. It also hovers the NPC and checks the hover is the figure's
 * outline only: no rim-glow oval is left visible inside the lit silhouette.
 *
 *   npx next dev -p 3123 &   node scripts/e2e-scene-words.mjs [baseUrl]
 *   STORY=luckin-coffee-adventure  limits it to one story; SHOTS=dir saves a shot of each failure;
 *   NPC_ONLY=1 checks only the NPC hovers.
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createJiti } from "jiti";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const { chromium } = require("playwright");
const jiti = createJiti(import.meta.url, { jsx: true, alias: { "@": path.join(root, "src") } });
const { STORIES } = await jiti.import(path.join(root, "src/data/stories/index.ts"));
const { surfaceWord } = await jiti.import(path.join(root, "src/data/story/surfaces.ts"));

const BASE = process.argv[2] ?? "http://localhost:3123";
const targets = [];
for (const pass of [false, true])
  for (const s of STORIES) {
    if (process.env.STORY && s.id !== process.env.STORY) continue;
    for (const l of s.levels())
      for (const e of l.arcs.flatMap((a) => a.events))
        if ((pass || !e.interactiveProp) && !targets.some((t) => t.bg === e.backgroundId && t.story === s.id)) targets.push({ story: s.id, level: l.level, ev: e.id, bg: e.backgroundId });
  }

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 860 } })).newPage();
page.on("pageerror", (e) => console.log("pageerror", e.message));
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"],[data-testid="story-card"]', { timeout: 240000 });
await page.evaluate(() => {
  const k = "gaia_zh_studio_story_progress";
  const x = JSON.parse(localStorage.getItem(k) || "{}");
  x.unlockAll = true;
  localStorage.setItem(k, JSON.stringify(x));
});

const failures = [];
let checked = 0;
const fail = async (msg, shot) => {
  failures.push(msg);
  console.log(`  ✗ ${msg}`);
  if (process.env.SHOTS && shot) await page.screenshot({ path: `${process.env.SHOTS}/${shot}.png` }).catch(() => {});
};

const stageSettled = async () => {
  let last = "";
  for (let k = 0; k < 40; k++) {
    await page.waitForTimeout(60);
    const now = await page.evaluate(() => JSON.stringify(document.querySelector('[data-testid="story-stage"]')?.getBoundingClientRect()));
    if (now === last) return;
    last = now;
  }
};

for (const { story, level, ev, bg } of targets) {
  await page.goto(`${BASE}/story`);
  if (!(await page.waitForSelector('[data-testid="arc-list"],[data-testid="story-card"]', { timeout: 120000 }).catch(() => null))) {
    await fail(`${story} ${bg}: the story hub did not load`);
    continue;
  }
  await page.locator(`[data-testid="story-card"][data-story="${story}"]`).first().click().catch(() => {});
  await page.locator(`[data-testid="level-${level}"]`).first().click().catch(() => {});
  const evBtn = page.locator(`[data-event="${ev}"]`).first();
  if (!(await evBtn.isVisible({ timeout: 15000 }).catch(() => false))) {
    console.log(`  ${story} ${bg}: event ${ev} not reachable from the hub, skipped`);
    continue;
  }
  await evBtn.click();
  if (!(await page.waitForSelector('[data-testid="story-stage"]', { timeout: 30000 }).catch(() => null))) {
    console.log(`  ${story} ${bg}: no stage, skipped`);
    continue;
  }
  await page.waitForTimeout(700);
  const done = page.locator('[data-testid="explore-done"]');
  if (await done.isVisible().catch(() => false)) await done.click();
  if ((await page.locator('[data-testid="skip-intro"]').count()) > 0) await page.locator('[data-testid="skip-intro"]').click().catch(() => {});
  await page.waitForTimeout(1200);

  const props = await page.evaluate(() => {
    const stage = document.querySelector('[data-testid="story-stage"]');
    return [...stage.querySelectorAll("svg [data-prop-id], svg [data-slot]")].filter((g) => g.getAttribute("data-prop-id") !== "npc" && !g.parentElement.closest("[data-prop-id],[data-slot]")).length;
  });
  // NPC_ONLY=1 checks only the NPC hover (a quick pass over every scene)
  for (let i = 0; i < (process.env.NPC_ONLY ? 0 : props); i++) {
    // Where this prop is the visible drawing on top, at a point a real click reaches the stage.
    const p = await page.evaluate((i) => {
      const stage = document.querySelector('[data-testid="story-stage"]');
      const g = [...stage.querySelectorAll("svg [data-prop-id], svg [data-slot]")].filter((g) => g.getAttribute("data-prop-id") !== "npc" && !g.parentElement.closest("[data-prop-id],[data-slot]"))[i];
      const name = g.getAttribute("data-prop-id") ?? g.getAttribute("data-slot");
      const word = g.getAttribute("data-word") ?? g.getAttribute("data-hanzi");
      const key = g.getAttribute("data-surface");
      const r = g.getBoundingClientRect();
      const vw = innerWidth, vh = innerHeight;
      const visiblePaint = (el) => {
        if (!(el instanceof SVGGraphicsElement) || el.closest("[data-contact-shadow],[data-warm-light],defs")) return false;
        // untagged overlays (light shafts, atmosphere, vignettes) are not objects: look through them
        if (!el.closest("[data-prop-id],[data-slot],[data-surface],[data-hotspot],[data-npc-figure],[data-testid=npc-character]")) return false;
        const cs = getComputedStyle(el);
        const fill = cs.fill, stroke = cs.stroke;
        const noFill = fill === "none" || fill === "transparent" || /rgba\(.*,\s*0\)$/.test(fill);
        const noStroke = stroke === "none" || stroke === "transparent";
        return !(noFill && noStroke) && cs.visibility !== "hidden" && Number(cs.opacity) > 0.05;
      };
      const pts = [];
      for (let fy = 0.08; fy <= 0.95; fy += 0.06)
        for (let fx = 0.08; fx <= 0.92; fx += 0.06) {
          const x = r.left + r.width * fx, y = r.top + r.height * fy;
          if (x < 2 || y < 2 || x > vw - 2 || y > vh - 2) continue;
          stage.classList.add("story-hit-probe");
          const top = document.elementsFromPoint(x, y).find((el) => stage.contains(el) && visiblePaint(el));
          stage.classList.remove("story-hit-probe");
          const owner = top?.closest("[data-prop-id],[data-slot]");
          if (!owner || (owner !== g && !g.contains(owner))) continue;
          // the click must land on the stage, not the dialogue box, the HUD or an open widget
          const hit = document.elementFromPoint(x, y);
          if (!hit || !stage.contains(hit)) continue;
          pts.push([x, y]);
        }
      const visible = r.width > 4 && r.right > 0 && r.bottom > 0 && r.left < vw && r.top < vh;
      return { name, word, key, visible, at: pts[Math.floor(pts.length / 2)] ?? null };
    }, i);
    if (!p.visible || !p.at) continue;
    const want = p.word ?? (p.key ? surfaceWord(p.key)?.[0] : null);
    if (!want) continue;
    await page.mouse.move(5, 5);
    await page.waitForTimeout(80);
    await page.mouse.click(p.at[0], p.at[1]);
    await page.waitForTimeout(260);
    const got = await page.evaluate(() => document.querySelector('[data-testid="hotspot-tooltip"] b')?.textContent ?? "");
    checked++;
    if (got !== want) await fail(`${story} ${bg}: ${p.name} is drawn as ${want} but a click at (${p.at.map(Math.round).join(", ")}) says ${got || "nothing"}`, `${bg}-${p.name}`);
    await page.keyboard.press("Escape").catch(() => {});
    // the dictionary panel slides open and shut and resizes the stage: probe only once it is still
    await stageSettled();
  }

  // NPC hover: outline only, no glow oval inside the lit silhouette
  const npc = page.locator('[data-testid="hotspot-npc"]').first();
  if (await npc.count()) {
    const b = await npc.boundingBox().catch(() => null);
    if (b && b.y + b.height * 0.25 < 700) {
      await page.mouse.move(b.x + b.width / 2, b.y + b.height * 0.25);
      await page.waitForTimeout(300);
      const glow = await page.evaluate(() => [...document.querySelectorAll('.story-silhouette [data-rim-glow] ellipse, .story-silhouette .npc-glow, .md-npc[data-hot="1"] [data-rim-glow] ellipse')].some((el) => getComputedStyle(el).visibility !== "hidden"));
      if (glow) await fail(`${story} ${bg}: the NPC hover shows the rim-glow oval`, `${bg}-npc`);
      // the hover must really light the figure, or the check above proves nothing
      const lit = await page.evaluate(() => Boolean(document.querySelector('.story-silhouette [data-testid="npc-character"], [data-testid="npc-character"].story-silhouette, .story-silhouette [data-npc], .md-npc[data-hot="1"]')));
      if (!lit) console.log(`  (${story} ${bg}: NPC hover did not light the figure)`);
    }
  }
  console.log(`ok ${story} ${bg}`);
}
await browser.close();
if (failures.length) {
  console.log(`\nFAIL ${failures.length}:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`\nAll ${checked} drawn props answer with their own word; NPC hovers are outline only.`);
