import {generateId} from '../utils/generateId';
import {buildDedupeKey} from '../utils/dedupe';
import {parsePaymentAlert} from '../utils/parsers';
import {
  CaptureDraft,
  TransactionSource,
} from '../types/transaction.types';
import {getDraftsStore, setDraftsStore} from './storage';
import {getTransactionByDedupe, insertTransaction} from './transaction.service';
import {getSetting, setSetting} from './settings.service';

export const listDrafts = (): CaptureDraft[] => getDraftsStore();

export const dismissDraft = (id: string): void => {
  setDraftsStore(getDraftsStore().filter((item: CaptureDraft) => item.id !== id));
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
  const duplicateDraft = getDraftsStore().find(
    (item: CaptureDraft) => item.dedupeKey === dedupeKey,
  );
  if (duplicateDraft) {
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
  setDraftsStore([draft, ...getDraftsStore()]);
  return draft;
};

export const approveDraft = (id: string, categoryId?: string): boolean => {
  const draft = getDraftsStore().find((item: CaptureDraft) => item.id === id);
  if (!draft) {
    return false;
  }
  const created = insertTransaction({
    type: draft.type,
    amountPaise: draft.amountPaise,
    timestamp: draft.timestamp,
    merchant: draft.merchant,
    categoryId: categoryId ?? draft.categoryId,
    source: draft.source,
    paymentApp: draft.paymentApp,
  });
  setDraftsStore(getDraftsStore().filter((item: CaptureDraft) => item.id !== id));
  return created !== null;
};

export const clearInbox = (): void => {
  setDraftsStore([]);
};

export const setAutoAdd = (enabled: boolean): void => {
  setSetting('auto_add', enabled ? 'true' : 'false');
};