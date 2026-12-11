// E2E for the 美宜佳 convenience-store story. Run against `next dev -p 3123`:
//   node scripts/e2e-meiyijia.mjs [outDir]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/meiyijia";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const errors = [];
let nextScore = 92;
async function newPage(w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, permissions: ["microphone"] });
  await ctx.route("**/api/assess", async (route) => {
    const meta = JSON.parse(route.request().postDataBuffer().toString("latin1").match(/\{"sentenceId"[\s\S]*?\}(?=\r\n)/)?.[0] ?? "{}");
    const toks = (meta.referenceTokens ?? []).map((t) => ({ text: t.text, start: t.start, end: t.end, status: "correct", score: nextScore, syllables: [] }));
    await route.fulfill({ json: { result: { overallScore: nextScore, pronunciationScore: nextScore, toneScore: nextScore, fluencyScore: nextScore, completenessScore: nextScore, words: toks, tips: [], provider: "mock" }, ledger: null } });
  });
  await ctx.addInitScript(() => {
    localStorage.setItem("gaia_zh_studio_story_active", "meiyijia-adventure");
  });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  return p;
}
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });
const phaseOf = (p) => p.getAttribute('[data-testid="event-player"]', "data-phase");
const waitPhase = (p, fn, timeout = 15000) => p.waitForFunction(fn, null, { timeout });
const pastIntro = (p) => waitPhase(p, () => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS");

async function fits(p, label) {
  const m = await p.evaluate(() => {
    const pl = document.querySelector('[data-testid="event-player"]');
    const r = pl.getBoundingClientRect();
    const bad = [...pl.querySelectorAll("button, p, span")].filter((el) => {
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).visibility === "hidden" || el.closest('[data-testid="story-stage"]') || el.closest('[data-testid="story-dictionary"] .overflow-y-auto')) return false;
      return b.right > innerWidth + 1 || b.left < -1 || b.bottom > innerHeight + 1;
    }).map((el) => el.textContent.slice(0, 30));
    return { sh: Math.max(r.height, pl.scrollHeight), sw: Math.max(r.width, pl.scrollWidth), ih: innerHeight, iw: innerWidth, bad };
  });
  check(m.sh <= m.ih && m.sw <= m.iw && m.bad.length === 0, `${label}: zero scroll, all UI on screen (${m.sw}×${m.sh} in ${m.iw}×${m.ih})${m.bad.length ? " off-screen: " + m.bad.slice(0, 4).join(" | ") : ""}`);
}
async function tapVisibleHotspot(p) {
  const i = await p.evaluate(() => {
    const dock = document.querySelector('[data-testid="store-explore"]')?.getBoundingClientRect().top ?? innerHeight;
    return [...document.querySelectorAll('[data-testid="hotspot"]')].findIndex((el) => {
      const b = el.getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      return cx > 50 && cx < innerWidth - 50 && cy > 60 && cy < dock - 10;
    });
  });
  check(i >= 0, "a product is visible above the dock");
  await p.locator('[data-testid="hotspot"]').nth(Math.max(0, i)).click();
}
async function speak(p, score = 92) {
  nextScore = score;
  await p.locator('[data-testid="story-speak"]').click();
  await p.waitForTimeout(1400);
  await p.locator('[data-testid="story-speak"]').click();
  await waitPhase(p, () => { const x = document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase"); return x && x !== "EVALUATE_SPEECH" && x !== "PLAYER_SPEAKS"; }, 30000);
  return phaseOf(p);
}
async function openHub(p, unlock = false) {
  await p.goto(`${BASE}/story`);
  await p.waitForSelector('[data-testid="arc-list"]', { timeout: 120000 });
  if (unlock) {
    await p.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const x = JSON.parse(localStorage.getItem(k) || "{}"); x.unlockAll = true; localStorage.setItem(k, JSON.stringify(x)); });
    await p.reload();
    await p.waitForSelector('[data-testid="arc-list"]');
  }
  if ((await p.getAttribute('[data-story="meiyijia-adventure"]', "aria-selected")) !== "true") await p.locator('[data-story="meiyijia-adventure"]').click();
  await p.waitForTimeout(400);
}
async function openEvent(p, level, id) {
  await p.locator(`[data-testid="level-${level}"]`).click();
  await p.locator(`[data-event="${id}"]`).click();
  await p.waitForSelector('[data-testid="event-player"]');
  await pastIntro(p);
  await p.waitForTimeout(500);
}

// ── Desktop ──
const page = await newPage(1280, 800);
await openHub(page);
const levels = await page.locator('[data-testid="hsk-strip"] [role="tab"]').allInnerTexts();
check(levels.length === 6, `hub shows HSK 1–6 only (${levels.length} pills)`);
check((await page.locator('[data-testid="story-badge"]').count()) === 6, "5 badges + trophy on the hub");
await shot(page, "01-hub");

// HSK1 a1e1: plain dialogue in the storefront.
await page.locator('[data-testid="event-button"]').first().click();
await page.waitForSelector('[data-testid="story-stage"]');
await pastIntro(page);
await page.waitForTimeout(600);
await fits(page, "desktop dialogue");
check(await page.locator('[data-testid="npc-character"]').count() > 0, "shop assistant drawn");
await shot(page, "02-dialogue");
// Any spot is a word.
await page.mouse.click(40, 140);
await page.waitForTimeout(400);
check(await page.locator('[data-testid="story-dictionary"]').count() > 0, "click on an empty spot opens a word");
await shot(page, "03-surface-word");
await page.locator('[data-testid="toggle-dictionary"]').click();
// HUD explore overlay keeps the dialogue.
const before = await phaseOf(page);
await page.locator('[data-testid="explore-toggle"]').click();
await page.waitForSelector('[data-testid="store-explore"][data-mode="overlay"]');
await page.locator('[data-zone="myj_drinks"][data-testid="zone-chip"]').click();
await page.waitForTimeout(300);
await tapVisibleHotspot(page);
await page.waitForSelector('[data-testid="product-card"]');
check(await page.locator('[data-testid="price-disclaimer"]').count() > 0, "product card marks the price illustrative");
await fits(page, "desktop store walk");
await shot(page, "04-store-walk-drinks");
for (const z of ["myj_snacks", "myj_instant", "myj_daily", "myj_promo", "myj_cashier", "myj_parcel"]) {
  await page.locator(`[data-zone="${z}"][data-testid="zone-chip"]`).click();
  await page.waitForTimeout(350);
  await shot(page, `05-zone-${z}`);
}
check(await page.locator('[data-testid="service-pill"]').count() > 0, "parcel zone shows service status pills");
await page.locator('[data-testid="back-to-dialogue"]').click();
check((await phaseOf(page)) === before, `dialogue state kept after the walk (${before})`);
// Clerk voice switch.
await page.locator('[data-testid="audio-toggle"]').click();
await page.locator('[data-testid="clerk-male"]').click();
await page.waitForTimeout(300);
await shot(page, "06-male-clerk");
await page.locator('[data-testid="audio-toggle"]').click();
check(((await page.locator('[data-testid="npc-subtitle"] span').first().innerText()) || "").includes("阿杰"), "male clerk 阿杰 speaks");
// Wrong then right.
await page.locator('[data-testid="story-option"]:not([data-correct])').first().click();
await page.waitForSelector('[data-testid="wrong-feedback"]');
await page.locator('[data-testid="story-option"][data-correct]').first().click();
const ph = await speak(page, 92);
check(ph === "EVENT_SUCCESS", `speak 92 → ${ph}`);
await page.waitForSelector('[data-testid="scorecard"]');
check((await page.locator('[data-testid="score-dim"]').count()) === 4, "4-dimension feedback shown");
await fits(page, "desktop feedback");
await shot(page, "07-feedback");

// HSK1 a1e2: discover phase.
await page.locator('[data-testid="next-event"]').click();
await waitPhase(page, () => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION");
await page.waitForSelector('[data-testid="store-explore"][data-mode="discover"]');
check(await page.locator('[data-testid="talk-to-clerk"]').isVisible(), "和店员对话 → always visible");
await page.locator('[data-zone="myj_drinks"][data-testid="zone-chip"]').click();
await page.waitForTimeout(300);
const water = page.locator('[data-testid="hotspot"][data-word="矿泉水"], [data-testid="hotspot"]:has-text("矿泉水")');
if (await water.count()) await water.first().click();
await page.waitForTimeout(300);
await shot(page, "08-discover");
await page.locator('[data-testid="talk-to-clerk"]').click();
await page.waitForSelector('[data-testid="choice-dock"]');
check(true, "discover → dialogue");

// ── Progression with unlockAll: one scene per level ──
const p2 = await newPage(1280, 800);
await openHub(p2, true);
for (const [lv, id] of [[2, "myj-hsk2-arc1-e1"], [3, "myj-hsk3-arc1-e2"], [4, "myj-hsk4-arc1-e2"], [5, "myj-hsk5-arc2-e2"], [6, "myj-hsk6-arc3-e1"], [6, "myj-hsk6-arc2-e1"]]) {
  if (!(await p2.locator(`[data-event="${id}"]`).count())) await p2.locator(`[data-testid="level-${lv}"]`).click();
  await openEvent(p2, lv, id);
  if ((await phaseOf(p2)) === "PROP_INTERACTION") await shot(p2, `10-${id}-explore`), await p2.locator('[data-testid="talk-to-clerk"]').click();
  await p2.waitForTimeout(400);
  await fits(p2, id);
  await shot(p2, `10-${id}`);
  await p2.locator('[data-testid="back-to-map"]').click();
  await p2.waitForSelector('[data-testid="arc-list"]');
}

// ── Tablet & phone ──
for (const [w, h, name] of [[768, 1024, "tablet"], [375, 812, "phone"]]) {
  const p3 = await newPage(w, h);
  await openHub(p3, true);
  await shot(p3, `20-hub-${name}`);
  await openEvent(p3, 1, "myj-hsk1-arc1-e1");
  await fits(p3, `${name} dialogue`);
  await shot(p3, `21-dialogue-${name}`);
  await p3.locator('[data-testid="explore-toggle"]').click();
  await p3.locator('[data-zone="myj_promo"][data-testid="zone-chip"]').click();
  await p3.waitForTimeout(300);
  await tapVisibleHotspot(p3);
  await p3.waitForTimeout(300);
  const canPan = await p3.locator('[data-testid="pan-right"]').count();
  check(canPan > 0, `${name}: ‹ › pan buttons for the shelves`);
  if (canPan) { await p3.locator('[data-testid="pan-right"]').click(); await p3.waitForTimeout(300); await shot(p3, `22b-walk-panned-${name}`); }
  await fits(p3, `${name} store walk`);
  await shot(p3, `22-walk-${name}`);
  await p3.locator('[data-testid="back-to-dialogue"]').click();
  await p3.locator('[data-testid="story-option"][data-correct]').first().click();
  await speak(p3, 92);
  await fits(p3, `${name} feedback`);
  await shot(p3, `23-feedback-${name}`);
}

console.log("errors:", errors.filter((e) => !/favicon|tts|audio|speech|Failed to load resource/i.test(e)).slice(0, 10));
await browser.close();
