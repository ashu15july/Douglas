import { defineConfig, devices } from '@playwright/test';
import type { PlaywrightTestConfig } from '@playwright/test';

require('dotenv').config();

const config: PlaywrightTestConfig = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 180000,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['json', { outputFile: 'test-results.json' }]
  ],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    viewport: null,
    serviceWorkers: 'block',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    locale: process.env.LOCALE,
    timezoneId: 'Europe/Berlin',
    ignoreHTTPSErrors: false,
    headless: false,
    launchOptions: {
      args: [
        '--disable-http2',
        '--disable-blink-features=AutomationControlled',
      ],
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { 
        channel: 'chrome',
        deviceScaleFactor: undefined,
      },
    },
    {
      name: 'edge',
      use: { 
        channel: 'msedge',
        locale: process.env.LOCALE || 'de-DE',
        timezoneId: 'Europe/Berlin',
        viewport: null,
        deviceScaleFactor: undefined,
        launchOptions: {
          args: [
            '--disable-http2',
            '--disable-blink-features=AutomationControlled',
          ],
        },
      },
    },
  ],
});

export default config;

