import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

/*
 * QA E2E across workspaces (QA_TEST_MATRIX.md): the same spec runs in all nine apps and reads which
 * app it is from src/config/appEdition.ts. For each workspace under test (English #1, the native
 * monolingual #2, Vietnamese, Arabic RTL and one cross-language workspace, when the app offers them)
 * every pane is checked for: clean console, html lang/dir, nav ↔ pane pixel icon parity, square
 * corners on everything but buttons, the brand tokens, and no sample-content buttons.
 */
const ROOT = path.resolve(__dirname, "..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const ED = read("src/config/appEdition.ts").match(/REPO_EDITION: EditionId = "(\w+)"/)![1];
const editions = read("src/config/editions.ts");
const block = (() => {
  const start = editions.search(new RegExp(`^  ${ED}: \\{$`, "m"));
  return editions.slice(start, editions.indexOf("\n  },", start));
})();
const NS = block.match(/storageNs: "([^"]+)"/)![1];
const HTML_LANG = block.match(/htmlLang: "([^"]+)"/)![1];
const WORKSPACES = (() => {
  const m = block.match(/workspaces: \[([^\]]*)\]/)![1];
  const tail = m.includes("...ORDER_TAIL") ? (editions.match(/const ORDER_TAIL[^=]*= \[([^\]]*)\]/)?.[1] ?? "") : "";
  return `${m},${tail}`.split(",").map((s) => s.trim().replace(/^"|"$/g, "")).filter((s) => s && !s.startsWith("..."));
})();
const NATIVE = ({ zh: "zh", ja: "ja", ko: "ko", es: "es", vi: "vi", de: "de", it: "it", yue: "zh", en: "en" } as Record<string, string>)[ED];
const UNDER_TEST = [...new Set(["en", WORKSPACES[1] === NATIVE ? NATIVE : "", "vi", "ar", WORKSPACES[WORKSPACES.length - 1]].filter((w) => w && WORKSPACES.includes(w)))];

const ROUTES: Array<[string, string]> = [
  ["/text", "read"],
  ["/video", "video"],
  ["/save", "saved"],
  ["/library", "library"],
  ["/practice", "speaking"],
];
/** Console noise that is not the app's fault: third-party hosts unreachable from the test sandbox. */
const EXTERNAL = /googleapis\.com|google\.com|gstatic|youtube|ytimg|tatoeba|bilibili|supabase|ERR_TUNNEL_CONNECTION_FAILED|ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION|Failed to load resource|blocked by CORS/i;

async function enterWorkspace(page: Page, ws: string, baseURL: string) {
  await page.context().addCookies([{ name: "gaia_ws", value: ws, url: baseURL }]);
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [`${NS}_active_workspace`, ws] as const);
}
function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !EXTERNAL.test(m.text())) errors.push(m.text().split("\n")[0].slice(0, 240));
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 240)}`));
  return errors;
}
const normSvg = (s: string | null | undefined) => (s ?? "").replace(/\s(width|height|class|style)="[^"]*"/g, "");

for (const ws of UNDER_TEST) {
  test.describe(`[${ED}] workspace ${ws}`, () => {
    test.beforeEach(async ({ page, baseURL }) => enterWorkspace(page, ws, baseURL!));

    for (const [route, section] of ROUTES) {
      test(`TC-E2E ${route}: clean render, ${ws === "ar" ? "rtl" : "ltr"}, icon parity, square corners, brand tokens`, async ({ page }) => {
        const errors = watchConsole(page);
        await page.goto(route, { waitUntil: "networkidle" });
        const title = page.locator('[data-testid="pane-title"]').first();
        await expect(title).toBeVisible();
        const facts = await page.evaluate(() => {
          const h = document.documentElement;
          const cs = getComputedStyle(h);
          const nav = [...document.querySelectorAll('aside nav a[href]')].find((a) => location.pathname.startsWith(a.getAttribute("href")!));
          const rounded = [...document.querySelectorAll("body *")]
            .filter((el) => {
              const r = el.getBoundingClientRect();
              if (!r.width || !r.height) return false;
              if (el.closest("button,[role=button],input[type=range],input[type=checkbox],input[type=radio]")) return false;
              return getComputedStyle(el).borderTopLeftRadius !== "0px";
            })
            .map((el) => `${el.tagName.toLowerCase()}.${String((el as HTMLElement).className?.toString() ?? "").slice(0, 50)}`);
          return {
            lang: h.lang,
            dir: h.dir,
            edition: h.dataset.edition,
            navSvg: nav?.querySelector("svg")?.outerHTML,
            paneSvg: document.querySelector('[data-testid="pane-title"] svg')?.outerHTML,
            brand: ["--brand-tint-bg", "--brand-soft", "--brand-mid", "--brand-strong", "--brand-deep-ink", "--brand-on-strong"].map((v) => cs.getPropertyValue(v).trim()),
            rounded,
            sample: /Dùng bài mẫu|Thử video mẫu|Load sample story|Try sample video/.test(document.body.innerText),
          };
        });
        expect(facts.edition).toBe(ED);
        expect(facts.dir).toBe(ws === "ar" ? "rtl" : "ltr");
        expect(facts.lang).toBe(ws);
        expect(normSvg(facts.paneSvg), `${section} pane icon = nav icon`).toBe(normSvg(facts.navSvg));
        for (const v of facts.brand) expect(v).toMatch(/^#[0-9a-f]{6}$/i);
        expect(facts.rounded).toEqual([]);
        expect(facts.sample).toBe(false);
        await page.waitForTimeout(300);
        expect(errors).toEqual([]);
      });
    }

    test("TC-E2E workspace switcher: English #1, native #2, search by ISO / English / native name, active row tinted", async ({ page }) => {
      await page.goto("/text", { waitUntil: "networkidle" });
      await page.locator('[data-testid="workspace-switcher"]').click();
      const options = page.locator('#workspace-listbox [role="option"]');
      await expect(options.first()).toBeVisible();
      const ids = await options.evaluateAll((els) => els.map((e) => e.id.replace("ws-opt-", "")));
      expect(ids).toEqual(WORKSPACES);
      const active = page.locator('#workspace-listbox [role="option"][aria-selected="true"]');
      await expect(active).toHaveCount(1);
      const [bg, soft] = await active.evaluate((el) => {
        const probe = document.createElement("span");
        probe.style.background = "var(--brand-soft)";
        document.body.append(probe);
        const want = getComputedStyle(probe).backgroundColor;
        probe.remove();
        return [getComputedStyle(el).backgroundColor, want];
      });
      expect(bg).toBe(soft);
      const search = page.getByRole("combobox").or(page.locator('input[aria-controls="workspace-listbox"]')).first();
      for (const [q, want] of [["ar", "ar"], ["arabic", "ar"], ["العربية", "ar"], ["vietnamese", "vi"], ["tiếng việt", "vi"]] as const) {
        if (!WORKSPACES.includes(want)) continue;
        await search.fill(q);
        await expect(options.first()).toHaveId(`ws-opt-${want}`);
      }
      await page.keyboard.press("Escape");
    });

    if (ws === "ar")
      test("TC-E2E RTL: Arabic UI right-to-left, target-language text and ruby left-to-right", async ({ page }) => {
        await page.goto("/text", { waitUntil: "networkidle" });
        const dirs = await page.evaluate((lang) => {
          const host = document.querySelector("main") ?? document.body;
          const p = document.createElement("p");
          p.lang = lang;
          p.innerHTML = `<ruby>A<rt>a</rt></ruby> B C <span lang="ar">عربي</span>`;
          host.append(p);
          const out = { ui: getComputedStyle(host).direction, target: getComputedStyle(p).direction, nestedArabic: getComputedStyle(p.querySelector('[lang="ar"]')!).direction };
          p.remove();
          return out;
        }, HTML_LANG);
        expect(dirs).toEqual({ ui: "rtl", target: "ltr", nestedArabic: "rtl" });
      });
  });
}

test(`[${ED}] TC-PF latency: tab switch p95 (click → new pane painted)`, async ({ page, baseURL }) => {
  await enterWorkspace(page, "en", baseURL!);
  await page.goto("/text", { waitUntil: "networkidle" });
  // Warm every route once (first visit compiles / fetches its chunk).
  for (const [route] of ROUTES) {
    await page.locator(`aside nav a[href="${route}"]`).click();
    await page.waitForURL(`**${route}`);
    await page.locator('[data-testid="pane-title"]').first().waitFor();
  }
  const samples: number[] = [];
  for (let round = 0; round < 4; round++)
    for (const [route] of ROUTES) {
      const t = await page.evaluate(async (r) => {
        const link = document.querySelector<HTMLAnchorElement>(`aside nav a[href="${r}"]`)!;
        const t0 = performance.now();
        link.click();
        await new Promise<void>((res) => {
          const tick = () => (location.pathname.startsWith(r) && document.querySelector('[data-testid="pane-title"]') ? requestAnimationFrame(() => res()) : requestAnimationFrame(tick));
          tick();
        });
        return performance.now() - t0;
      }, route);
      samples.push(t);
    }
  samples.sort((a, b) => a - b);
  const p95 = samples[Math.ceil(samples.length * 0.95) - 1];
  const p50 = samples[Math.floor(samples.length / 2)];
  fs.mkdirSync(path.join(ROOT, "test-results"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "test-results", "qa-latency.json"), JSON.stringify({ app: ED, tabSwitch: { p50, p95, n: samples.length } }, null, 2));
  test.info().annotations.push({ type: "tab-switch p95 ms", description: p95.toFixed(1) });
  expect(p95).toBeLessThan(Number(process.env.QA_TAB_P95_MS ?? 100));
});
