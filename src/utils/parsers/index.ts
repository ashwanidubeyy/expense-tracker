import {PAYMENT_APP_PACKAGES} from '../../constants/paymentApps';
import {PaymentAppId, TransactionType} from '../../types/transaction.types';
import {suggestCategoryId} from '../categoryRules';
import {rupeesToPaise} from '../currency';

export type ParsedAlert = {
  type: TransactionType;
  amountPaise: number;
  merchant: string;
  paymentApp: PaymentAppId;
  categoryId: string;
  confidence: number;
  timestamp: number;
};

const AMOUNT_REGEX =
  /(?:Rs\.?|INR|₹)\s*([\d,]+(?:\.\d{1,2})?)/i;

const parseAmountFromText = (text: string): number | null => {
  const match = text.match(AMOUNT_REGEX);
  if (!match?.[1]) {
    return null;
  }
  const raw = match[1].replace(/,/g, '');
  const value = Number(raw);
  if (Number.isNaN(value)) {
    return null;
  }
  return rupeesToPaise(value);
};

const detectType = (text: string): TransactionType => {
  const lower = text.toLowerCase();
  if (
    lower.includes('credited') ||
    lower.includes('received') ||
    lower.includes('credit of')
  ) {
    return 'credit';
  }
  return 'debit';
};

const detectPaymentApp = (
  packageName: string | undefined,
  text: string,
): PaymentAppId => {
  if (packageName && PAYMENT_APP_PACKAGES[packageName]) {
    return PAYMENT_APP_PACKAGES[packageName] as PaymentAppId;
  }
  const lower = text.toLowerCase();
  if (lower.includes('google pay') || lower.includes('gpay')) {
    return 'gpay';
  }
  if (lower.includes('paytm')) {
    return 'paytm';
  }
  if (lower.includes('phonepe')) {
    return 'phonepe';
  }
  if (lower.includes('cred')) {
    return 'cred';
  }
  return 'other';
};

const extractMerchant = (text: string, paymentApp: PaymentAppId): string => {
  const toMatch = text.match(/(?:to|at|paid to|sent to)\s+([A-Za-z0-9 .&'-]{2,48})/i);
  if (toMatch?.[1]) {
    return toMatch[1].trim();
  }
  const fromMatch = text.match(/(?:from)\s+([A-Za-z0-9 .&'-]{2,48})/i);
  if (fromMatch?.[1]) {
    return fromMatch[1].trim();
  }
  if (paymentApp !== 'other') {
    return paymentApp.toUpperCase();
  }
  const firstLine = text.split('\n')[0]?.trim();
  return firstLine?.slice(0, 48) ?? 'Unknown';
};

export const parsePaymentAlert = (
  text: string,
  packageName?: string,
  postedAt?: number,
): ParsedAlert | null => {
  const trimmed = text?.trim();
  if (!trimmed || trimmed.length < 8) {
    return null;
  }
  const amountPaise = parseAmountFromText(trimmed);
  if (amountPaise === null || amountPaise <= 0) {
    return null;
  }
  const type = detectType(trimmed);
  const paymentApp = detectPaymentApp(packageName, trimmed);
  const merchant = extractMerchant(trimmed, paymentApp);
  const categoryId = suggestCategoryId(merchant);
  let confidence = 0.7;
  if (merchant !== 'Unknown' && merchant.length > 2) {
    confidence = 0.85;
  }
  if (paymentApp !== 'other') {
    confidence = Math.min(0.95, confidence + 0.1);
  }
  return {
    type,
    amountPaise,
    merchant,
    paymentApp,
    categoryId,
    confidence,
    timestamp: postedAt ?? Date.now(),
  };
};