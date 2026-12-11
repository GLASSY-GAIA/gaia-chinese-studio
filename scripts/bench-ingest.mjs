// Usage: node scripts/bench-ingest.mjs http://localhost:3000 scripts/bench-text.txt [label]
// Fresh browser profile (no cached shards), 20 Mbps / 40 ms network, simulated LLM latency.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const [BASE, FILE, LABEL = "run"] = process.argv.slice(2);
const TEXT = readFileSync(FILE, "utf8");
// Simulated Claude latency (no API key in this sandbox): translate = 1.5 s + 0.7 s/sentence, disambiguate = 3 s.
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
await cdp.send("Network.enable");
await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 40, downloadThroughput: 2.5e6, uploadThroughput: 1e6 });
const t = { llm: [] };
let T0 = 0;
await page.route("**/api/llm", async (route) => {
  const body = JSON.parse(route.request().postData() || "{}");
  const st = Date.now() - T0;
  if (body.op === "translate") {
    await delay(1500 + 700 * body.items.length);
    t.llm.push({ op: "translate", n: body.items.length, start: st, end: Date.now() - T0 });
    return route.fulfill({ json: { provider: "anthropic", translations: body.items.map((i) => ({ id: i.id, vi: `VI-${i.id}` })) } });
  }
  if (body.op === "disambiguate") {
    await delay(3000);
    t.llm.push({ op: "disambiguate", n: body.items.length, start: st, end: Date.now() - T0 });
    return route.fulfill({ json: { provider: "anthropic", choices: body.items.map((i) => ({ id: i.id, index: 0, reason: "" })) } });
  }
  return route.continue();
});
let bytes = 0;
page.on("response", async (r) => { const l = Number(r.headers()["content-length"] || 0); bytes += l; });
const tNav = Date.now();
await page.goto(`${BASE}/text`, { waitUntil: "load" });
await page.waitForSelector("textarea");
t.pageLoad = Date.now() - tNav;
await page.fill("textarea", TEXT);
const btn = page.getByRole("button", { name: "Tạo bài đọc & luyện nói" });
await btn.waitFor();
await page.waitForTimeout(300);
bytes = 0;
T0 = Date.now();
await btn.click();
await page.waitForSelector("[data-sentence-id]", { timeout: 180000 });
t.firstSentence = Date.now() - T0;
const total = await page.evaluate(() => {
  const m = document.body.innerText.match(/(\d+) câu/);
  return m ? Number(m[1]) : 0;
});
await page.waitForFunction((n) => document.querySelectorAll("[data-sentence-id]").length >= n, total, { timeout: 180000 });
t.allSentences = Date.now() - T0;
t.sentences = total;
// wait for every translate call to finish
await page.waitForFunction(() => !/Đang xử lý|Đang dịch/.test(document.body.innerText), null, { timeout: 300000 });
t.done = Date.now() - T0;
t.translatedBy = Math.max(0, ...t.llm.filter((x) => x.op === "translate").map((x) => x.end));
t.kbDuringIngest = Math.round(bytes / 1024);
// popover: first hover on an un-warmed token
const tok = page.locator("[data-token]").nth(40);
const tp = Date.now();
await tok.hover();
await page.waitForSelector('[role="dialog"]', { timeout: 10000 });
t.popover = Date.now() - tp;
console.log(LABEL, JSON.stringify(t));
await browser.close();
