/**
 * SQLite database layer using better-sqlite3.
 *
 * Why SQLite over a JSON file?
 *   - ACID transactions (no partial writes / corruption)
 *   - Indexed queries — fast even with thousands of rows
 *   - Concurrent reads (multiple server processes can read simultaneously)
 *   - A real query language you can extend without rewriting data access code
 *
 * For local dev and small deployments this is all you need.
 * For a serverless host (Vercel, AWS Lambda) you'd swap this for a
 * hosted DB (e.g. Turso, Neon Postgres, PlanetScale) using the same
 * interface — only this file changes.
 */

import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, "app.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  _db = new Database(DB_PATH);

  // WAL mode: faster writes, non-blocking reads
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");

  _db.exec(`
    CREATE TABLE IF NOT EXISTS kpis (
      id              TEXT PRIMARY KEY,
      name            TEXT NOT NULL,
      definition      TEXT NOT NULL,
      owner           TEXT NOT NULL DEFAULT '',
      data_source     TEXT NOT NULL DEFAULT '',
      update_frequency TEXT NOT NULL DEFAULT 'Monthly',
      notes           TEXT NOT NULL DEFAULT '',
      created_at      TEXT NOT NULL,
      updated_at      TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS dictionary_terms (
      id          TEXT PRIMARY KEY,
      term        TEXT NOT NULL,
      definition  TEXT NOT NULL,
      domain      TEXT NOT NULL DEFAULT '',
      related_kpis TEXT NOT NULL DEFAULT '[]',
      notes       TEXT NOT NULL DEFAULT '',
      created_at  TEXT NOT NULL,
      updated_at  TEXT NOT NULL
    );
  `);

  return _db;
}
