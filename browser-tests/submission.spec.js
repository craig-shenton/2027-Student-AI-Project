import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

import { expect, test as base } from '@playwright/test';

const entryPoint = fileURLToPath(new URL('../app/server.js', import.meta.url));

const test = base.extend({
  demoUrl: async ({}, use) => {
    const directory = await mkdtemp(join(tmpdir(), 'submission-browser-'));
    const server = spawn(process.execPath, [entryPoint], {
      env: { ...process.env, PORT: '0', DATABASE_PATH: join(directory, 'submissions.sqlite') },
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    const closed = once(server, 'close');
    const output = createInterface({ input: server.stdout });
    try {
      for await (const line of output) {
        const url = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
        if (url) {
          await use(url);
          return;
        }
      }
      throw new Error('The demo server did not report its local URL');
    } finally {
      output.close();
      server.kill();
      try {
        await closed;
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    }
  },
});

test('submits fictional details and lists the saved entry with a timestamp', async ({ page, demoUrl }) => {
  await page.goto(demoUrl);
  await page.getByRole('button', { name: 'Start' }).click();

  await page.getByLabel('First name').fill('Example');
  await page.getByLabel('Last name').fill('Person');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Address line 1').fill('10 Example Road');
  await page.getByLabel('Town or city').fill('Test Town');
  await page.getByLabel('Postcode').fill('SW1A 1AA');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('textbox', { name: 'What is your email address?' }).fill('example@example.com');
  await page.getByRole('button', { name: 'Continue' }).click();

  const telephone = page.getByRole('textbox', { name: /What is your telephone number/ });
  await expect(telephone).toHaveAttribute('type', 'tel');
  await expect(telephone).toHaveAttribute('autocomplete', 'tel');
  await telephone.fill('invalid');
  await page.getByRole('button', { name: 'Continue' }).click();
  const summary = page.locator('.govuk-error-summary');
  await expect(summary.getByRole('heading', { name: 'There is a problem' })).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(telephone).toHaveValue('invalid');
  await summary.getByRole('link', { name: 'Enter a telephone number in the correct format' }).click();
  await expect(telephone).toBeFocused();
  await telephone.fill('07700 900123');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { name: 'Check your answers' })).toBeVisible();
  await expect(page.getByText('Example Person', { exact: true })).toBeVisible();
  await expect(page.getByText(/10 Example Road/)).toBeVisible();
  await expect(page.getByText('example@example.com', { exact: true })).toBeVisible();
  await expect(page.getByText('07700 900123', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Change telephone number' }).click();
  await expect(telephone).toHaveValue('07700 900123');
  await telephone.fill('+44 (7700) 900456');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('+44 (7700) 900456', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Submit details' }).click();

  await expect(page.getByRole('heading', { name: 'Details submitted' })).toBeVisible();
  await expect(page.getByText(/Submission number \d+/)).toBeVisible();
  await page.getByRole('link', { name: 'View submissions' }).click();

  const entry = page.getByRole('row').filter({ hasText: 'Example Person' });
  await expect(entry).toContainText('example@example.com');
  await expect(entry).toContainText('SW1A 1AA');
  await expect(entry).toContainText('+44 (7700) 900456');
  await expect(entry.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}T.*Z$/);
});
