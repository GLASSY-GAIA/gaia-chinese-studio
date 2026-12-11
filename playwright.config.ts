import { defineConfig, devices } from "@playwright/test";

/**
 * Cross-app QA E2E (e2e/qa-workspaces.spec.ts), shared by all nine Gaia Studio repositories.
 * Runs against a production build (`npm run build` first) served by `next start`, or against
 * E2E_BASE_URL when it is set (a preview deployment, say).
 *
 *   npm run build && npm run e2e:qa
 */
const PORT = Number(process.env.E2E_PORT ?? 3200);
const BASE = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "test-results/qa-e2e.json" }]],
  use: {
    baseURL: BASE,
    trace: "off",
    viewport: { width: 1440, height: 900 },
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : { command: `npx next start -p ${PORT}`, url: `${BASE}/text`, reuseExistingServer: true, timeout: 120_000 },
});
