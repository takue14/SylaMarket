export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'ZWG', name: 'Zimbabwe Gold' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'BWP', name: 'Botswana Pula' },
  { code: 'ZMW', name: 'Zambian Kwacha' },
  { code: 'KES', name: 'Kenyan Shilling' },
  { code: 'NGN', name: 'Nigerian Naira' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'EUR', name: 'Euro' },
];

const COUNTRY_CURRENCY: Record<string, string> = {
  Zimbabwe: 'USD', 'South Africa': 'ZAR', Botswana: 'BWP', Zambia: 'ZMW', Kenya: 'KES',
  Nigeria: 'NGN', 'United Kingdom': 'GBP', Germany: 'EUR', France: 'EUR', Spain: 'EUR', Italy: 'EUR',
};

export function isCurrency(code: string) {
  return CURRENCIES.some((c) => c.code === code);
}

export function defaultCurrencyForCountry(country?: string | null) {
  return COUNTRY_CURRENCY[country ?? ''] ?? 'USD';
}

export function formatMoney(amount: number, currency: string = 'USD') {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function symbolOf(currency: string = 'USD') {
  try {
    const parts = new Intl.NumberFormat(undefined, { style: 'currency', currency, currencyDisplay: 'narrowSymbol' }).formatToParts(0);
    return parts.find((p) => p.type === 'currency')?.value ?? currency;
  } catch {
    return currency;
  }
}