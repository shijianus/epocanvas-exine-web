import { defineConfig, devices } from '@playwright/test';

/** Local browser UI regression. This is NOT a WebView2/native qualification run. */
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  outputDir: 'evidence/playwright-artifacts',
  reporter: [
    ['list'],
    ['json', { outputFile: 'evidence/playwright-results.json' }],
    ['html', { outputFolder: 'evidence/playwright-report', open: 'never' }],
  ],
  use: {
    launchOptions: {executablePath: process.env.CHROMIUM_PATH || undefined},
    baseURL: 'http://127.0.0.1:4174',
    viewport: { width: 1600, height: 1000 },
    locale: 'en-US',
    timezoneId: 'Asia/Taipei',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 10_000,
  },
  projects: [{ name: 'chromium-demo', use: { ...devices['Desktop Chrome'], viewport: { width: 1600, height: 1000 } } }],
  webServer: {
    // Build first: the production CSP must be tested with external CSS/assets,
    // not Vite's development-time inline stylesheet injection.
    command: 'npm start',
    url: 'http://127.0.0.1:4174',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
