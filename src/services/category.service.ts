import {COLORS} from '../theme/colors';
import {Category} from '../types/category.types';
import {generateId} from '../utils/generateId';
import {getCategoriesStore, setCategoriesStore} from './storage';

export const listCategories = (): Category[] => getCategoriesStore();

export const createCustomCategory = (name: string): Category => {
  const category: Category = {
    id: generateId(),
    name: name.trim(),
    color: COLORS.ACCENT,
    isBuiltIn: false,
    createdAt: Date.now(),
  };
  setCategoriesStore([...getCategoriesStore(), category]);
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