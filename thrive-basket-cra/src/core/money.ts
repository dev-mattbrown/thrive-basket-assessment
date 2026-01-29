// Money utilities: conversions and formatting
export type Cents = number;

export const dollarsToCents = (dollars: number): Cents => Math.round(dollars * 100);

export const centsToDollars = (cents: Cents): number => cents / 100;

// Format cents as "$12.34"
export const formatUSD = (cents: Cents): string => `$${(cents / 100).toFixed(2)}`;
