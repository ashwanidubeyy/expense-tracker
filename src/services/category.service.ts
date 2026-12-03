import {COLORS} from '../theme/colors';
import {Category} from '../types/category.types';
import {generateId} from '../utils/generateId';
import {getDatabase} from './database';

type CategoryRow = {
  id: string;
  name: string;
  color: string;
  is_built_in: number;
  created_at: number;
};

const mapRow = (row: CategoryRow): Category => ({
  id: row.id,
  name: row.name,
  color: row.color,
  isBuiltIn: row.is_built_in === 1,
  createdAt: row.created_at,
});

export const listCategories = (): Category[] => {
  const db = getDatabase();
  const result = db.executeSync(
    'SELECT * FROM categories ORDER BY is_built_in DESC, name ASC;',
  );
  const rows = (result?.rows ?? []) as CategoryRow[];
  return rows.map((row: CategoryRow) => mapRow(row));
};

export const createCustomCategory = (name: string): Category => {
  const db = getDatabase();
  const category: Category = {
    id: generateId(),
    name: name.trim(),
    color: COLORS.ACCENT,
    isBuiltIn: false,
    createdAt: Date.now(),
  };
  db.executeSync(
    'INSERT INTO categories (id, name, color, is_built_in, created_at) VALUES (?, ?, ?, ?, ?);',
    [category.id, category.name, category.color, 0, category.createdAt],
  );
  return category;
};

export const getCategoryMap = (): Record<string, Category> => {
  const list = listCategories();
  const map: Record<string, Category> = {};
  list.forEach((cat: Category) => {
    map[cat.id] = cat;
  });
  return map;
};