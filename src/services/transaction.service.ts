import {getDatabase} from './database';
import {generateId} from '../utils/generateId';
import {buildDedupeKey} from '../utils/dedupe';
import {
  PaymentAppId,
  Transaction,
  TransactionSource,
  TransactionType,
} from '../types/transaction.types';

type TransactionRow = {
  id: string;
  type: string;
  amount_paise: number;
  currency: string;
  timestamp: number;
  merchant: string;
  category_id: string;
  source: string;
  payment_app: string;
  notes: string;
  dedupe_key: string;
  created_at: number;
  updated_at: number;
};

const mapRow = (row: TransactionRow): Transaction => ({
  id: row.id,
  type: row.type as TransactionType,
  amountPaise: row.amount_paise,
  currency: row.currency,
  timestamp: row.timestamp,
  merchant: row.merchant,
  categoryId: row.category_id,
  source: row.source as TransactionSource,
  paymentApp: row.payment_app as PaymentAppId,
  notes: row.notes,
  dedupeKey: row.dedupe_key,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const listTransactions = (params?: {
  from?: number;
  to?: number;
}): Transaction[] => {
  const db = getDatabase();
  let sql =
    'SELECT * FROM transactions WHERE timestamp >= ? AND timestamp <= ? ORDER BY timestamp DESC;';
  const from = params?.from ?? 0;
  const to = params?.to ?? Date.now() + 86400000;
  const result = db.executeSync(sql, [from, to]);
  const rows = (result?.rows ?? []) as TransactionRow[];
  return rows.map((row: TransactionRow) => mapRow(row));
};

export const getTransactionByDedupe = (dedupeKey: string): Transaction | null => {
  const db = getDatabase();
  const result = db.executeSync(
    'SELECT * FROM transactions WHERE dedupe_key = ? LIMIT 1;',
    [dedupeKey],
  );
  const row = result?.rows?.[0] as TransactionRow | undefined;
  return row ? mapRow(row) : null;
};

export const insertTransaction = (input: {
  type: TransactionType;
  amountPaise: number;
  timestamp: number;
  merchant: string;
  categoryId: string;
  source: TransactionSource;
  paymentApp: PaymentAppId;
  notes?: string;
}): Transaction | null => {
  const now = Date.now();
  const dedupeKey = buildDedupeKey({
    amountPaise: input.amountPaise,
    timestamp: input.timestamp,
    merchant: input.merchant,
    paymentApp: input.paymentApp,
    type: input.type,
  });
  if (getTransactionByDedupe(dedupeKey)) {
    return null;
  }
  const tx: Transaction = {
    id: generateId(),
    type: input.type,
    amountPaise: input.amountPaise,
    currency: 'INR',
    timestamp: input.timestamp,
    merchant: input.merchant,
    categoryId: input.categoryId,
    source: input.source,
    paymentApp: input.paymentApp,
    notes: input.notes ?? '',
    dedupeKey,
    createdAt: now,
    updatedAt: now,
  };
  const db = getDatabase();
  db.executeSync(
    `INSERT INTO transactions (
      id, type, amount_paise, currency, timestamp, merchant, category_id,
      source, payment_app, notes, dedupe_key, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      tx.id,
      tx.type,
      tx.amountPaise,
      tx.currency,
      tx.timestamp,
      tx.merchant,
      tx.categoryId,
      tx.source,
      tx.paymentApp,
      tx.notes,
      tx.dedupeKey,
      tx.createdAt,
      tx.updatedAt,
    ],
  );
  return tx;
};

export const deleteTransaction = (id: string): void => {
  const db = getDatabase();
  db.executeSync('DELETE FROM transactions WHERE id = ?;', [id]);
};

export const getMonthSummary = (monthStart: number, monthEnd: number) => {
  const items = listTransactions({from: monthStart, to: monthEnd});
  let debitPaise = 0;
  let creditPaise = 0;
  items.forEach((item: Transaction) => {
    if (item.type === 'debit') {
      debitPaise += item.amountPaise;
    } else {
      creditPaise += item.amountPaise;
    }
  });
  return {debitPaise, creditPaise, netPaise: creditPaise - debitPaise, items};
};

export const getCategoryTotals = (from: number, to: number) => {
  const items = listTransactions({from, to}).filter(
    (item: Transaction) => item.type === 'debit',
  );
  const map: Record<string, number> = {};
  items.forEach((item: Transaction) => {
    map[item.categoryId] = (map[item.categoryId] ?? 0) + item.amountPaise;
  });
  return map;
};