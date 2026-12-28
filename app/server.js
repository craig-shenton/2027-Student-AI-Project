import { fileURLToPath } from 'node:url';

import { createApp } from './app.js';
import { openDatabase } from './database.js';

const databasePath = process.env.DATABASE_PATH
  ?? fileURLToPath(new URL('../data/submissions.sqlite', import.meta.url));
const app = createApp(openDatabase(databasePath));

const port = Number(process.env.PORT ?? 3000);

const server = app.listen(port, '127.0.0.1', () => {
  console.log(`Submission demo is running at http://127.0.0.1:${server.address().port}`);
});
