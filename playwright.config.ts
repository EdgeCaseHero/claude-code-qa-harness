import { defineConfig, devices } from '@playwright/test';

/**
 * Configuration Playwright — cible saucedemo.com.
 * Les sélecteurs métier utilisent l'attribut `data-test` (et non `data-testid`),
 * d'où l'override de `testIdAttribute`.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['line'], ['html'], ['allure-playwright']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
