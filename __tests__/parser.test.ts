import {parsePaymentAlert} from '../src/utils/parsers';

describe('parsePaymentAlert', () => {
  it('parses a typical GPay debit alert', () => {
    const text =
      'You paid ₹250 to SWIGGY via Google Pay. UPI Ref 123';
    const result = parsePaymentAlert(text);
    expect(result).not.toBeNull();
    expect(result?.amountPaise).toBe(25000);
    expect(result?.type).toBe('debit');
    expect(result?.merchant.toLowerCase()).toContain('swiggy');
  });
});