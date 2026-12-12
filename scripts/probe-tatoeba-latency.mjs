// Tatoeba examples latency probe: how long after a dictionary lookup do the example sentences
// appear, and how long after 🔊 does an example start speaking?
//   TTS_PROVIDER=mock next dev -p 3123
//   node scripts/probe-tatoeba-latency.mjs [base=http://localhost:3123] [liveDelayMs=1500] [ttsDelayMs=800] [ws=vi]
// /api/dictionary/examples (the live Tatoeba route) is held for liveDelayMs and /api/tts for
// ttsDelayMs, standing in for the Tatoeba and neural-voice round trips. Each scenario starts with
// a fresh profile (empty caches). "cold" looks words up right after the page loads; "warm" waits
// for the idle shard prefetch first, like a learner who has been reading for a few seconds.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(`${process.env.PW_ROOT ?? "/opt/node22/lib/node_modules"}/playwright`); }
const BASE = process.argv[2] ?? "http://localhost:3123";
const LIVE_DELAY = Number(process.argv[3] ?? 1500);
const TTS_DELAY = Number(process.argv[4] ?? 800);
const WS = process.argv[5] ?? "vi";
const TERMS = (process.env.TERMS ?? "甜筒,冰淇淋,柠檬水,学习,好吃,蛋卷冰淇淋").split(",");

const browser = await pw.chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });

async function scenario(name, settleMs) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addCookies([{ name: "gaia_ws", value: WS, url: BASE }]);
  let live = 0;
  await ctx.route("**/api/dictionary/examples**", async (route) => {
    live++;
    await new Promise((r) => setTimeout(r, LIVE_DELAY));
    await route.continue().catch(() => undefined);
  });
  await ctx.route("**/api/tts", async (route) => {
    await new Promise((r) => setTimeout(r, TTS_DELAY));
    await route.continue().catch(() => undefined);
  });
  await ctx.addInitScript(() => {
    window.__voice = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) {
      window.__voice.push({ at: performance.now(), how: "buffer" });
      return start.apply(this, a);
    };
    if (window.speechSynthesis) {
      const speak = window.speechSynthesis.speak.bind(window.speechSynthesis);
      window.speechSynthesis.speak = (u) => {
        window.__voice.push({ at: performance.now(), how: "device" });
        return speak(u);
      };
    }
  });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForSelector('[data-testid="dict-search"]');
  if (settleMs) await page.waitForTimeout(settleMs);
  const rows = [];
  for (const term of TERMS) {
    await page.fill('[data-testid="dict-search"]', term);
    const t0 = await page.evaluate(() => performance.now());
    await page.press('[data-testid="dict-search"]', "Enter");
    const shown = await page.waitForFunction(
      () => {
        const box = document.querySelector('[data-testid="tatoeba-examples"]');
        if (!box) return null;
        const n = box.querySelectorAll('[data-testid="tatoeba-example"]').length;
        const empty = /Chưa có câu ví dụ|No example sentences/.test(box.textContent ?? "");
        return n || empty ? { at: performance.now(), n, empty, first: box.querySelector('[data-testid="tatoeba-example"] p')?.textContent ?? "" } : null;
      },
      null,
      { timeout: 15000, polling: "raf" },
    ).then((h) => h.jsonValue());
    let voiceMs = null;
    if (shown.n) {
      // Give the 🔊 prefetch the time a learner takes to read the line (1 s), then press it.
      await page.waitForTimeout(1000);
      const before = await page.evaluate(() => window.__voice.length);
      const c0 = await page.evaluate(() => performance.now());
      await page.click('[data-testid="tatoeba-example"] button[aria-label]');
      const v = await page.waitForFunction((k) => window.__voice[k] ?? null, before, { timeout: 8000 }).then((h) => h.jsonValue()).catch(() => null);
      voiceMs = v ? `${Math.round(v.at - c0)} ms (${v.how})` : "none";
    }
    rows.push({ term, examplesMs: Math.round(shown.at - t0), sentences: shown.empty ? 0 : shown.n, first: shown.first.slice(0, 18), voice: voiceMs });
  }
  console.log(`\n${name} (${WS}, live route +${LIVE_DELAY} ms, tts +${TTS_DELAY} ms, live calls ${live})`);
  console.table(rows);
  if (process.env.SHOT) {
    await page.fill('[data-testid="dict-search"]', "甜筒");
    await page.press('[data-testid="dict-search"]', "Enter");
    await page.waitForSelector('[data-testid="tatoeba-example"]', { timeout: 5000 }).catch(() => undefined);
    await page.waitForTimeout(500);
    const box = await page.locator('aside, [data-testid="tatoeba-examples"]').last();
    await page.screenshot({ path: `${process.env.SHOT}-${name}.png`, clip: await page.evaluate(() => {
      const r = document.querySelector('[data-testid="tatoeba-examples"]').closest("aside, section, div.flex-col")?.getBoundingClientRect() ?? document.querySelector('[data-testid="tatoeba-examples"]').getBoundingClientRect();
      return { x: r.x, y: Math.max(0, r.y), width: r.width, height: Math.min(r.height, 900) };
    }) });
    void box;
  }
  await ctx.close();
}

await scenario("cold", 0);
await scenario("warm", 6000);
await browser.close();
