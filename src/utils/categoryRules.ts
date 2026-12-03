const MERCHANT_RULES: Array<{pattern: string; categoryId: string}> = [
  {pattern: 'swiggy', categoryId: 'cat_food'},
  {pattern: 'zomato', categoryId: 'cat_food'},
  {pattern: 'dominos', categoryId: 'cat_food'},
  {pattern: 'mcdonald', categoryId: 'cat_food'},
  {pattern: 'netflix', categoryId: 'cat_entertainment'},
  {pattern: 'spotify', categoryId: 'cat_entertainment'},
  {pattern: 'prime video', categoryId: 'cat_entertainment'},
  {pattern: 'bookmyshow', categoryId: 'cat_entertainment'},
  {pattern: 'amazon', categoryId: 'cat_shopping'},
  {pattern: 'flipkart', categoryId: 'cat_shopping'},
  {pattern: 'myntra', categoryId: 'cat_shopping'},
  {pattern: 'uber', categoryId: 'cat_transport'},
  {pattern: 'ola', categoryId: 'cat_transport'},
  {pattern: 'rapido', categoryId: 'cat_transport'},
  {pattern: 'irctc', categoryId: 'cat_transport'},
  {pattern: 'electricity', categoryId: 'cat_bills'},
  {pattern: 'recharge', categoryId: 'cat_bills'},
  {pattern: 'hospital', categoryId: 'cat_health'},
  {pattern: 'pharmacy', categoryId: 'cat_health'},
  {pattern: 'apollo', categoryId: 'cat_health'},
];

export const suggestCategoryId = (
  merchant: string,
  customRules: Array<{pattern: string; categoryId: string}> = [],
): string => {
  const haystack = merchant.toLowerCase();
  const ordered = [...customRules, ...MERCHANT_RULES];
  const match = ordered.find((rule: {pattern: string}) =>
    haystack.includes(rule.pattern.toLowerCase()),
  );
  return match?.categoryId ?? 'cat_other';
};