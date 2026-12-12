// NPC voice latency probe: how long after an NPC line appears (or 🔊 is pressed) does the voice start?
//   TTS_PROVIDER=mock next dev -p 3123
//   node scripts/probe-npc-latency.mjs [base=http://localhost:3123] [ttsDelayMs=800] [story=metro-didi-mobility]
// Every /api/tts request is held for ttsDelayMs first, standing in for the network + neural synthesis
// round trip of a real voice (Azure / Edge). Each run starts with an empty audio cache (fresh profile).
// "Voice start" is the moment the NPC's speaking dot (●) appears, which the engine sets as the first
// clause is scheduled.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const BASE = process.argv[2] ?? "http://localhost:3123";
const DELAY = Number(process.argv[3] ?? 800);
const ID = process.argv[4] ?? "metro-didi-mobility";

// Compile/warm the dev server's /api/tts route first, so the numbers are about the app, not next dev.
await fetch(`${BASE}/api/tts`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: "预热", voice: { personality: "xiaoxiao", speed: 1, emotion: "neutral", style: "conversational" } }) }).catch(() => undefined);
const browser = await pw.chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, permissions: ["microphone"] });
let ttsRequests = 0;
await ctx.route("**/api/tts", async (route) => {
  ttsRequests++;
  await new Promise((r) => setTimeout(r, DELAY));
  await route.continue();
});
await ctx.route("**/api/assess", async (route) => {
  const meta = JSON.parse(route.request().postDataBuffer().toString("latin1").match(/\{"sentenceId"[\s\S]*?\}(?=\r\n)/)?.[0] ?? "{}");
  const toks = (meta.referenceTokens ?? []).map((t) => ({ text: t.text, start: t.start, end: t.end, status: "correct", score: 92, syllables: [] }));
  await route.fulfill({ json: { result: { overallScore: 92, pronunciationScore: 92, toneScore: 92, fluencyScore: 92, completenessScore: 92, words: toks, tips: [], provider: "mock" }, ledger: null } });
});
await ctx.addInitScript((id) => {
  localStorage.setItem("gaia_zh_studio_story_active", id);
  // Line shown / voice started timestamps, from the NPC bubble.
  window.__npc = { lines: [], starts: [] };
  let lastText = "";
  let speaking = false;
  new MutationObserver(() => {
    const el = document.querySelector('[data-testid="npc-subtitle"]');
    if (!el) return;
    const zh = [...el.querySelectorAll('[lang="zh-Hans"]')].map((n) => n.textContent).join("").replace(/●/g, "");
    if (zh !== lastText) {
      lastText = zh;
      window.__npc.lines.push({ t: performance.now(), zh });
    }
    const dot = Boolean(el.querySelector(".animate-blink"));
    if (dot && !speaking) window.__npc.starts.push(performance.now());
    speaking = dot;
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true });
}, ID);
const p = await ctx.newPage();
const results = [];
const now = () => p.evaluate(() => performance.now());
async function voiceAfter(t0, label, timeout = 15000) {
  const start = await p.waitForFunction((t) => window.__npc.starts.find((s) => s >= t) ?? null, t0, { timeout }).then((h) => h.jsonValue()).catch(() => null);
  const ms = start == null ? null : Math.round(start - t0);
  results.push({ label, ms });
  console.log(`${label}: ${ms == null ? "no voice within 15 s" : ms + " ms"}`);
}
const lineChangeAfter = (t0) => p.waitForFunction((t) => window.__npc.lines.find((l) => l.t >= t)?.t ?? null, t0, { timeout: 30000 }).then((h) => h.jsonValue());
const phase = () => p.getAttribute('[data-testid="event-player"]', "data-phase");
const waitPhase = (fn, timeout = 30000) => p.waitForFunction(fn, null, { timeout });

await p.goto(`${BASE}/story`);
await p.waitForSelector('[data-testid="story-pane"]', { timeout: 180000 });
const tab = p.locator(`[data-testid="story-tab"][data-story="${ID}"]`);
if ((await tab.getAttribute("aria-expanded")) !== "true") await tab.click();
await p.waitForSelector(`[data-testid="story-card"][data-story="${ID}"] [data-testid="arc-list"]`);
// A learner reads the hub for a moment before starting.
await p.waitForTimeout(1500);

// 1. Open the first scene: its opening line.
let t0 = await now();
await p.locator(`[data-testid="story-card"][data-story="${ID}"] [data-testid="event-button"]`).first().click();
await p.waitForSelector('[data-testid="event-player"]');
await voiceAfter(await lineChangeAfter(t0), "1. scene opens → NPC's first line");
await waitPhase(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS");
await p.waitForTimeout(1200); // the learner reads the options

// 2. 🔊 replay of the line on screen.
t0 = await now();
await p.locator('[data-testid="npc-repeat"]').click();
await voiceAfter(t0, "2. 🔊 replay");
await p.waitForTimeout(800);

// 2b. Speed menu (🔊 ▾, when present): pick 1.5× and the line replays at that speed.
const speed = p.locator('[data-testid="npc-speed"]');
if (await speed.count()) {
  await speed.hover();
  await p.waitForTimeout(900); // moving to the menu and opening it
  t0 = await now();
  await speed.selectOption("1.5");
  await voiceAfter(t0, "2b. speed menu → 1.5× replay");
  await p.waitForTimeout(800);
}

// 3. Pick a fitting reply and say it: the NPC answers.
await p.locator('[data-testid="story-option"][data-correct]').first().click();
await p.locator('[data-testid="story-speak"]').click();
await p.waitForTimeout(1400);
t0 = await now();
await p.locator('[data-testid="story-speak"]').click();
await voiceAfter(await lineChangeAfter(t0), "3. learner answers → NPC reply");
await p.waitForTimeout(800);

// 4. Next exchange (multi-turn scene) or next scene.
const nextBtn = p.locator('[data-testid="next-event"]');
await nextBtn.waitFor({ timeout: 20000 });
t0 = await now();
await nextBtn.click();
await voiceAfter(await lineChangeAfter(t0), "4. next turn/scene → NPC's line");

// 5. A reply that does not fit: the NPC's "hmm, that's not it" line.
await waitPhase(() => document.querySelector('[data-testid="event-player"]')?.getAttribute("data-phase") !== "INTRO_NPC_SPEAKS").catch(() => undefined);
await p.waitForTimeout(1200);
const wrong = p.locator('[data-testid="story-option"]:not([data-correct])').first();
if (await wrong.count()) {
  t0 = await now();
  await wrong.click();
  await voiceAfter(await lineChangeAfter(t0), "5. reply that doesn't fit → NPC's 'hmm' line");
}
console.log(`phase at end: ${await phase()}, /api/tts requests: ${ttsRequests}`);
const ok = results.filter((r) => r.ms != null).map((r) => r.ms);
console.log(JSON.stringify({ base: BASE, delay: DELAY, results, median: ok.sort((a, b) => a - b)[Math.floor(ok.length / 2)], max: Math.max(...ok) }));
await browser.close();
