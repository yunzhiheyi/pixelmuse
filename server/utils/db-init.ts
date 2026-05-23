import Database from 'better-sqlite3'

export function ensureDatabase() {
  const sqlite = new Database('pixelmuse.db')
  sqlite.pragma('journal_mode = WAL')

  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT DEFAULT '设计师',
      credits INTEGER NOT NULL DEFAULT 500,
      trial_expires_at INTEGER,
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      type TEXT NOT NULL CHECK(type IN ('text-to-image', 'image-to-image')),
      prompt TEXT NOT NULL,
      size TEXT NOT NULL DEFAULT '1024x1024',
      quality TEXT NOT NULL DEFAULT 'auto',
      file_path TEXT NOT NULL,
      source_image_path TEXT,
      credits_cost INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );
  `)

  // Migration: add new columns to existing tables if they don't exist
  const userCols = sqlite.prepare("PRAGMA table_info(users)").all() as { name: string }[]
  const colNames = userCols.map((c) => c.name)

  if (!colNames.includes('credits')) {
    sqlite.exec('ALTER TABLE users ADD COLUMN credits INTEGER NOT NULL DEFAULT 500')
  }
  if (!colNames.includes('role')) {
    sqlite.exec("ALTER TABLE users ADD COLUMN role TEXT DEFAULT '设计师'")
  }
  if (!colNames.includes('trial_expires_at')) {
    sqlite.exec('ALTER TABLE users ADD COLUMN trial_expires_at INTEGER')
  }

  const imgCols = sqlite.prepare("PRAGMA table_info(images)").all() as { name: string }[]
  const imgColNames = imgCols.map((c) => c.name)

  if (!imgColNames.includes('credits_cost')) {
    sqlite.exec('ALTER TABLE images ADD COLUMN credits_cost INTEGER NOT NULL DEFAULT 0')
  }

  sqlite.close()
}
