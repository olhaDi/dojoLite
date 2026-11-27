import { defineConfig, devices } from "@playwright/test";

// Set BASE_URL (e.g. http://localhost:3000) to test an app that is already running.
// Without it, Playwright starts the built app on a fresh, seeded temporary database.
const baseURL = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e-tests/tests",
  testMatch: "**/*.spec.ts",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 30000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: baseURL ?? "http://127.0.0.1:3106",
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
  },
  webServer: baseURL
    ? undefined
    : {
        command: "node scripts/e2e-server.mjs",
        cwd: "./dojo.lms.lite",
        url: "http://127.0.0.1:3106/api/health",
        reuseExistingServer: !process.env.CI,
        timeout: 60000,
      },
});
