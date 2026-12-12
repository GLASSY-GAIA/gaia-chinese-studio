// E2E for the 广州菜市场 story. Run against `next dev -p 3123`:
//   node scripts/e2e-guangzhou-market.mjs [outDir]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/guangzhou-market";
const ID = "guangzhou-market-adventure";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const errors = [];
const audio = new Set();
let nextScore = 92;
async function newPage(w, h, scale = 1) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, permissions: ["microphone"] });
  await ctx.route("**/api/assess", async (route) => {
    const meta = JSON.parse(route.request().postDataBuffer().toString("latin1").match(/\{"sentenceId"[\s\S]*?\}(?=\r\n)/)?.[0] ?? "{}");
    const toks = (meta.referenceTokens ?? []).map((t) => ({ text: t.text, start: t.start, end: t.end, status: "correct", score: nextScore, syllables: [] }));
    await route.fulfill({ json: { result: { overallScore: nextScore, pronunciationScore: nextScore, toneScore: nextScore, fluencyScore: nextScore, completenessScore: nextScore, words: toks, tips: [], provider: "mock" }, ledger: null } });
  });
  await ctx.addInitScript((id) => localStorage.setItem("gaia_zh_studio_story_active", id), ID);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  p.on("response", (r) => { if (r.url().includes("/audio/market/")) audio.add(`${r.status()} ${r.url().split("/audio/market/")[1]}`); });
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
    const bad = [...pl.querySelectorAll("button, p, span, b")].filter((el) => {
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).visibility === "hidden" || el.closest('[data-testid="story-stage"]') || el.closest('[data-testid="story-dictionary"] .overflow-y-auto')) return false;
      return b.right > innerWidth + 1 || b.left < -1 || b.bottom > innerHeight + 1;
    }).map((el) => el.textContent.slice(0, 30));
    // Text that is cut by its own box (overflow hidden + scrollWidth > clientWidth).
    const clipped = [...pl.querySelectorAll("p, span, b, button")].filter((el) => {
      if (el.closest('[data-testid="story-stage"]') || !el.textContent.trim()) return false;
      const cs = getComputedStyle(el);
      return (cs.overflow === "hidden" || cs.textOverflow === "ellipsis") && el.scrollWidth > el.clientWidth + 1;
    }).map((el) => el.textContent.slice(0, 30));
    return { sh: Math.max(r.height, pl.scrollHeight), sw: Math.max(r.width, pl.scrollWidth), ih: innerHeight, iw: innerWidth, bad, clipped, doc: document.scrollingElement.scrollHeight > innerHeight + 1 && getComputedStyle(document.body).overflow !== "hidden" };
  });
  check(m.sh <= m.ih && m.sw <= m.iw && m.bad.length === 0 && !m.doc, `${label}: zero scroll, all UI on screen (${m.sw}×${m.sh} in ${m.iw}×${m.ih})${m.bad.length ? " off-screen: " + m.bad.slice(0, 4).join(" | ") : ""}`);
  check(m.clipped.length === 0, `${label}: no clipped text${m.clipped.length ? ": " + m.clipped.slice(0, 4).join(" | ") : ""}`);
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
  if ((await p.getAttribute(`[data-story="${ID}"]`, "aria-selected")) !== "true") await p.locator(`[data-story="${ID}"]`).click();
  await p.waitForTimeout(400);
}
async function openEvent(p, level, id) {
  if (!(await p.locator(`[data-event="${id}"]`).count())) await p.locator(`[data-testid="level-${level}"]`).click();
  await p.locator(`[data-event="${id}"]`).click();
  await p.waitForSelector('[data-testid="event-player"]');
  await pastIntro(p);
  await p.waitForTimeout(500);
}
async function backToHub(p) {
  await p.locator('[data-testid="back-to-map"]').click();
  await p.waitForSelector('[data-testid="arc-list"]');
}

// ── Desktop ──
const page = await newPage(1280, 800);
await openHub(page);
check((await page.locator('[data-testid="hsk-strip"] [role="tab"]').count()) === 9, "hub shows the HSK 1–9 pill bar");
check((await page.locator('[data-testid="story-badge"]').count()) === 7, "6 achievements + 🏆 广州街坊 on the hub");
check((await page.locator('[data-testid="cards"]').count()) === 1, "ingredient cards counter on the hub");
check((await page.locator('[data-testid="coins"]').count()) === 0, "a single coin counter (no duplicate)");
await shot(page, "01-hub");

// HSK1 a1e1: dialogue at the fruit stall.
await page.locator('[data-testid="event-button"]').first().click();
await page.waitForSelector('[data-testid="story-stage"]');
await pastIntro(page);
await page.waitForTimeout(800);
await fits(page, "desktop dialogue");
check((await page.getAttribute('[data-testid="npc-character"]', "data-npc")) === "gzm_fruit", "fruit vendor 阿芳 drawn");
check((await page.locator('[data-testid="hotspot"]').count()) >= 8, "the stall is fully stocked (every good clickable)");
check((await page.locator('[data-testid="npc-speed"]').count()) === 1 && (await page.locator('[data-testid="npc-repeat"]').count()) === 1, "speed dropdown and replay buttons");
await shot(page, "02-dialogue-fruit");
await page.mouse.click(1240, 60);
await page.waitForTimeout(400);
check(await page.locator('[data-testid="story-dictionary"]').count() > 0, "clicking the canopy opens a word beside the scene");
await shot(page, "03-surface-word");
await page.locator('[data-testid="toggle-dictionary"]').click();
// 逛菜市场 overlay: all 10 zones.
const before = await phaseOf(page);
check(((await page.locator('[data-testid="explore-toggle"]').innerText()) || "").includes("逛菜市场"), "HUD pill reads 🗺️ 逛菜市场");
await page.locator('[data-testid="explore-toggle"]').click();
await page.waitForSelector('[data-testid="store-explore"][data-mode="overlay"]');
check((await page.locator('[data-testid="zone-chip"]').count()) === 10, "10 market zones");
for (const z of ["gzm_entrance", "gzm_veg", "gzm_fruit", "gzm_meat", "gzm_seafood", "gzm_tofu", "gzm_dry", "gzm_deli", "gzm_scale", "gzm_pay"]) {
  await page.locator(`[data-zone="${z}"][data-testid="zone-chip"]`).click();
  await page.waitForTimeout(400);
  if (z !== "gzm_scale") {
    await tapVisibleHotspot(page);
    await page.waitForSelector('[data-testid="product-card"]');
  }
  await fits(page, `desktop walk ${z}`);
  await shot(page, `04-walk-${z}`);
}
// product card details (veg)
await page.locator('[data-zone="gzm_veg"][data-testid="zone-chip"]').click();
await page.locator('[data-testid="hotspot"][data-word="菜心"]').click();
await page.waitForSelector('[data-testid="product-card"][data-word="菜心"]');
check(await page.locator('[data-testid="product-example"]').innerText().then((t) => t.includes("菜心多少钱一斤")), "card example: 菜心多少钱一斤？");
check(await page.locator('[data-testid="product-uses"]').count() === 1, "card shows Cantonese cooking uses");
check(await page.locator('[data-testid="price-disclaimer"]').count() === 1, "card marks the price illustrative");
await page.locator('[data-season="spring"][data-testid="season-chip"]').click();
check((await page.getAttribute('[data-testid="product-season"]', "data-in-season")) === "true", "菜心 is 当季 in spring");
await page.locator('[data-season="autumn"][data-testid="season-chip"]').click();
check((await page.getAttribute('[data-testid="product-season"]', "data-in-season")) === null, "…and not in autumn");
await shot(page, "05-product-card");
// the scale zone with 菜心 on it
await page.locator('[data-zone="gzm_scale"][data-testid="zone-chip"]').click();
await page.waitForSelector('[data-testid="jin-scale"]');
await page.locator('[data-testid="scale-quick"][data-liang="15"]').click();
check((await page.getAttribute('[data-testid="jin-scale"]', "data-liang")) === "15", "一斤半 sets 15 两");
const lcd = await page.locator('[data-testid="scale-lcd"]').innerText();
check(lcd.includes("750 g") && lcd.includes("1.5"), `LCD shows 1.5 斤 = 750 g (${lcd.replace(/\s+/g, " ")})`);
check(lcd.includes("¥9"), "total 1.5 斤 × ¥6 = ¥9");
await page.locator('[data-testid="scale-quick"][data-liang="5"]').click();
check((await page.locator('[data-testid="scale-lcd"]').innerText()).includes("250 g"), "半斤 = 250 g");
await shot(page, "06-scale-zone");
await page.locator('[data-testid="back-to-dialogue"]').click();
check((await phaseOf(page)) === before, `dialogue state kept after the walk (${before})`);
// wrong then right, then speak
await page.locator('[data-testid="story-option"]:not([data-correct])').first().click();
await page.waitForSelector('[data-testid="wrong-feedback"]');
await page.locator('[data-testid="story-option"][data-correct]').first().click();
const ph = await speak(page, 92);
check(ph === "EVENT_SUCCESS", `speak 92 → ${ph}`);
await page.waitForSelector('[data-testid="scorecard"]');
check((await page.locator('[data-testid="score-dim"]').count()) === 4, "4-dimension feedback (听力 表达 词汇 语用礼貌)");
await fits(page, "desktop feedback");
await shot(page, "07-feedback");

// HSK1 a1e2: discover from the entrance.
await page.locator('[data-testid="next-event"]').click();
await waitPhase(page, () => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION");
await page.waitForSelector('[data-testid="store-explore"][data-mode="discover"]');
check(await page.locator('[data-testid="talk-to-clerk"]').isVisible(), "和摊主对话 → always visible");
await page.locator('[data-zone="gzm_fruit"][data-testid="zone-chip"]').click();
await page.locator('[data-testid="hotspot"][data-word="香蕉"]').click();
await page.waitForTimeout(300);
check((await page.getAttribute('[data-testid="mission"]', "data-found")) === "1", "mission: found 香蕉");
await shot(page, "08-discover");
await page.locator('[data-testid="talk-to-clerk"]').click();
await page.waitForSelector('[data-testid="choice-dock"]');
check(true, "discover → dialogue");

// ── Progression (unlockAll): scale prop, memory, Cantonese ──
const p2 = await newPage(1280, 800);
await openHub(p2, true);
// Scale prop: HSK1 a2e3 (一斤白菜).
await openEvent(p2, 1, "gzm-hsk1-arc2-e3");
check((await phaseOf(p2)) === "PROP_INTERACTION" && (await p2.locator('[data-testid="scale-prop"]').count()) === 1, "weight scene opens the scale in the dock (not over the scene)");
await fits(p2, "scale prop");
await shot(p2, "10-scale-prop");
await p2.locator('[data-testid="scale-quick"][data-liang="10"]').click();
await p2.locator('[data-testid="scale-confirm"]').click();
await p2.waitForSelector('[data-testid="choice-dock"]');
await p2.locator('[data-testid="story-option"][data-correct]').first().click();
await speak(p2, 92);
await p2.waitForSelector('[data-testid="weight-check"]');
check((await p2.getAttribute('[data-testid="weight-check"]', "data-accuracy")) === "exact", "斤/两 weight accuracy: exact");
await shot(p2, "11-scale-feedback");
await backToHub(p2);
// {qty} filled from the scale: HSK2 a1e2 (半斤菜心).
await openEvent(p2, 2, "gzm-hsk2-arc1-e2");
await p2.locator('[data-testid="scale-quick"][data-liang="5"]').click();
await p2.locator('[data-testid="scale-confirm"]').click();
await p2.waitForSelector('[data-testid="choice-dock"]');
const opts = await p2.locator('[data-testid="option-chinese"]').allInnerTexts();
check(opts.some((t) => t.replace(/\s|[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, "").includes("半斤")), "a reply says 半斤 from the scale");
await shot(p2, "12-qty-filled");
await backToHub(p2);
// Memory: HSK3 a1e1, say you don't like 苦瓜 …
await openEvent(p2, 3, "gzm-hsk3-arc1-e1");
await p2.locator('[data-testid="story-option"][data-option$="-o3"]').first().click();
await speak(p2, 92);
await backToHub(p2);
// … and the HSK7 vegetable vendor remembers.
await openEvent(p2, 7, "gzm-hsk7-arc1-e5");
const npcLine = await p2.locator('[data-testid="npc-chinese"]').innerText();
check(npcLine.includes("记得") || npcLine.includes("不爱吃"), `vendor remembers 苦瓜 (${npcLine.replace(/\s+/g, "").slice(0, 40)})`);
// Cantonese note (optional) at HSK 7.
await p2.locator('[data-testid="npc-cantonese"]').click();
const yue = await p2.locator('[data-testid="cantonese-note"]').innerText();
check(yue.includes("jit6 hei3"), `Cantonese note with Jyutping (${yue.replace(/\s+/g, " ").slice(0, 50)})`);
await fits(p2, "HSK7 Cantonese note");
await shot(p2, "13-memory-cantonese");
await backToHub(p2);
// One scene per vendor and per zone (art check).
for (const [lv, id] of [[2, "gzm-hsk2-arc1-e3"], [3, "gzm-hsk3-arc1-e2"], [3, "gzm-hsk3-arc2-e2"], [7, "gzm-hsk7-arc2-e1"], [9, "gzm-hsk9-arc1-e2"], [9, "gzm-hsk9-arc1-e1"], [8, "gzm-hsk8-arc2-e4"], [9, "gzm-hsk9-arc3-e8"]]) {
  await openEvent(p2, lv, id);
  if ((await phaseOf(p2)) === "PROP_INTERACTION" && (await p2.locator('[data-testid="talk-to-clerk"]').count())) await p2.locator('[data-testid="talk-to-clerk"]').click();
  await p2.waitForTimeout(500);
  await fits(p2, id);
  await shot(p2, `14-${id}`);
  await backToHub(p2);
}

// ── Tablet & phone ──
for (const [w, h, name] of [[768, 1024, "tablet"], [375, 812, "phone"], [1024, 640, "short-laptop"]]) {
  const p3 = await newPage(w, h);
  await openHub(p3, true);
  await shot(p3, `20-hub-${name}`);
  await openEvent(p3, 1, "gzm-hsk1-arc1-e1");
  await fits(p3, `${name} dialogue`);
  await shot(p3, `21-dialogue-${name}`);
  await p3.locator('[data-testid="explore-toggle"]').click();
  await p3.locator('[data-zone="gzm_seafood"][data-testid="zone-chip"]').click();
  await p3.waitForTimeout(300);
  await tapVisibleHotspot(p3);
  await p3.waitForTimeout(300);
  await fits(p3, `${name} market walk`);
  await shot(p3, `22-walk-${name}`);
  await p3.locator('[data-zone="gzm_scale"][data-testid="zone-chip"]').click();
  await p3.waitForTimeout(300);
  await fits(p3, `${name} scale zone`);
  await shot(p3, `23-scale-${name}`);
  await p3.locator('[data-testid="back-to-dialogue"]').click();
  await p3.locator('[data-testid="story-option"][data-correct]').first().click();
  await speak(p3, 92);
  await fits(p3, `${name} feedback`);
  await shot(p3, `24-feedback-${name}`);
  await backToHub(p3);
  await openEvent(p3, 1, "gzm-hsk1-arc2-e3");
  await fits(p3, `${name} scale prop`);
  await shot(p3, `25-scale-prop-${name}`);
}

// A retina shot of one scene for the PR.
const hi = await newPage(1280, 800, 2);
await openHub(hi, true);
await openEvent(hi, 4, "gzm-hsk4-arc1-e4");
await hi.waitForTimeout(800);
await shot(hi, "30-meat-stall-2x");
await backToHub(hi);
await openEvent(hi, 6, "gzm-hsk6-arc2-e2");
await hi.waitForTimeout(800);
await shot(hi, "31-seafood-2x");

console.log("market audio requests:", [...audio].sort().join(", ") || "(none)");
check([...audio].some((a) => a.startsWith("200 market-ambience")), "recorded market ambience loads");
check([...audio].some((a) => a.startsWith("200 acoustic-bgm")), "recorded acoustic BGM loads");
const real = errors.filter((e) => !/favicon|Failed to load resource.*(404|401|502|503)|jsdelivr|speechSynthesis|AudioContext|NotAllowedError|net::ERR/i.test(e));
check(real.length === 0, `no page errors${real.length ? ": " + real.slice(0, 5).join(" || ") : ""}`);
await browser.close();
