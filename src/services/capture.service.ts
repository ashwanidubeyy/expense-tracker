import {generateId} from '../utils/generateId';
import {buildDedupeKey} from '../utils/dedupe';
import {parsePaymentAlert} from '../utils/parsers';
import {
  CaptureDraft,
  PaymentAppId,
  TransactionSource,
  TransactionType,
} from '../types/transaction.types';
import {getDatabase} from './database';
import {getTransactionByDedupe} from './transaction.service';
import {getSetting, setSetting} from './settings.service';
import {insertTransaction} from './transaction.service';

type DraftRow = {
  id: string;
  type: string;
  amount_paise: number;
  timestamp: number;
  merchant: string;
  category_id: string;
  payment_app: string;
  source: string;
  confidence: number;
  raw_preview: string;
  dedupe_key: string;
  created_at: number;
};

const mapRow = (row: DraftRow): CaptureDraft => ({
  id: row.id,
  type: row.type as TransactionType,
  amountPaise: row.amount_paise,
  timestamp: row.timestamp,
  merchant: row.merchant,
  categoryId: row.category_id,
  paymentApp: row.payment_app as PaymentAppId,
  source: row.source as TransactionSource,
  confidence: row.confidence,
  rawPreview: row.raw_preview,
  dedupeKey: row.dedupe_key,
  createdAt: row.created_at,
});

export const listDrafts = (): CaptureDraft[] => {
  const db = getDatabase();
  const result = db.executeSync(
    'SELECT * FROM capture_drafts ORDER BY created_at DESC;',
  );
  const rows = (result?.rows ?? []) as DraftRow[];
  return rows.map((row: DraftRow) => mapRow(row));
};

export const dismissDraft = (id: string): void => {
  const db = getDatabase();
  db.executeSync('DELETE FROM capture_drafts WHERE id = ?;', [id]);
};

export const enqueueFromAlert = (params: {
  text: string;
  packageName?: string;
  postedAt?: number;
  source: TransactionSource;
}): CaptureDraft | null => {
  const parsed = parsePaymentAlert(
    params.text,
    params.packageName,
    params.postedAt,
  );
  if (!parsed) {
    return null;
  }
  const dedupeKey = buildDedupeKey({
    amountPaise: parsed.amountPaise,
    timestamp: parsed.timestamp,
    merchant: parsed.merchant,
    paymentApp: parsed.paymentApp,
    type: parsed.type,
  });
  if (getTransactionByDedupe(dedupeKey)) {
    return null;
  }
  const db = getDatabase();
  const existingDraft = db.executeSync(
    'SELECT id FROM capture_drafts WHERE dedupe_key = ? LIMIT 1;',
    [dedupeKey],
  );
  if (existingDraft?.rows?.[0]) {
    return null;
  }
  const preview = params.text.slice(0, 120);
  const autoAdd = getSetting('auto_add') === 'true';
  if (autoAdd && parsed.confidence >= 0.85) {
    insertTransaction({
      type: parsed.type,
      amountPaise: parsed.amountPaise,
      timestamp: parsed.timestamp,
      merchant: parsed.merchant,
      categoryId: parsed.categoryId,
      source: params.source,
      paymentApp: parsed.paymentApp,
    });
    return null;
  }
  const draft: CaptureDraft = {
    id: generateId(),
    type: parsed.type,
    amountPaise: parsed.amountPaise,
    timestamp: parsed.timestamp,
    merchant: parsed.merchant,
    categoryId: parsed.categoryId,
    paymentApp: parsed.paymentApp,
    source: params.source,
    confidence: parsed.confidence,
    rawPreview: preview,
    dedupeKey,
    createdAt: Date.now(),
  };
  db.executeSync(
    `INSERT INTO capture_drafts (
      id, type, amount_paise, timestamp, merchant, category_id, payment_app,
      source, confidence, raw_preview, dedupe_key, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [
      draft.id,
      draft.type,
      draft.amountPaise,
      draft.timestamp,
      draft.merchant,
      draft.categoryId,
      draft.paymentApp,
      draft.source,
      draft.confidence,
      draft.rawPreview,
      draft.dedupeKey,
      draft.createdAt,
    ],
  );
  return draft;
};

export const approveDraft = (id: string, categoryId?: string): boolean => {
  const db = getDatabase();
  const result = db.executeSync('SELECT * FROM capture_drafts WHERE id = ?;', [id]);
  const row = result?.rows?.[0] as DraftRow | undefined;
  if (!row) {
    return false;
  }
  const created = insertTransaction({
    type: row.type as TransactionType,
    amountPaise: row.amount_paise,
    timestamp: row.timestamp,
    merchant: row.merchant,
    categoryId: categoryId ?? row.category_id,
    source: row.source as TransactionSource,
    paymentApp: row.payment_app as PaymentAppId,
  });
  db.executeSync('DELETE FROM capture_drafts WHERE id = ?;', [id]);
  return created !== null;
};

export const clearInbox = (): void => {
  const db = getDatabase();
  db.executeSync('DELETE FROM capture_drafts;');
};

export const setAutoAdd = (enabled: boolean): void => {
  setSetting('auto_add', enabled ? 'true' : 'false');
};