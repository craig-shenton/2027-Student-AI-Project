import { randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createApp } from '../app/app.js';
import { openDatabase } from '../app/database.js';

const revision = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
const marker = revision + '-' + randomUUID();
const directory = mkdtempSync(join(tmpdir(), 'demo-inspection-'));
const database = openDatabase(join(directory, 'inspection.sqlite'));
const app = createApp(database);
app.get('/__review', (_request, response) => response.type('text').send(marker));
const server = app.listen(3107, '127.0.0.1', () => {
  console.log('Review http://127.0.0.1:3107/ from', process.cwd(), marker);
});
process.on('exit', () => {
  database.close();
  rmSync(directory, { recursive: true, force: true });
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close());
}
