import { defineConfig } from "@playwright/test";

/**
 * QA matrix browser suite (e2e/qa-matrix.spec.ts). Start the app first (`npm run build && npm start -- -p 3100`)
 * or point QA_BASE_URL at a running copy, then `npm run e2e:qa`. Two viewports: desktop 1440×900, laptop 1280×800.
 */
export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  fullyParallel: true,
  // One worker: the performance budgets (TC-PF-*) are measured, and parallel browsers skew them.
  workers: 1,
  reporter: [["list"], ["json", { outputFile: "e2e/.results/qa-matrix.json" }]],
  use: {
    baseURL: process.env.QA_BASE_URL ?? "http://localhost:3100",
    trace: "off",
    launchOptions: { args: ["--autoplay-policy=no-user-gesture-required", "--enable-precise-memory-info", "--js-flags=--expose-gc"] },
  },
  projects: [
    { name: "desktop-1440", use: { viewport: { width: 1440, height: 900 } } },
    { name: "laptop-1280", use: { viewport: { width: 1280, height: 800 } } },
  ],
});
