import { defineConfig, devices } from '@playwright/test';

const useBundledChromium = process.env.PORTFOLIO_TEST_BROWSER === 'chromium';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { outputFolder: '.qa/playwright-report', open: 'never' }]],
  outputDir: '.qa/test-results',
  use: {
    baseURL: process.env.PORTFOLIO_TEST_URL || 'http://127.0.0.1:3000',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    channel: useBundledChromium ? undefined : 'chrome',
  },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
});
