import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { VWO_BASE_URL } from './test-data/loginTestData';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results', detail: true, suiteTitle: true }]
  ],
  use: {
    baseURL: VWO_BASE_URL,
    headless: process.env.PLAYWRIGHT_HEADLESS === 'true',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
