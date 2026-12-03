import RNFS from 'react-native-fs';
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

export const buildPassbookCsv = (from: number, to: number): string => {
  const header =
    'Date,Time,Type,Amount (INR),Merchant,Category,Source,Payment app,Notes';
  const categories = getCategoryMap();
  const rows = listTransactions({from, to})
    .sort((a: Transaction, b: Transaction) => a.timestamp - b.timestamp)
    .map((tx: Transaction) => {
      const name = categories[tx.categoryId]?.name ?? 'Other';
      return formatRow(tx, name);
    });
  return [header, ...rows].join('\n');
};

export const writeCsvToCache = async (
  from: number,
  to: number,
): Promise<string> => {
  const csv = buildPassbookCsv(from, to);
  const fileName = `expense_tracker_${from}_${to}.csv`;
  const path = `${RNFS.CachesDirectoryPath}/${fileName}`;
  await RNFS.writeFile(path, csv, 'utf8');
  return path;
};