import {generateId} from '../utils/generateId';
import {buildDedupeKey} from '../utils/dedupe';
import {
  PaymentAppId,
  Transaction,
  TransactionSource,
  TransactionType,
} from '../types/transaction.types';
import {
  getTransactionsStore,
  setTransactionsStore,
} from './storage';

export const listTransactions = (params?: {
  from?: number;
  to?: number;
}): Transaction[] => {
  const from = params?.from ?? 0;
  const to = params?.to ?? Date.now() + 86400000;
  return getTransactionsStore()
    .filter((item: Transaction) => item.timestamp >= from && item.timestamp <= to)
    .sort((a: Transaction, b: Transaction) => b.timestamp - a.timestamp);
};

export const getTransactionByDedupe = (dedupeKey: string): Transaction | null => {
  const match = getTransactionsStore().find(
    (item: Transaction) => item.dedupeKey === dedupeKey,
  );
  return match ?? null;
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
  setTransactionsStore([tx, ...getTransactionsStore()]);
  return tx;
};

export const deleteTransaction = (id: string): void => {
  setTransactionsStore(
    getTransactionsStore().filter((item: Transaction) => item.id !== id),
  );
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