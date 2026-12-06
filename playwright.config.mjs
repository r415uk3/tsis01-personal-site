// Playwright: how the tests in tests/ are run.
//
//   npm test                       every local test in Chromium, Firefox and WebKit
//   npm run test:chromium          the same in Chromium only (quick)
//   npm run test:deployed          tests/deployed.spec.mjs against the public address
//
// The local tests run against tests/server.mjs, which serves dist/ with the headers and
// the "page not found" pages of .htaccess. Build first: npm run build.
import { defineConfig, devices } from '@playwright/test';

const deployed = Boolean(process.env.DEPLOYED_URL);

export default defineConfig({
  testDir: 'tests',
  // The deployed tests run only when asked for; the local tests never touch the network.
  testMatch: deployed ? 'deployed.spec.mjs' : '*.spec.mjs',
  testIgnore: deployed ? [] : 'deployed.spec.mjs',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  timeout: 30_000,
  reporter: [['list'], ['json', { outputFile: process.env.REPORT_FILE ?? 'test-results/report.json' }]],
  use: {
    baseURL: process.env.DEPLOYED_URL ?? 'http://127.0.0.1:4177',
    trace: 'off',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: deployed ? undefined : {
    command: 'node tests/server.mjs dist 4177',
    url: 'http://127.0.0.1:4177/',
    reuseExistingServer: true,
  },
});
