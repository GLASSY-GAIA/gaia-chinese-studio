import { chromium } from "playwright-core";
const BASE = "http://localhost:3100";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["microphone"] });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(`${m.type()}: ${m.text()}`); });
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

await page.goto(`${BASE}/library?tab=dictionaries`);
await page.waitForSelector("text=Nhập từ điển Yomitan");
const files = ["LacViet.zip", "HanViet Final.zip", "NewCEDICT.zip", "Names.zip", "VietPhrase_pinyin.zip"].map((f) => `/mnt/project-files/${f}`);
const t0 = Date.now();
await page.setInputFiles('input[type="file"]', files);
await page.waitForFunction(() => document.querySelectorAll("li .text-sage-deep, li .text-rose-deep").length >= 5, null, { timeout: 300000 });
console.log("import ms", Date.now() - t0);
await page.screenshot({ path: "./.shots/1-dictionaries.png", fullPage: true });

await page.goto(`${BASE}/text`);
await page.click("text=Thử bài mẫu");
await page.waitForSelector("[data-sentence-id]", { timeout: 60000 });
await page.waitForFunction(() => !document.body.innerText.includes("Đang xử lý"), null, { timeout: 60000 });
await page.waitForTimeout(500);
await page.screenshot({ path: "./.shots/2-reading.png", fullPage: false });

// hover a token for popover
const tok = page.locator("[data-token]").nth(6);
await tok.hover();
await page.waitForSelector('[role="dialog"]', { timeout: 5000 });
await page.waitForTimeout(400);
await page.screenshot({ path: "./.shots/3-popover.png" });
const popText = await page.locator('[role="dialog"]').innerText();
console.log("POPOVER:", popText.slice(0, 400).replace(/\n/g, " | "));
await page.keyboard.press("Escape");

// settings: pinyin always + full translation + han viet
await page.click("text=Luôn hiện");
await page.click('role=radio[name="Đầy đủ"]');
await page.check("text=Hiện âm Hán-Việt dưới chữ");
await page.mouse.move(5, 5);
await page.waitForTimeout(300);
await page.screenshot({ path: "./.shots/4-full-layers.png" });

// ambient + playback
await page.click("text=Lofi ngày mưa");
await page.click("text=Mưa rơi");
await page.keyboard.press("Space");
await page.waitForTimeout(2500);
const state = await page.evaluate(() => document.querySelector('[aria-label^="Tạm dừng"]') ? "playing" : "not playing");
console.log("player:", state);
await page.screenshot({ path: "./.shots/5-playing.png" });
await page.keyboard.press("Space");
// save with S, record with M
await page.keyboard.press("s");
await page.keyboard.press("m");
await page.waitForTimeout(1200);
const duck = await page.locator("text=Đang giảm âm").count();
console.log("duck badge:", duck);
await page.screenshot({ path: "./.shots/6-recording.png" });
await page.keyboard.press("m");
await page.waitForTimeout(600);
await page.goto(`${BASE}/save`);
await page.waitForTimeout(800);
await page.screenshot({ path: "./.shots/7-save.png", fullPage: true });

// mobile
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
const mp = await m.newPage();
await mp.goto(`${BASE}/text`);
await mp.waitForTimeout(800);
await mp.screenshot({ path: "./.shots/8-mobile.png" });
console.log("ERRORS:\n" + errors.join("\n"));
await browser.close();
