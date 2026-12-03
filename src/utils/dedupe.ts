import {PaymentAppId, TransactionType} from '../types/transaction.types';

export const buildDedupeKey = (params: {
  amountPaise: number;
  timestamp: number;
  merchant: string;
  paymentApp: PaymentAppId;
  type: TransactionType;
}): string => {
  const bucket = Math.floor(params.timestamp / 60000);
  const merchant = params.merchant.trim().toLowerCase().slice(0, 64);
  return `${params.type}|${params.amountPaise}|${bucket}|${merchant}|${params.paymentApp}`;
};