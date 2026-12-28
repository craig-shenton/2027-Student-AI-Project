import { defineConfig } from '@playwright/test';

const report = process.env.VALIDATION_REPORT;
export default defineConfig({
  testDir: './browser-tests',
  projects: [
    { name: 'browser', testIgnore: /-accessibility\.spec\.js$/ },
    { name: 'accessibility', testMatch: /-accessibility\.spec\.js$/ },
  ],
  outputDir: 'test-results/' + (report || 'local'),
  reporter: report ? [
    ['list'],
    ['json', { outputFile: `test-results/validation/${report}.json` }],
    ['html', { open: 'never', outputFolder: `playwright-report/${report}` }],
  ] : 'list',
  use: { browserName: 'chromium', screenshot: 'only-on-failure', trace: process.env.CI ? 'off' : 'retain-on-failure' },
});
