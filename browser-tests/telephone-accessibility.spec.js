import AxeBuilder from '@axe-core/playwright';
import { expect } from '@playwright/test';

import { reachTelephonePage, test } from './demo.js';

async function checkAccessibility(page, state) {
  const { url, violations } = await new AxeBuilder({ page }).analyze();
  const findings = violations.map(({ id, nodes }) => ({
    rule: id,
    targets: nodes.map(({ target }) => target),
  }));

  console.log(`axe-core · ${state} · ${url} · ${findings.length} violation(s)`);
  for (const { rule, targets } of findings) {
    console.log(`  ${rule}: ${JSON.stringify(targets)}`);
  }
  await test.info().attach('axe-' + state, {
    body: JSON.stringify({ url, state, findings }, null, 2),
    contentType: 'application/json',
  });
  if (findings.length) {
    await test.info().attach(state, { body: await page.screenshot(), contentType: 'image/png' });
  }
  expect.soft(findings, `Accessibility violations on ${state} (${url})`).toEqual([]);
}

test('scans the telephone question and its validation error state', async ({ page, demoUrl }) => {
  await reachTelephonePage(page, demoUrl);
  await expect(page).toHaveURL(new URL('/telephone', demoUrl).href);
  await expect(page.getByRole('heading', { name: /What is your telephone number/ })).toBeVisible();

  if (process.env.A11Y_REMOVE_TELEPHONE_LABEL === '1') {
    await page.locator('label[for="telephone"]').evaluate((label) => label.remove());
  }
  await checkAccessibility(page, 'initial telephone question');

  await page.locator('#telephone').fill('invalid');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'There is a problem' })).toBeVisible();
  await expect(page.locator('#telephone')).toHaveValue('invalid');
  await checkAccessibility(page, 'invalid telephone response');
});
