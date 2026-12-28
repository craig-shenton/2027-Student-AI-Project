import { expect } from '@playwright/test';

import { reachTelephonePage, test } from './demo.js';

test('submits fictional details and lists the saved entry with a timestamp', async ({ page, demoUrl }) => {
  await reachTelephonePage(page, demoUrl);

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
