const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  forbidOnly: true,
  workers: 1,
  fullyParallel: false,
  retries: 0,
  repeatEach: 1,
  maxFailures: 1,
  timeout: 90000,
  expect: { timeout: 15000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.ghadiscovery.com',
    browserName: 'chromium',
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    viewport: { width: 1440, height: 950 },
    locale: 'en-US',
    launchOptions: { slowMo: Number(process.env.SLOW_MO_MS ?? 650) },
    screenshot: 'only-on-failure',
    // Production traces can include session cookies and network payloads.
    trace: 'off',
  },
});
