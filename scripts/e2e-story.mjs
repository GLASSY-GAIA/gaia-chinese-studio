// E2E for the Haidilao STORY pane (v2: full-screen player). Run against `next dev -p 3123`:
//   node scripts/e2e-story.mjs [outDir]
// /api/assess is mocked so the scoring branches (pass, confused retry, auto-advance) are deterministic.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
// Playwright is not a project dependency: use the machine's global install.
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const { chromium } = pw;
const BASE = process.env.BASE ?? "http://localhost:3123";
const OUT = process.argv[2] ?? "./.shots/story";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, permissions: ["microphone"] });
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
const shot = (n, p = page) => p.screenshot({ path: `${OUT}/${n}.png` });
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };
const phaseOf = (p = page) => p.getAttribute('[data-testid="event-player"]', "data-phase");
const waitPhase = (fn, p = page, timeout = 15000) => p.waitForFunction(fn, null, { timeout });

async function noScroll(p, label) {
  const m = await p.evaluate(() => {
    // While the 🗺️ explorer is open it takes the reply dock's place.
    const dock = (document.querySelector('[data-testid="feedback-bar"]') ?? document.querySelector('[data-testid="zone-explorer"]'))?.getBoundingClientRect();
    const opts = [...document.querySelectorAll('[data-testid="story-option"]')].map((o) => o.getBoundingClientRect());
    // The player is a fixed overlay over the app and locks body scroll; measure the overlay itself.
    const ov = document.querySelector('[data-testid="event-player"]').getBoundingClientRect();
    const locked = getComputedStyle(document.body).overflow === "hidden";
    const pl = document.querySelector('[data-testid="event-player"]');
    return { sh: locked ? Math.max(ov.height, pl.scrollHeight) : document.documentElement.scrollHeight, sw: locked ? Math.max(ov.width, pl.scrollWidth) : document.documentElement.scrollWidth, ih: innerHeight, iw: innerWidth, dockBottom: dock?.bottom ?? 0, optBottom: Math.max(0, ...opts.map((r) => r.bottom)) };
  });
  check(m.sh <= m.ih && m.sw <= m.iw, `${label}: no page scroll (${m.sw}×${m.sh} in ${m.iw}×${m.ih})`);
  check(m.dockBottom > 0 && m.dockBottom <= m.ih + 0.5, `${label}: feedback bar on screen (bottom ${Math.round(m.dockBottom)})`);
  check(m.optBottom <= m.ih + 0.5, `${label}: every reply visible (bottom ${Math.round(m.optBottom)})`);
}

async function tooltipsFit(p, label) {
  const hs = p.locator('[data-testid="hotspot"]');
  const n = await hs.count();
  let bad = [];
  for (let i = 0; i < n; i++) {
    // Focus shows the same label as hover, even for props under the dialogue overlay.
    await hs.nth(i).focus();
    await p.waitForSelector('[data-testid="hotspot-tooltip"]', { timeout: 3000 });
    await p.waitForTimeout(60);
    const r = await p.evaluate(() => {
      const t = document.querySelector('[data-testid="hotspot-tooltip"]');
      const s = document.querySelector('[data-testid="story-stage"]');
      const a = t.getBoundingClientRect(), r = s.getBoundingClientRect();
      // The scene is cropped to the screen: the label must sit inside the visible part.
      const b = { left: Math.max(r.left, 0), top: Math.max(r.top, 0), right: Math.min(r.right, innerWidth), bottom: Math.min(r.bottom, innerHeight) };
      const clipped = [...t.querySelectorAll("*")].some((el) => el.scrollWidth > el.clientWidth + 1);
      return { ok: a.left >= b.left - 0.5 && a.right <= b.right + 0.5 && a.top >= b.top - 0.5 && a.bottom <= b.bottom + 0.5 && !clipped, text: t.innerText.replace(/\n/g, " ") };
    });
    if (!r.ok) bad.push(r.text);
  }
  check(n > 0 && bad.length === 0, `${label}: ${n} hotspot tooltips inside the visible scene${bad.length ? " — clipped: " + bad.join(" | ") : ""}`);
}

async function speak(score) {
  nextScore = score;
  await page.locator('[data-testid="story-speak"]').click();
  await page.waitForTimeout(1500);
  await page.locator('[data-testid="story-speak"]').click();
  await waitPhase(() => { const p = document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase"); return p && p !== "EVALUATE_SPEECH" && p !== "PLAYER_SPEAKS"; }, page, 30000);
  return phaseOf();
}
/** The 🗺️ explorer opens before the dialogue the first time a scene's area comes up. */
async function closeExplorer(p = page) {
  const done = p.locator('[data-testid="explore-done"]');
  if (await done.isVisible().catch(() => false)) await done.click();
}
const pastIntro = (p = page) => waitPhase(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS", p);

// ── Hub ──
await page.goto(`${BASE}/story`);
await page.waitForSelector('[data-testid="arc-list"]', { timeout: 120000 });
await page.waitForTimeout(800);
check(await page.locator('nav a[href="/story"]').count() > 0, "STORY tab in the sidebar");
check(await page.locator('[data-testid="story-switcher"] [data-testid="story-tab"]').count() >= 1, "story switcher pills");
check((await page.getAttribute('[data-testid="level-2"]', "data-locked")) === "true", "HSK 2 locked on a fresh profile");
await shot("01-hub-desktop");

check(await page.locator('[data-testid="story-rewards"] [data-testid="achievement"]').count() === 7, "hub shows the 7 achievements");

// ── Player: HSK 1 · arc 1 · event 1 ──
await page.locator('[data-testid="event-button"]').first().click();
await page.waitForSelector('[data-testid="story-stage"]');
// 🗺️ The area explorer opens first and holds the dialogue.
await page.waitForSelector('[data-testid="zone-explorer"]');
check((await phaseOf()) === "INTRO_NPC_SPEAKS" && (await page.locator('[data-testid="zone-tab"]').count()) === 9, "explorer opens first with 9 areas, dialogue on hold");
await noScroll(page, "desktop explorer");
await shot("02a-explorer");
await page.locator('[data-testid="zone-tab"][data-zone="soup"]').click();
const spice = await page.locator('[data-testid="zone-item-tag"]').allInnerTexts();
check(spice.filter((t) => t.includes("🌶")).length >= 3 && spice.length === 14, `14 soup bases with spice levels (${spice.join(" ")})`);
await shot("02b-explorer-soups");
await page.locator('[data-testid="zone-tab"][data-zone="waiting"]').click();
const badges = await page.locator('[data-testid="zone-items"] [data-testid="service-badge"]').evaluateAll((els) => els.map((e) => e.getAttribute("data-status")));
check(["available", "not_available", "unverified"].every((st) => badges.includes(st)), "service badges: " + badges.join(", "));
await shot("02c-explorer-services");
await page.locator('[data-testid="zone-tab"][data-zone="menu"]').click();
check((await page.locator('[data-testid="zone-group"]').count()) >= 5, "menu area has dish categories");
await page.locator('[data-testid="explore-done"]').click();
await pastIntro();
await page.waitForTimeout(500);
await noScroll(page, "desktop 1280×800");
await shot("02-player-desktop");
await tooltipsFit(page, "hsk1-arc1-e1");
await page.locator('[data-testid="hotspot"]').first().focus();
await page.waitForTimeout(200);
await shot("03-hotspot-tooltip");
await page.locator('[data-testid="hotspot"]').first().click();
await page.waitForSelector('[data-testid="story-dictionary"]');
await page.waitForTimeout(600);
const side = await page.evaluate(() => ({ scene: document.querySelector('[data-testid="scene-area"]').getBoundingClientRect().right, dict: document.querySelector('[data-testid="story-dictionary"]').getBoundingClientRect().left }));
check(side.scene <= side.dict + 0.5, `dictionary sits beside the scene, not over it (${Math.round(side.scene)} ≤ ${Math.round(side.dict)})`);
await shot("04-dictionary");
await page.locator('[data-testid="toggle-dictionary"]').click();

// Any spot is a word: the wall and the floor too.
const vw = page.viewportSize();
await page.mouse.click(Math.round(vw.width * 0.06), 120);
await page.waitForSelector('[data-testid="hotspot-tooltip"]');
const wallWord = (await page.locator('[data-testid="hotspot-tooltip"]').innerText()).replace(/\n/g, " ");
// The corner lantern sways over this spot, so it can be the word under the click too.
check(/墙|门头|窗户|天花板|瓷砖|架子|灯笼/.test(wallWord), "click on the wall → " + wallWord);
await page.waitForSelector('[data-testid="story-dictionary"]');
await shot("04b-surface-word");
await page.locator('[data-testid="toggle-dictionary"]').click();

// Audio popover.
await page.locator('[data-testid="audio-toggle"]').click();
await page.waitForSelector('[data-testid="audio-popover"]');
await shot("05-audio-popover");
await page.locator('[data-testid="audio-toggle"]').click();

// Every turn has a wrong reply: pick it first.
const optCount = await page.locator('[data-testid="story-option"]').count();
check(optCount >= 2 && (await page.locator('[data-testid="story-option"]:not([data-correct])').count()) >= 1, `${optCount} replies, ≥1 wrong`);
await page.locator('[data-testid="story-option"]:not([data-correct])').first().click();
await page.waitForSelector('[data-testid="wrong-feedback"]');
check((await page.getAttribute('[data-testid="story-stage"]', "data-expression")) === "confused", "wrong reply → NPC thoughtful");
check(await page.locator('[data-testid="npc-confused-bubble"]').count() > 0, "thoughtful ? bubble drawn");
await shot("06-wrong-choice");
await page.locator('[data-testid="story-option"][data-correct]').first().click();
await page.waitForSelector('[data-testid="story-speak"]');
await shot("07-reply-chosen");
let phase = await speak(40);
check(phase === "EVENT_RETRY", `score 40 → ${phase}`);
phase = await speak(92);
check(phase === "EVENT_SUCCESS", `score 92 → ${phase}`);
check((await page.locator('[data-testid="feedback-dim"]').count()) === 4, "4-part feedback: 听力 表达 词汇 语用礼貌");
check((await page.getAttribute('[data-testid="story-stage"]', "data-expression")) === "happy_delighted", "NPC pleased");
await shot("08-success");

// ♥ save the NPC line (with the scene screenshot).
await page.locator('[data-testid="save-npc"]').click();
await page.waitForTimeout(800);
check((await page.getAttribute('[data-testid="save-npc"]', "aria-pressed")) === "true", "♥ save NPC line");

// Event 2 (reception, a new area → explorer again): 3 fails → auto-advance.
await page.locator('[data-testid="next-event"]').click();
await page.waitForSelector('[data-testid="zone-explorer"][data-zone="reception"]');
await closeExplorer();
await pastIntro();
await page.locator('[data-testid="story-option"][data-correct]').first().click();
for (let i = 1; i <= 3; i++) phase = await speak(30);
check(phase === "EVENT_AUTO_ADVANCED", `3 fails → ${phase}`);
check((await page.getAttribute('[data-testid="npc-subtitle"]', "data-says")) === "auto_advance", "NPC says the auto-advance line");
await shot("10-auto-advance");

// Event 3: queue kiosk (reception already explored → straight in), finishing the chapter.
await page.locator('[data-testid="next-event"]').click();
await waitPhase(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION");
check((await page.locator('[data-testid="zone-explorer"]').count()) === 0, "explored area does not reopen the explorer");
await shot("09-kiosk-prop");
await page.locator('[data-testid="kiosk-print"]').click();
await page.waitForTimeout(400);
await page.locator('[data-testid="prop-confirm"]').click();
await page.locator('[data-testid="story-option"][data-correct]').first().click();
phase = await speak(95);
check(phase === "EVENT_SUCCESS", `kiosk scene → ${phase}`);
await page.waitForSelector('[data-testid="earned"]', { timeout: 5000 }).catch(() => {});
check((await page.locator('[data-testid="earned"]').innerText().catch(() => "")).includes("第一次吃火锅"), "chapter done → coins, card and 🍲 第一次吃火锅");
await shot("10b-chapter-reward");

// ── QA unlock → props with injection ──
await page.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const p = JSON.parse(localStorage.getItem(k) || "{}"); p.unlockAll = true; localStorage.setItem(k, JSON.stringify(p)); });
async function openEvent(level, id, waitProp = true, p = page) {
  await p.goto(`${BASE}/story`);
  await p.waitForSelector('[data-testid="arc-list"]');
  await p.locator(`[data-testid="level-${level}"]`).click();
  await p.locator(`[data-event="${id}"]`).click();
  await p.waitForSelector('[data-testid="event-player"]');
  await p.waitForTimeout(200);
  await closeExplorer(p);
  if (waitProp) await waitPhase(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") === "PROP_INTERACTION", p);
}
await openEvent(2, "hsk2-arc1-e2");
await page.locator('[data-testid="tablet-tab-meats"]').click();
await page.locator('[data-testid="tablet-dish"] > button').first().click();
await page.locator('[data-testid="tablet-dish"][data-dish="lamb_roll"]').getByText("半份").click();
await page.waitForTimeout(300);
await shot("11-ordering-tablet");
await page.locator('[data-testid="prop-confirm"]').click();
await page.waitForTimeout(300);
await tooltipsFit(page, "hsk2-arc1-e2 (tablet scene)");
const injected = await page.locator('[data-testid="story-option"][data-correct] [data-testid="option-chinese"]').allInnerTexts();
check(injected.some((t) => t.replace(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, "").includes("半份")), "tablet picks injected: " + injected[0]?.replace(/\n/g, " "));
await shot("12-injected-reply");

// Scenario memory: the learner said no cilantro earlier → the sauce bar remembers.
await page.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const p = JSON.parse(localStorage.getItem(k) || "{}"); p.memory = { ...(p.memory || {}), dislikedIngredients: ["香菜"] }; localStorage.setItem(k, JSON.stringify(p)); });
await openEvent(2, "hsk2-arc2-e3");
check((await page.locator('[data-testid="sauce-bowl"]').count()) === 11, "sauce mixer has 11 condiments");
await page.locator('[data-testid="sauce-bowl"][data-sauce="cilantro"]').click();
check(await page.locator('[data-testid="sauce-warning"]').isVisible(), "香菜 warning: " + (await page.locator('[data-testid="sauce-warning"]').innerText().catch(() => "")));
await page.locator('[data-testid="sauce-bowl"][data-sauce="cilantro"]').click();
await noScroll(page, "sauce mixer");
for (const i of [0, 1, 4]) await page.locator('[data-testid="sauce-bowl"]').nth(i).click();
await page.waitForTimeout(300);
await shot("13-sauce-bar");
await page.locator('[data-testid="prop-confirm"]').click();
const sauceReply = (await page.locator('[data-testid="option-chinese"]').allInnerTexts()).join(" ").replace(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, "");
check(/芝麻酱/.test(sauceReply), "sauce picks injected");
// The bill lists what the story remembers (pot, dishes, party); clear that so the authored fallback bill shows.
await page.evaluate(() => { const k = "gaia_zh_studio_story_progress"; const p = JSON.parse(localStorage.getItem(k) || "{}"); p.memory = { ...(p.memory || {}), orderedDishes: [], selectedSoupBase: null, partySize: null }; localStorage.setItem(k, JSON.stringify(p)); });
await openEvent(4, "hsk4-arc1-e5");
await page.locator('[data-testid="bill-scan"]').click();
await page.waitForTimeout(1800);
await shot("14-bill-scanner");
check((await page.locator('[data-testid="bill-total"]').innerText()).includes("145"), "bill total ¥145");

// HSK 7–9: the Sichuan-style listening button.
await openEvent(7, "hsk7-arc1-e4", false);
await pastIntro();
check(await page.locator('[data-testid="npc-sichuan"]').count() === 1, "🎧 Sichuan-style listening at HSK 7");

// Replay: wording rotates.
await openEvent(1, "hsk1-arc1-e1", false);
check((await page.getAttribute('[data-testid="event-player"]', "data-variant")) === "1", "replay uses variant 2");

// Other scenes, for the art review.
for (const [lv, id, n] of [[1, "hsk1-arc1-e2", "15-scene-reception"], [5, "hsk5-arc2-e2", "16-scene-waiting"], [1, "hsk1-arc2-e2", "17-scene-booth"], [2, "hsk2-arc2-e2", "18-scene-sauce"], [3, "hsk3-arc2-e1", "19-scene-noodles"], [6, "hsk6-arc2-e2", "19b-scene-checkout"]]) {
  await page.goto(`${BASE}/story`);
  await page.waitForSelector('[data-testid="arc-list"]');
  await page.locator(`[data-testid="level-${lv}"]`).click();
  await (id && (await page.locator(`[data-event="${id}"]`).count()) ? page.locator(`[data-event="${id}"]`) : page.locator('[data-testid="event-button"]').first()).click();
  await page.waitForSelector('[data-testid="event-player"]');
  await page.waitForTimeout(300);
  await closeExplorer();
  await page.waitForTimeout(2500);
  await shot(n);
}

// ── Tablet & phone: zero scroll ──
for (const [w, h, name] of [[768, 1024, "tablet"], [375, 812, "phone"]]) {
  const c2 = await browser.newContext({ viewport: { width: w, height: h }, permissions: ["microphone"] });
  const p2 = await c2.newPage();
  await p2.goto(`${BASE}/story`);
  await p2.waitForSelector('[data-testid="arc-list"]', { timeout: 60000 });
  await p2.waitForTimeout(600);
  await shot(`20-hub-${name}`, p2);
  await p2.locator('[data-testid="event-button"]').first().click();
  await p2.waitForSelector('[data-testid="story-stage"]');
  await p2.waitForSelector('[data-testid="zone-explorer"]');
  await noScroll(p2, `${name} explorer`);
  await shot(`20b-explorer-${name}`, p2);
  await closeExplorer(p2);
  await pastIntro(p2);
  await p2.waitForTimeout(500);
  await noScroll(p2, `${name} ${w}×${h}`);
  await shot(`21-player-${name}`, p2);
  await tooltipsFit(p2, `${name} tooltips`);
  await p2.locator('[data-testid="hotspot"]').first().focus();
  await p2.waitForTimeout(200);
  await shot(`22-tooltip-${name}`, p2);
  await p2.locator('[data-testid="story-option"][data-correct]').first().click();
  await p2.waitForSelector('[data-testid="story-speak"]');
  await noScroll(p2, `${name} speaking`);
  await shot(`23-speak-${name}`, p2);
  await c2.close();
}

// ── SAVED shows the snippet with its scene screenshot ──
await page.goto(`${BASE}/save`);
await page.waitForTimeout(2500);
check((await page.locator("body").innerText()).includes("Story · Haidilao"), "SAVED lists the Story · Haidilao snippet");
const img = page.locator('[data-testid="snippet-scene"] img, img[data-testid="snippet-scene"]').first();
check((await img.count()) > 0 && (await img.getAttribute("src"))?.startsWith("data:image/jpeg"), "saved story snippet has a scene screenshot");
await shot("30-saved");

console.log("errors:", errors.filter((e) => !/favicon|tts|audio|speech/i.test(e)).slice(0, 10));
await browser.close();
