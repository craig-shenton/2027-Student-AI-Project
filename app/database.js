import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openDatabase(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });

  const database = new DatabaseSync(path);
  database.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY,
      reference TEXT NOT NULL UNIQUE,
      name TEXT,
      address TEXT,
      email TEXT,
      telephone TEXT,
      details TEXT,
      submitted_at TEXT
    )
  `);
  const columns = database.prepare('PRAGMA table_info(submissions)').all();
  if (!columns.some(({ name }) => name === 'details')) {
    database.exec('ALTER TABLE submissions ADD COLUMN details TEXT');
  }
  if (!columns.some(({ name }) => name === 'telephone')) {
    database.exec('ALTER TABLE submissions ADD COLUMN telephone TEXT');
  }
  return database;
}
