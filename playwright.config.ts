import { defineConfig } from '@playwright/test';

// PORT moves the server when 4321 is taken; scripts/serve.mjs reads it too.
const ORIGIN = `http://localhost:${process.env.PORT || 4321}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: ORIGIN, trace: 'on-first-retry' },
  webServer: {
    command: 'npm run serve:dist',
    url: `${ORIGIN}/php2shell-anatomy/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
