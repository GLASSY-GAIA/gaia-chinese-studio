// E2E for the 蜜雪冰城 story (Mixue Adventure). Run against `next dev -p 3123`:
//   node scripts/e2e-mixue.mjs [outDir]
// Zero scroll at 100dvh, the 雪王 standee (tooltip, audio, dictionary card), tight non-overlapping
// prop hit targets (auditStageHitboxes) with the dictionary open and closed, and the 🍦 order counter,
// on desktop, tablet and phone sizes.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/mixue";
const ID = "mixue-adventure";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const errors = [];
const audio = new Set();
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };

async function newPage(w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await ctx.addInitScript((id) => localStorage.setItem("gaia_zh_studio_story_active", id), ID);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|tts|speech|instant navigation/i.test(m.text())) errors.push(`console: ${m.text()}`); });
  p.on("response", (r) => { if (r.url().includes("/audio/mixue/")) audio.add(`${r.status()} ${r.url().split("/audio/mixue/")[1]}`); });
  return p;
}
const pastIntro = (p) => p.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS", null, { timeout: 15000 });

async function fits(p, label) {
  const m = await p.evaluate(() => {
    const pl = document.querySelector('[data-testid="event-player"]');
    const r = pl.getBoundingClientRect();
    const bad = [...pl.querySelectorAll("button, p, span, b")].filter((el) => {
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).visibility === "hidden" || el.closest('[data-testid="story-stage"]') || el.closest('[data-testid="story-dictionary"] .overflow-y-auto')) return false;
      return b.right > innerWidth + 1 || b.left < -1 || b.bottom > innerHeight + 1;
    }).map((el) => el.textContent.slice(0, 30));
    return { sh: Math.max(r.height, pl.scrollHeight), sw: Math.max(r.width, pl.scrollWidth), ih: innerHeight, iw: innerWidth, bad };
  });
  check(m.sh <= m.ih && m.sw <= m.iw && m.bad.length === 0, `${label}: zero scroll, all UI on screen (${m.sw}×${m.sh} in ${m.iw}×${m.ih})${m.bad.length ? " off-screen: " + m.bad.slice(0, 4).join(" | ") : ""}`);
}
async function audit(p, label) {
  const a = await p.evaluate(() => window.__auditStageHitboxes());
  check(a.props.length >= 6, `${label}: ${a.props.length} prop hit targets measured`);
  check(a.overlaps.length === 0, `${label}: no overlapping hit targets${a.overlaps.length ? " " + JSON.stringify(a.overlaps) : ""}`);
  check(a.loose.length === 0, `${label}: every hit target = drawing bbox + ≤4 px${a.loose.length ? " " + JSON.stringify(a.loose) : ""}`);
  if (a.tooltip) check(!a.tooltip.clipped, `${label}: tooltip inside the stage (12 px margin)`);
  return a;
}
async function openFirstEvent(p) {
  await p.goto(`${BASE}/story`);
  await p.waitForSelector('[data-testid="arc-list"]', { timeout: 180000 });
  if ((await p.getAttribute(`[data-story="${ID}"]`, "aria-selected")) !== "true") await p.locator(`[data-story="${ID}"]`).click();
  await p.waitForTimeout(400);
  await p.locator('[data-testid="event-button"]').first().click();
  await p.waitForSelector('[data-stage="mixue"]');
  await pastIntro(p);
  await p.waitForTimeout(700);
}

for (const [name, w, h] of [["desktop", 1280, 800], ["tablet", 820, 1180], ["phone", 390, 844]]) {
  const p = await newPage(w, h);
  await openFirstEvent(p);
  if (name === "desktop") {
    check(await p.locator(`[data-story="${ID}"]`).count() === 1, "Mixue Adventure is in the Story Hub");
  }
  check((await p.getAttribute('[data-testid="story-stage"]', "data-background")) === "mx_outside", `${name}: opens outside the store (环境 A)`);
  await fits(p, `${name} dialogue`);
  const king = p.locator('[data-prop-id="mixue_snow_king"]');
  check((await king.getAttribute("data-hanzi")) === "雪王", `${name}: <g data-prop-id="mixue_snow_king" data-hanzi="雪王">`);
  check((await king.locator('[data-hit][fill="transparent"][pointer-events="all"]').count()) === 1, `${name}: transparent hit rect with pointer-events all`);
  check((await p.locator('[data-testid="npc-character"]').getAttribute("pointer-events")) === "none", `${name}: NPC wrapper is pointer-events none`);
  // On portrait screens the dialogue frame follows the speaking NPC; the 🗺️ shop walk centres the props.
  if (name !== "desktop") {
    await p.locator('[data-testid="explore-toggle"]').click();
    await p.waitForTimeout(500);
  }
  const box = await king.locator("[data-hit]").boundingBox();
  check(box && box.x >= 0 && box.x + box.width <= w, `${name}: the 雪王 standee is on screen (${box && Math.round(box.x)}–${box && Math.round(box.x + box.width)} of ${w})`);
  // Hover (focus on touch sizes) shows the wrapped, clamped tooltip above the mascot.
  if (name === "phone") await king.locator("[data-hit]").focus();
  else await king.locator("[data-hit]").hover({ force: true });
  await p.waitForSelector('[data-testid="hotspot-tooltip"]', { timeout: 3000 });
  const tip = await p.locator('[data-testid="hotspot-tooltip"]').innerText();
  check(/雪王/.test(tip) && /Xuě Wáng/.test(tip) && /Vua Tuyết/.test(tip) && /Snow King/.test(tip), `${name}: tooltip reads 雪王 · Xuě Wáng · Vua Tuyết · Snow King (${tip.replace(/\s+/g, " ")})`);
  await audit(p, `${name} dictionary closed`);
  await p.screenshot({ path: `${OUT}/${name}-01-snow-king-tooltip.png` });
  // Click: the card opens in the dictionary column (beside / below the scene).
  await king.locator("[data-hit]").dispatchEvent("click");
  await p.waitForSelector('[data-testid="snow-king-card"]', { timeout: 4000 });
  const card = await p.locator('[data-testid="snow-king-card"]').innerText();
  check(/雪/.test(card) && /王/.test(card) && (name !== "desktop" || (/吉祥物/.test(card) && /皇冠/.test(card))) && /蜜雪冰城门口有一个很可爱的雪王/.test(card), `${name}: 雪王 card with breakdown, related words and the example`);
  await p.waitForTimeout(500);
  await audit(p, `${name} dictionary open`);
  await fits(p, `${name} dictionary open`);
  await p.screenshot({ path: `${OUT}/${name}-02-snow-king-card.png` });
  await p.locator('[data-testid="toggle-dictionary"]').click();
  if (name !== "desktop") await p.locator('[data-testid="mixue-zones-close"]').click();
  // Every other prop: tooltip clamped inside the stage.
  const n = await p.locator('[data-testid="hotspot"]').count();
  let clipped = 0;
  for (let i = 0; i < n; i++) {
    await p.locator('[data-testid="hotspot"]').nth(i).focus();
    await p.waitForTimeout(80);
    const a = await p.evaluate(() => window.__auditStageHitboxes());
    if (a.tooltip?.clipped) clipped++;
  }
  check(clipped === 0, `${name}: ${n} prop tooltips all inside the stage`);
  // 🍦 order counter (sandbox) and 🗺️ shop walk.
  await p.locator('[data-testid="simulator-toggle"]').click();
  await p.waitForSelector('[data-testid="mixue-simulator"]');
  await p.locator('[data-testid="sim-product"]').first().click();
  await p.locator('[data-testid="sim-add"]').click();
  await fits(p, `${name} order counter`);
  await p.screenshot({ path: `${OUT}/${name}-03-order.png` });
  await p.locator('[data-testid="simulator-close"]').click();
  await p.locator('[data-testid="explore-toggle"]').click();
  for (const z of ["mx_inside", "mx_counter", "mx_pickup"]) {
    await p.locator(`[data-testid="mixue-zone"][data-zone="${z}"]`).click();
    await p.waitForTimeout(400);
    await audit(p, `${name} ${z}`);
    await p.screenshot({ path: `${OUT}/${name}-04-${z}.png` });
  }
  await p.context().close();
}
check(errors.length === 0, `no page errors${errors.length ? ": " + errors.slice(0, 5).join(" | ") : ""}`);
check([...audio].some((a) => a.startsWith("200")), `Mixue recordings load (${[...audio].join(", ")})`);
await browser.close();
