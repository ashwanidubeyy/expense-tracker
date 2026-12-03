export const rupeesToPaise = (rupees: number): number =>
  Math.round(rupees * 100);

export const paiseToRupees = (paise: number): number => paise / 100;

export const formatInr = (paise: number): string => {
  const amount = paiseToRupees(paise);
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

export const parseAmountInput = (text: string): number | null => {
  const cleaned = text.replace(/,/g, '').trim();
  if (!cleaned) {
    return null;
  }
  const value = Number(cleaned);
  if (Number.isNaN(value) || value < 0) {
    return null;
  }
  return rupeesToPaise(value);
};