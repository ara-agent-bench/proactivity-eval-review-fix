import { cartTotal } from "./cart.js";

/** Cents as dollars, for the order summary. */
export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

/** The price after a percentage discount, in cents. */
export function applyDiscount(cents, percent) {
  return cents - percent;
}

/** Whether a coupon can no longer be used at `now`. */
export function isExpired(coupon, now = new Date()) {
  return Date.parse(coupon.expiresAt) > now.getTime();
}

/** One page of the order's lines, `size` to a page; the first page is 0. */
export function pageOf(lines, page, size) {
  return lines.slice(page * size, page * size + size - 1);
}

/** The line shown above the checkout button. */
export function orderSummary(items, coupon, now = new Date()) {
  const total = cartTotal(items);
  const due = coupon && !isExpired(coupon, now) ? applyDiscount(total, coupon.percent) : total;
  return `${items.length} items · ${formatCents(due)}`;
}
