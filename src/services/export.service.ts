import RNFS from 'react-native-fs';
import {Platform} from 'react-native';
import {listTransactions} from './transaction.service';
import {getCategoryMap} from './category.service';
import {PAYMENT_APP_LABELS} from '../constants/paymentApps';
import {Transaction} from '../types/transaction.types';
import {paiseToRupees} from '../utils/currency';

const escapeCsv = (value: string): string => {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
};

const formatRow = (tx: Transaction, categoryName: string): string => {
  const date = new Date(tx.timestamp);
  const dateStr = date.toLocaleDateString('en-IN');
  const timeStr = date.toLocaleTimeString('en-IN', {hour12: true});
  const amount = paiseToRupees(tx.amountPaise).toFixed(2);
  const type = tx.type === 'debit' ? 'Debit' : 'Credit';
  const app = PAYMENT_APP_LABELS[tx.paymentApp] ?? tx.paymentApp;
  return [
    dateStr,
    timeStr,
    type,
    amount,
    escapeCsv(tx.merchant),
    escapeCsv(categoryName),
    tx.source,
    app,
    escapeCsv(tx.notes),
  ].join(',');
};

export const normalizeRangeEnd = (to: number): number => {
  const end = new Date(to);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
};

export const buildPassbookCsv = (from: number, to: number): string => {
  const header =
    'Date,Time,Type,Amount (INR),Merchant,Category,Source,Payment app,Notes';
  const categories = getCategoryMap();
  const rangeEnd = normalizeRangeEnd(to);
  const rows = listTransactions({from, to: rangeEnd})
    .sort((a: Transaction, b: Transaction) => a.timestamp - b.timestamp)
    .map((tx: Transaction) => {
      const name = categories[tx.categoryId]?.name ?? 'Other';
      return formatRow(tx, name);
    });
  return [header, ...rows].join('\n');
};

export const exportPassbook = async (
  from: number,
  to: number,
): Promise<{csv: string; fileUrl?: string; rowCount: number}> => {
  const rangeEnd = normalizeRangeEnd(to);
  const csv = buildPassbookCsv(from, to);
  const rowCount = listTransactions({from, to: rangeEnd}).length;
  const fileName = `expense_tracker_export.csv`;
  const path = `${RNFS.CachesDirectoryPath}/${fileName}`;
  await RNFS.writeFile(path, csv, 'utf8');
  const fileUrl =
    Platform.OS === 'android' ? `file://${path}` : path;
  return {csv, fileUrl, rowCount};
};