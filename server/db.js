import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, 'data');
mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(process.env.DB_FILE || join(dataDir, 'neon.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    kind        TEXT NOT NULL,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL,
    company     TEXT,
    phone       TEXT,
    details     TEXT NOT NULL,   -- JSON with the kind-specific fields
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    company     TEXT,
    email       TEXT NOT NULL,   -- never returned by the public API
    message     TEXT NOT NULL,
    approved    INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export const insertEnquiry = db.prepare(
  `INSERT INTO enquiries (kind, name, email, company, phone, details)
   VALUES (?, ?, ?, ?, ?, ?)`
);
export const listEnquiries = db.prepare(
  `SELECT * FROM enquiries ORDER BY id DESC LIMIT 200`
);
export const insertReview = db.prepare(
  `INSERT INTO reviews (name, company, email, message) VALUES (?, ?, ?, ?)`
);
export const approvedReviews = db.prepare(
  `SELECT id, name, company, message, created_at
   FROM reviews WHERE approved = 1 ORDER BY id DESC LIMIT 12`
);
export const pendingReviews = db.prepare(
  `SELECT * FROM reviews WHERE approved = 0 ORDER BY id DESC LIMIT 200`
);
export const approveReview = db.prepare(
  `UPDATE reviews SET approved = 1 WHERE id = ?`
);

export default db;
