import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
 testDir: './SauceDemo/Tests',

  fullyParallel: true,

  retries: 0,

  reporter: 'html',

  use: {

    baseURL: process.env.BASE_URL,

    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

  },
  /* Configure projects for major browsers */
  projects: [
     {
      // Pruebas de API: sin navegador y sin login de Sauce Demo
      name: 'api',
      testDir: './api/tests',
      use: { baseURL: 'https://dummyjson.com' },
    },
    {
  name: 'chromium-tests',
  testDir: './tests',
  use: { ...devices['Desktop Chrome'] },
},
{
  name: 'firefox-tests',
  testDir: './tests',
  use: { ...devices['Desktop Firefox'] },
},
{
  name: 'webkit-tests',
  testDir: './tests',
  use: { ...devices['Desktop Safari'] },
},
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
