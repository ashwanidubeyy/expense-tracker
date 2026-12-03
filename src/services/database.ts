import {open, type DB} from '@op-engineering/op-sqlite';
import {BUILT_IN_CATEGORIES} from '../constants/categories';

let database: DB | null = null;

export const getDatabase = (): DB => {
  if (!database) {
    database = open({name: 'expense_tracker_offline.db'});
  }
  return database;
};

export const initDatabase = (): void => {
  const db = getDatabase();
  db.executeSync(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      color TEXT NOT NULL,
      is_built_in INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  db.executeSync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL,
      amount_paise INTEGER NOT NULL,
      currency TEXT NOT NULL,
      timestamp INTEGER NOT NULL,
      merchant TEXT NOT NULL,
      category_id TEXT NOT NULL,
      source TEXT NOT NULL,
      payment_app TEXT NOT NULL,
      notes TEXT NOT NULL,
      dedupe_key TEXT NOT NULL UNIQUE,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `);
  db.executeSync(`
    CREATE TABLE IF NOT EXISTS capture_drafts (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL,
      amount_paise INTEGER NOT NULL,
      timestamp INTEGER NOT NULL,
      merchant TEXT NOT NULL,
      category_id TEXT NOT NULL,
      payment_app TEXT NOT NULL,
      source TEXT NOT NULL,
      confidence REAL NOT NULL,
      raw_preview TEXT NOT NULL,
      dedupe_key TEXT NOT NULL UNIQUE,
      created_at INTEGER NOT NULL
    );
  `);
  db.executeSync(`
    CREATE TABLE IF NOT EXISTS merchant_rules (
      id TEXT PRIMARY KEY NOT NULL,
      pattern TEXT NOT NULL,
      category_id TEXT NOT NULL,
      priority INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  db.executeSync(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );
  `);
  const countRow = db.executeSync('SELECT COUNT(*) as c FROM categories;');
  const count = Number(countRow?.rows?.[0]?.c ?? 0);
  if (count === 0) {
    const now = Date.now();
    BUILT_IN_CATEGORIES.forEach((category: {id: string; nameKey: string; color: string; isBuiltIn: boolean}) => {
      db.executeSync(
        'INSERT INTO categories (id, name, color, is_built_in, created_at) VALUES (?, ?, ?, ?, ?);',
        [category.id, category.nameKey, category.color, category.isBuiltIn ? 1 : 0, now],
      );
    });
  }
};