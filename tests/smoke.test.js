import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';

import { createApp } from '../app/app.js';
import { openDatabase } from '../app/database.js';

test('the introduction page renders with the GOV.UK stylesheet', async (t) => {
  const database = openDatabase(':memory:');
  const server = createApp(database).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    database.close();
  });

  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const page = await fetch(baseUrl);
  assert.equal(page.status, 200);

  const html = await page.text();
  assert.match(html, /<html[^>]*class="govuk-template"/);
  assert.match(html, /<h1[^>]*>Submit your details<\/h1>/);

  assert.match(html, /<header[\s\S]*?<a href="\/"[^>]*>\s*DEMO\s*<\/a>[\s\S]*?<\/header>/);
  assert.doesNotMatch(html, /govuk-header__logo|govuk-footer__copyright-logo|govuk-footer__crown|Crown copyright|govuk-icon|favicon\./i);

  assert.match(html, /<footer[\s\S]*govuk-footer__licence-logo[\s\S]*Open Government Licence v3\.0[\s\S]*<\/footer>/);

  assert.match(html, /<nav[\s\S]*?<a[^>]* href="\/submissions"[^>]*>\s*Submissions\s*<\/a>/);
  const submissions = await fetch(new URL('/submissions', baseUrl));
  assert.equal(submissions.status, 200);
  assert.match(await submissions.text(), /href="\/submissions"[^>]*aria-current="page"/);

  const stylesheetLink = html.match(/<link rel="stylesheet" href="([^"]+)">/);
  assert.ok(stylesheetLink, 'the page links to a stylesheet');
  const stylesheet = await fetch(new URL(stylesheetLink[1], baseUrl));
  assert.equal(stylesheet.status, 200);
  assert.match(stylesheet.headers.get('content-type'), /^text\/css/);
  assert.match(await stylesheet.text(), /\.govuk-heading-xl/);
});
