// src/utils/money.js
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function toDollars(cents) {
  const dollars = cents / 100;
  return formatter.format(dollars);
}
