import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { createApp } from '../app/app.js';
import { openDatabase } from '../app/database.js';

test('a submission can be corrected, reviewed, saved once and read after a restart', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'submission-test-'));
  const path = join(directory, 'submissions.sqlite');
  let database;
  let server;
  let base;
  let cookie;

  async function startServer() {
    database = openDatabase(path);
    server = createApp(database).listen(0, '127.0.0.1');
    await once(server, 'listening');
    base = `http://127.0.0.1:${server.address().port}`;
  }

  async function stopServer() {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    database.close();
    server = undefined;
  }

  function request(route, fields) {
    const headers = cookie ? { cookie } : {};
    return fetch(base + route, {
      headers,
      redirect: 'manual',
      ...(fields && { method: 'POST', body: new URLSearchParams(fields) }),
    });
  }

  async function expectRedirect(route, fields, destination) {
    const response = await request(route, fields);
    assert.equal(response.status, 303);
    assert.equal(response.headers.get('location'), destination);
  }

  async function fillSubmission(name) {
    const start = await request('/start', {});
    assert.equal(start.headers.get('location'), '/name');
    cookie = start.headers.get('set-cookie').split(';')[0];
    await expectRedirect('/submit', {}, '/name');
    await expectRedirect('/name', { firstName: name, lastName: 'Person' }, '/address');
    const invalidAddress = await request('/address', { addressLine1: '10 Example Road', postcode: 'invalid' });
    assert.equal(invalidAddress.status, 400);
    const addressErrors = await invalidAddress.text();
    assert.match(addressErrors, /href="#town"/);
    assert.match(addressErrors, /href="#postcode"/);
    assert.match(addressErrors, /value="10 Example Road"/);
    await expectRedirect('/address', { addressLine1: '10 Example Road', town: 'Test Town', postcode: 'SW1A 1AA' }, '/email');
    const invalid = await request('/email', { email: 'invalid-address' });
    assert.equal(invalid.status, 400);
    const errors = await invalid.text();
    assert.match(errors, /govuk-error-summary/);
    assert.match(errors, /govuk-error-message/);
    assert.match(errors, /value="invalid-address"/);
    await expectRedirect('/email', { email: 'person@example.com' }, '/telephone');
    await expectRedirect('/submit', {}, '/telephone');
    await expectRedirect('/telephone', { telephone: '' }, '/review');
  }

  try {
    await startServer();
    await fillSubmission('Example');
    assert.match(await (await request('/submissions')).text(), /There are no submissions yet/);

    const review = await request('/review');
    assert.equal(review.status, 200);
    const answers = await review.text();
    assert.match(answers, /10 Example Road<br>Test Town/);
    assert.match(answers, /Not provided/);
    await expectRedirect('/name', { firstName: '<Updated>', lastName: 'Person' }, '/review');
    assert.match(await (await request('/review')).text(), /&lt;Updated&gt; Person/);

    await expectRedirect('/submit', {}, '/confirmation');
    await expectRedirect('/submit', {}, '/confirmation');
    assert.match(await (await request('/confirmation')).text(), /Submission number 1/);

    await fillSubmission('Second');
    await expectRedirect('/submit', {}, '/confirmation');

    await stopServer();
    await startServer();
    const listing = await request('/submissions');
    assert.equal(listing.status, 200);
    const html = await listing.text();
    assert.equal((html.match(/<time datetime="[^"]+Z">/g) ?? []).length, 2);
    assert.match(html, /&lt;Updated&gt; Person/);
    assert.match(html, /Second Person[\s\S]+&lt;Updated&gt; Person/);
  } finally {
    if (server?.listening) await stopServer();
    rmSync(directory, { recursive: true, force: true });
  }
});
