export type TransactionType = 'debit' | 'credit';

export type TransactionSource =
  | 'notification'
  | 'manual'
  | 'paste'
  | 'sms'
  | 'import';

export type PaymentAppId =
  | 'gpay'
  | 'paytm'
  | 'phonepe'
  | 'cred'
  | 'other'
  | 'cash';

export type Transaction = {
  id: string;
  type: TransactionType;
  amountPaise: number;
  currency: string;
  timestamp: number;
  merchant: string;
  categoryId: string;
  source: TransactionSource;
  paymentApp: PaymentAppId;
  notes: string;
  dedupeKey: string;
  createdAt: number;
  updatedAt: number;
};

export type CaptureDraft = {
  id: string;
  type: TransactionType;
  amountPaise: number;
  timestamp: number;
  merchant: string;
  categoryId: string;
  paymentApp: PaymentAppId;
  source: TransactionSource;
  confidence: number;
  rawPreview: string;
  dedupeKey: string;
  createdAt: number;
};