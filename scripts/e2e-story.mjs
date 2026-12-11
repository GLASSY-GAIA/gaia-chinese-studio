// E2E for the Haidilao STORY pane. Run against `next dev -p 3123`:
//   node scripts/e2e-story.mjs [outDir]
// /api/assess is mocked so the scoring branches (pass, confused retry, auto-advance) are deterministic.
import { createRequire } from "node:module";
// Playwright is not a project dependency: use the machine's global install.
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/story";
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["microphone"] });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });

let nextScore = 90;
await ctx.route("**/api/assess", async (route) => {
  const meta = JSON.parse(route.request().postDataBuffer().toString("latin1").match(/\{"sentenceId"[\s\S]*?\}(?=\r\n)/)?.[0] ?? "{}");
  const toks = (meta.referenceTokens ?? []).map((t) => ({ text: t.text, start: t.start, end: t.end, status: nextScore >= 65 ? "correct" : "mispronounced", score: nextScore, syllables: [] }));
  await route.fulfill({ json: { result: { overallScore: nextScore, pronunciationScore: nextScore, toneScore: nextScore, fluencyScore: nextScore, completenessScore: nextScore, words: toks, tips: [], provider: "mock" }, ledger: null } });
});
const shot = (n) => page.screenshot({ path: `${OUT}/${n}.png` });
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };

await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]', { timeout: 120000 });
await page.waitForTimeout(800);
check(await page.locator('nav a[href="/story"]').count() > 0, "STORY tab in the sidebar");
check((await page.getAttribute('[data-testid="level-2"]', "data-locked")) === "true", "HSK 2 locked on a fresh profile");
await shot("01-level-map");

// Play HSK 1 · arc 1 · event 1.
await page.locator('[data-testid="event-button"]').first().click();
await page.waitForSelector('[data-testid="story-stage"]');
await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS", null, { timeout: 15000 });
const hot = page.locator('[data-testid="hotspot"]').first();
await hot.hover();
await page.waitForSelector('[data-testid="hotspot-tooltip"]');
check(true, "hotspot tooltip on hover: " + (await page.locator('[data-testid="hotspot-tooltip"]').first().innerText()).replace(/\n/g, " "));
await shot("02-hotspot-tooltip");
await hot.click();
await page.waitForTimeout(800);
await shot("03-hotspot-dictionary");
await page.keyboard.press("Escape");

async function speak(score) {
  nextScore = score;
  await page.locator('[data-testid="story-speak"]').click();
  await page.waitForTimeout(1600);
  await page.locator('[data-testid="story-speak"]').click();
  await page.waitForFunction(() => { const p = document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase"); return p && p !== "EVALUATE_SPEECH" && p !== "PLAYER_SPEAKS"; }, null, { timeout: 30000 });
  return page.getAttribute('[data-testid="event-player"]', "data-phase");
}

await page.locator('[data-testid="story-option"]').first().click();
await shot("04-reply-chosen");
let phase = await speak(40);
check(phase === "EVENT_RETRY", `score 40 → ${phase}`);
check((await page.getAttribute('[data-testid="story-stage"]', "data-expression")) === "confused", "NPC looks confused");
check(await page.locator('[data-testid="npc-confused-bubble"]').count() > 0, "confused ? bubble drawn");
await shot("05-confused-retry");
phase = await speak(92);
check(phase === "EVENT_SUCCESS", `score 92 → ${phase}`);
check((await page.getAttribute('[data-testid="story-stage"]', "data-expression")) === "happy_delighted", "NPC delighted");
await shot("06-success");

// ♥ save snippet from the NPC line.
await page.locator('[data-testid="save-npc"]').click();
await page.waitForTimeout(400);
check((await page.getAttribute('[data-testid="save-npc"]', "aria-pressed")) === "true", "♥ save NPC line");

// Event 2 has the queue kiosk.
await page.locator('[data-testid="next-event"]').click();
await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION", null, { timeout: 15000 });
await shot("07-kiosk-prop");
await page.locator('[data-testid="kiosk-print"]').click();
await page.waitForTimeout(400);
await page.locator('[data-testid="prop-confirm"]').click();
await page.locator('[data-testid="story-option"]').first().click();
for (let i = 1; i <= 3; i++) phase = await speak(30);
check(phase === "EVENT_AUTO_ADVANCED", `3 fails → ${phase}`);
check((await page.getAttribute('[data-testid="npc-subtitle"]', "data-says")) === "auto_advance", "NPC says the auto-advance line");
await shot("08-auto-advance");

// Ordering tablet (QA unlock → HSK 2).
await page.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const p = JSON.parse(localStorage.getItem(k) || "{}"); p.unlockAll = true; localStorage.setItem(k, JSON.stringify(p)); });
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]');
await page.locator('[data-testid="level-2"]').click();
await page.locator('[data-event="hsk2-arc2-e1"]').click();
await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION", null, { timeout: 15000 });
await page.locator('[data-testid="tablet-tab-meats"]').click();
await page.locator('[data-testid="tablet-dish"] > button').first().click();
await page.locator('[data-testid="tablet-dish"]').nth(2).getByText("半份").click();
await page.waitForTimeout(300);
await shot("09-ordering-tablet");
await page.locator('[data-testid="prop-confirm"]').click();
const injected = await page.locator('[data-testid="option-chinese"]').allInnerTexts();
check(injected.some((t) => t.replace(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, "").includes("半份")), "tablet picks injected: " + injected[0]?.replace(/\n/g, " "));
await shot("10-injected-reply");

// Sauce bar (HSK 3) and bill scanner (HSK 2).
async function openEvent(level, id) {
  await page.goto(`${BASE}/story`);
  await page.waitForSelector('[data-testid="arc-list"]');
  await page.locator(`[data-testid="level-${level}"]`).click();
  await page.locator(`[data-event="${id}"]`).click();
  await page.waitForFunction(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION", null, { timeout: 15000 });
}
await openEvent(3, "hsk3-arc3-e1");
for (const i of [0, 1, 4]) await page.locator('[data-testid="sauce-bowl"]').nth(i).click();
await page.waitForTimeout(300);
await shot("10b-sauce-bar");
await page.locator('[data-testid="prop-confirm"]').click();
const sauceReply = (await page.locator('[data-testid="option-chinese"]').allInnerTexts()).join(" ").replace(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, "");
check(/芝麻酱/.test(sauceReply), "sauce picks injected");
await openEvent(2, "hsk2-arc3-e2");
await page.locator('[data-testid="bill-scan"]').click();
await page.waitForTimeout(1800);
await shot("10c-bill-scanner");
check((await page.locator('[data-testid="bill-total"]').innerText()).includes("188"), "bill total ¥188");

// Replay: wording rotates.
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]');
await page.locator('[data-testid="level-1"]').click();
await page.locator('[data-event="hsk1-arc1-e1"]').click();
await page.waitForSelector('[data-testid="event-player"]');
check((await page.getAttribute('[data-testid="event-player"]', "data-variant")) === "1", "replay uses variant 2");

// Immersion level.
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]');
await page.locator('[data-testid="level-7"]').click();
await page.locator('[data-testid="event-button"]').first().click();
await page.waitForTimeout(7000);
await shot("11-hsk7-immersion");

// Saved pane has the snippet.
await page.goto(`${BASE}/save`);
await page.waitForTimeout(2500);
check((await page.locator("body").innerText()).includes("Story · Haidilao"), "SAVED lists the Story · Haidilao snippet");
await shot("12-saved");

console.log("errors:", errors.filter((e) => !/favicon|tts|audio|speech/i.test(e)).slice(0, 10));
await browser.close();
