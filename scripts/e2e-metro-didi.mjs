// E2E for the 城市出行记 · Metro & DiDi story. Run against `next dev -p 3123`:
//   node scripts/e2e-metro-didi.mjs [outDir]
// Hub entry, the vector stage with silhouette hover (no boxes), the dictionary, translations and
// pinyin defaults, a two-turn exchange with the speaking gate (pass, then 3 low scores → Needs
// Practice), the five mobility widgets, phone-call cards, and zero scroll on desktop and phone.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/metro-didi";
const ID = "metro-didi-mobility";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const errors = [];
let nextScore = 92;
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };

async function newPage(w, h, scale = 2) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, permissions: ["microphone"] });
  await ctx.route("**/api/assess", async (route) => {
    const meta = JSON.parse(route.request().postDataBuffer().toString("latin1").match(/\{"sentenceId"[\s\S]*?\}(?=\r\n)/)?.[0] ?? "{}");
    const toks = (meta.referenceTokens ?? []).map((t) => ({ text: t.text, start: t.start, end: t.end, status: "correct", score: nextScore, syllables: [] }));
    await route.fulfill({ json: { result: { overallScore: nextScore, pronunciationScore: nextScore, toneScore: nextScore, fluencyScore: nextScore, completenessScore: nextScore, words: toks, tips: [], provider: "mock" }, ledger: null } });
  });
  await ctx.addInitScript((id) => localStorage.setItem("gaia_zh_studio_story_active", id), ID);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|tts|speech|instant navigation/i.test(m.text())) errors.push(`console: ${m.text()}`); });
  return p;
}
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });
const phaseOf = (p) => p.getAttribute('[data-testid="event-player"]', "data-phase");
const waitPhase = (p, fn, timeout = 15000) => p.waitForFunction(fn, null, { timeout });
const pastIntro = (p) => waitPhase(p, () => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS");
async function skipIntro(p) {
  if ((await p.locator('[data-testid="skip-intro"]').count()) > 0) await p.locator('[data-testid="skip-intro"]').click().catch(() => undefined);
  await pastIntro(p);
  await p.waitForTimeout(400);
}
async function speak(p, score) {
  nextScore = score;
  await p.locator('[data-testid="story-speak"]').click();
  await p.waitForTimeout(1400);
  await p.locator('[data-testid="story-speak"]').click();
  await waitPhase(p, () => { const x = document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase"); return x && x !== "EVALUATE_SPEECH" && x !== "PLAYER_SPEAKS"; }, 30000);
  return phaseOf(p);
}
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
async function openHub(p, unlock = false) {
  await p.goto(`${BASE}/story`);
  await p.waitForSelector('[data-testid="story-pane"]', { timeout: 180000 });
  if (unlock) {
    await p.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const x = JSON.parse(localStorage.getItem(k) || "{}"); x.unlockAll = true; localStorage.setItem(k, JSON.stringify(x)); });
    await p.reload();
    await p.waitForSelector('[data-testid="story-pane"]');
  }
  const tab = p.locator(`[data-testid="story-tab"][data-story="${ID}"]`);
  if ((await tab.getAttribute("aria-expanded")) !== "true") await tab.click();
  await p.waitForSelector(`[data-testid="story-card"][data-story="${ID}"] [data-testid="arc-list"]`);
  await p.waitForTimeout(400);
}
async function openEvent(p, level, id) {
  await p.locator(`[data-testid="story-card"][data-story="${ID}"] [data-testid="level-${level}"]`).click();
  await p.locator(`[data-event="${id}"]`).first().click();
  await p.waitForSelector('[data-stage="metro"]');
  await skipIntro(p);
}
async function closePlayer(p) {
  await p.locator('[data-testid="back-to-map"]').click();
  await p.waitForSelector('[data-testid="event-player"]', { state: "detached" });
}

// ── Desktop ──
const page = await newPage(1280, 800);
await openHub(page);
check((await page.locator(`[data-testid="story-card"][data-story="${ID}"]`).count()) === 1, "Metro & DiDi is in the Story Hub");
await shot(page, "01-hub");

await page.locator(`[data-testid="story-card"][data-story="${ID}"] [data-testid="event-button"]`).first().click();
await page.waitForSelector('[data-stage="metro"]');
check((await page.getAttribute('[data-testid="story-stage"]', "data-background")) === "shanghai_metro_entrance", "HSK 3 opens at the People's Square metro entrance");
await skipIntro(page);
await fits(page, "desktop dialogue");
check((await page.locator('[data-testid="option-translation"]').count()) > 0, "译 translations are on by default");
check((await page.getAttribute('[data-testid="event-player"]', "data-turns")) === "2", "the scene has two exchanges");

// Silhouette hover: the drawing lifts, no rectangle, the Chinese · Pinyin · meaning tag appears.
const prop = page.locator('[data-testid="hotspot"][data-prop-id="entrance"]');
const pb = await prop.boundingBox();
await page.mouse.move(pb.x + pb.width / 2, pb.y + pb.height * 0.7);
await page.waitForTimeout(350);
check((await prop.getAttribute("data-hot")) === "1", "hovering the entrance lifts its silhouette");
const hov = await prop.evaluate((g) => ({ filter: getComputedStyle(g).filter, transform: getComputedStyle(g).transform, rects: [...g.querySelectorAll('rect[fill="transparent"]')].length }));
check(/drop-shadow/.test(hov.filter) && /saturate/.test(hov.filter), `contour drop-shadow + saturation (${hov.filter.slice(0, 60)}…)`);
check(/matrix\(1\.03/.test(hov.transform), `scale 1.035 (${hov.transform})`);
check(hov.rects === 0, "no transparent hit rectangle around the prop");
check((await page.locator('[data-testid="hotspot-tooltip"]').count()) === 1, "hover tag shows");
const tipText = await page.locator('[data-testid="hotspot-tooltip"]').innerText();
check(tipText.includes("入口") && /rùkǒu/i.test(tipText), `tag reads Chinese · pinyin · meaning (${tipText.replace(/\n/g, " · ")})`);
await shot(page, "02-silhouette-hover");
// Hit-testing follows the drawing: a corner of the box outside the arch is not the entrance.
const corner = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('[data-prop-id]')?.getAttribute("data-prop-id") ?? null, { x: pb.x + 3, y: pb.y + 3 });
check(corner !== "entrance", `the empty corner of the entrance box is not clickable (${corner})`);
await prop.click({ position: { x: pb.width / 2, y: pb.height * 0.7 } });
await page.waitForTimeout(500);
check((await page.locator('[data-testid="story-dictionary"]').count()) > 0, "clicking a prop opens the dictionary sidebar");
await shot(page, "03-dictionary");
await page.locator('[data-testid="toggle-dictionary"]').click();
await page.waitForTimeout(300);
await page.mouse.move(5, 5);
const npc = page.locator('[data-testid="hotspot-npc"]');
const nb = await npc.boundingBox();
await page.mouse.move(nb.x + nb.width / 2, nb.y + nb.height * 0.35);
await page.waitForTimeout(300);
check((await npc.getAttribute("data-hot")) === "1", "the NPC lifts on hover too");
await page.mouse.move(5, 5);

// Turn 1: wrong reply, then a right one spoken well.
await page.locator('[data-testid="story-option"]:not([data-correct])').first().click();
await page.waitForSelector('[data-testid="wrong-feedback"]');
await page.locator('[data-testid="story-option"][data-correct]').first().click();
check((await speak(page, 92)) === "EVENT_SUCCESS", "turn 1 passes at 92");
const nextLabel = await page.locator('[data-testid="next-event"]').innerText();
check(/2\/2/.test(nextLabel), `the scene continues with turn 2 (${nextLabel.replace(/\s+/g, " ")})`);
await shot(page, "04-turn1-passed");
await page.locator('[data-testid="next-event"]').click();
await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-turn") === "1");
await skipIntro(page);
check((await page.getAttribute('[data-testid="event-player"]', "data-phase")) === "PLAYER_CHOOSES_RESPONSE", "turn 2 asks for a new reply");
await shot(page, "05-turn2");
// Turn 2: three low scores → the NPC is confused, then moves on; Needs Practice.
await page.locator('[data-testid="story-option"][data-correct]').first().click();
check((await speak(page, 40)) === "EVENT_RETRY", "a 40 is below the 65 gate: retry");
check((await page.getAttribute('[data-testid="story-stage"]', "data-expression")) === "confused", "the NPC looks confused");
await shot(page, "06-confused-npc");
await speak(page, 40);
check((await speak(page, 40)) === "EVENT_AUTO_ADVANCED", "three fails auto-advance");
check((await page.locator('[data-testid="event-done"][data-needs-practice]').count()) === 1, "the line went to SPEAKING review as Needs Practice");
const last = await page.locator('[data-testid="next-event"]').innerText();
check(!/\d\/2/.test(last), `after the last turn the button moves on (${last.replace(/\s+/g, " ")})`);
const done = await page.evaluate(() => JSON.parse(localStorage.getItem("gaia_zh_studio_story_progress") || "{}"));
check(done.eventCompletionCount?.["md-hsk3-arc1-e1"] === 1 && done.needsPractice?.["md-hsk3-arc1-e1"], "the scene is recorded once, tagged Needs Practice");

// Next scene: the ticket machine widget.
await page.locator('[data-testid="next-event"]').click();
await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-event") === "md-hsk3-arc1-e2");
await skipIntro(page);
await page.waitForSelector('[data-testid="prop-metro-ticket-machine"]');
await shot(page, "07-ticket-machine");
await page.locator('[data-testid="ticket-station"]').nth(2).click();
await page.locator('[data-testid="ticket-pay"]').click();
await page.waitForSelector('[data-testid="ticket-printed"]');
await shot(page, "08-ticket-printed");
await page.locator('[data-testid="prop-confirm"]').click();
await page.waitForTimeout(300);
const optText = (await page.locator('[data-testid="story-option"]').allTextContents()).join("|").replace(/[^\u4e00-\u9fff|]/g, "");
check(optText.includes("陆家嘴"), `the picked station is in the spoken reply (${optText.slice(0, 80)})`);
await fits(page, "desktop ticket reply");
await page.close();

// ── The other widgets and scenes (all levels unlocked) ──
const q = await newPage(1280, 800);
await openHub(q, true);
const tour = [
  [4, "md-hsk4-arc1-e1", "prop-amap-route-planner", "route-option", "09-route-planner"],
  [3, "md-hsk3-arc3-e1", "prop-didi-ride-app", "ride-pin", "10-ride-app"],
  [5, "md-hsk5-arc2-e1", "prop-didi-fare-dispute", null, "11-fare-dispute"],
  [5, "md-hsk5-arc4-e2", "prop-lost-found-form", null, "12-lost-found-form"],
];
for (const [lv, id, widget, pickId, name] of tour) {
  await openEvent(q, lv, id);
  await q.waitForSelector(`[data-testid="${widget}"]`);
  if (pickId) await q.locator(`[data-testid="${pickId}"]`).first().click();
  if (widget === "prop-didi-ride-app") await q.locator('[data-testid="ride-book"]').click();
  if (widget === "prop-didi-fare-dispute") await q.locator('[data-testid="fare-line"][data-disputable] input').first().check();
  if (widget === "prop-lost-found-form") { await q.locator('[data-testid="lost-item"]').first().click(); await q.locator('[data-testid="lost-color"]').first().click(); }
  await q.waitForTimeout(250);
  await shot(q, name);
  check(await q.locator('[data-testid="prop-confirm"]').isEnabled(), `${widget}: can confirm after a pick`);
  await q.locator('[data-testid="prop-confirm"]').click();
  await q.waitForTimeout(300);
  const t = (await q.locator('[data-testid="story-option"][data-correct]').first().textContent()).replace(/[^\u4e00-\u9fff{}]/g, "");
  check(!t.includes("{items}") && !t.includes("这些"), `${widget}: the pick is in the reply (${t.slice(0, 30)})`);
  if (id === "md-hsk4-arc1-e1") check((await q.getAttribute('[data-testid="story-stage"]', "data-phone")) === "true", "phone-call scene shows the call card");
  await closePlayer(q);
}
for (const [lv, id, name] of [[5, "md-hsk5-arc1-e1", "13-night-concert"], [6, "md-hsk6-arc1-e1", "14-rainstorm"], [4, "md-hsk4-arc3-e3", "15-airport"], [6, "md-hsk6-arc3-e1", "16-conference"], [5, "md-hsk5-arc3-e1", "17-car-interior"], [6, "md-hsk6-arc4-e1", "18-transfer-hub"], [6, "md-hsk6-arc2-e2", "19-support-call"]]) {
  await openEvent(q, lv, id);
  await q.waitForTimeout(300);
  await shot(q, name);
  await closePlayer(q);
}
await q.close();

// ── Phone ──
const ph = await newPage(390, 844, 1);
await openHub(ph);
await ph.locator(`[data-testid="story-card"][data-story="${ID}"] [data-testid="event-button"]`).first().click();
await ph.waitForSelector('[data-stage="metro"]');
await skipIntro(ph);
await fits(ph, "phone dialogue");
await shot(ph, "20-phone");
await ph.close();

check(errors.length === 0, `no page errors${errors.length ? ": " + errors.slice(0, 5).join(" | ") : ""}`);
await browser.close();
