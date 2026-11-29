/** Money is never a float: bigint minor units (grosze, cents) plus an ISO currency code. */
export type Money = { readonly minor: bigint; readonly currency: string };

export function money(minor: bigint, currency: string): Money {
  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new Error(`Invalid ISO currency code: ${currency}`);
  }
  return { minor, currency };
}

export function add(a: Money, b: Money): Money {
  if (a.currency !== b.currency) {
    throw new Error(`Currency mismatch: ${a.currency} vs ${b.currency}`);
  }
  return { minor: a.minor + b.minor, currency: a.currency };
}
