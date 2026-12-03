import AsyncStorage from '@react-native-async-storage/async-storage';
import {BUILT_IN_CATEGORIES} from '../constants/categories';
import {Category} from '../types/category.types';
import {CaptureDraft} from '../types/transaction.types';
import {Transaction} from '../types/transaction.types';

const KEYS = {
  transactions: '@expense_tracker/v1/transactions',
  categories: '@expense_tracker/v1/categories',
  drafts: '@expense_tracker/v1/drafts',
  settings: '@expense_tracker/v1/settings',
} as const;

type LedgerStore = {
  transactions: Transaction[];
  categories: Category[];
  drafts: CaptureDraft[];
  settings: Record<string, string>;
};

const seedCategories = (): Category[] => {
  const now = Date.now();
  return BUILT_IN_CATEGORIES.map(
    (item: {id: string; nameKey: string; color: string; isBuiltIn: boolean}) => ({
      id: item.id,
      name: item.nameKey,
      color: item.color,
      isBuiltIn: item.isBuiltIn,
      createdAt: now,
    }),
  );
};

const emptyStore = (): LedgerStore => ({
  transactions: [],
  categories: seedCategories(),
  drafts: [],
  settings: {},
});

let cache: LedgerStore = emptyStore();
let initialized = false;

const parseJson = <T>(raw: string | null, fallback: T): T => {
  if (!raw) {
    return fallback;
  }
  return JSON.parse(raw) as T;
};

const persistStore = (): void => {
  const snapshot = {
    transactions: JSON.stringify(cache.transactions),
    categories: JSON.stringify(cache.categories),
    drafts: JSON.stringify(cache.drafts),
    settings: JSON.stringify(cache.settings),
  };
  AsyncStorage.multiSet([
    [KEYS.transactions, snapshot.transactions],
    [KEYS.categories, snapshot.categories],
    [KEYS.drafts, snapshot.drafts],
    [KEYS.settings, snapshot.settings],
  ]).catch(() => undefined);
};

export const initStorage = async (): Promise<void> => {
  const entries = await AsyncStorage.multiGet([
    KEYS.transactions,
    KEYS.categories,
    KEYS.drafts,
    KEYS.settings,
  ]);
  const map = Object.fromEntries(entries);
  cache = {
    transactions: parseJson<Transaction[]>(map[KEYS.transactions] ?? null, []),
    categories: parseJson<Category[]>(map[KEYS.categories] ?? null, []),
    drafts: parseJson<CaptureDraft[]>(map[KEYS.drafts] ?? null, []),
    settings: parseJson<Record<string, string>>(map[KEYS.settings] ?? null, {}),
  };
  if (cache.categories.length === 0) {
    cache.categories = seedCategories();
    persistStore();
  }
  initialized = true;
};

export const isStorageReady = (): boolean => initialized;

export const getTransactionsStore = (): Transaction[] => cache.transactions;

export const setTransactionsStore = (items: Transaction[]): void => {
  cache.transactions = items;
  persistStore();
};

export const getDraftsStore = (): CaptureDraft[] =>
  [...cache.drafts].sort(
    (a: CaptureDraft, b: CaptureDraft) => b.createdAt - a.createdAt,
  );

export const setDraftsStore = (items: CaptureDraft[]): void => {
  cache.drafts = items;
  persistStore();
};

export const getCategoriesStore = (): Category[] =>
  [...cache.categories].sort((a: Category, b: Category) => {
    if (a.isBuiltIn !== b.isBuiltIn) {
      return a.isBuiltIn ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

export const setCategoriesStore = (items: Category[]): void => {
  cache.categories = items;
  persistStore();
};

export const getSettingsStore = (): Record<string, string> => ({
  ...cache.settings,
});

export const setSettingsStore = (settings: Record<string, string>): void => {
  cache.settings = settings;
  persistStore();
};

export const getSettingValue = (key: string): string | null =>
  cache.settings[key] ?? null;

export const upsertSettingValue = (key: string, value: string): void => {
  cache.settings = {...cache.settings, [key]: value};
  persistStore();
};