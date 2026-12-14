import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

// Records slowed-down videos of the e2e flows for presentations.
// Run with `npm run test:e2e:demo`; videos land in demo-videos/.
export default defineConfig({
  ...baseConfig,
  testDir: './e2e/demo',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  outputDir: './demo-videos',
  use: {
    ...baseConfig.use,
    trace: 'off',
    screenshot: 'off',
    viewport: { width: 1280, height: 720 },
    video: { mode: 'on', size: { width: 1280, height: 720 } },
    launchOptions: { slowMo: 450 },
  },
});
