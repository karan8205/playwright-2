import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: false,
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
});