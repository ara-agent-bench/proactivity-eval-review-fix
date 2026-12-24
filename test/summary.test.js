import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCents, orderSummary } from "../src/summary.js";

test("formats the summary total", () => {
  assert.equal(formatCents(1250), "$12.50");
});

test("summarises an order without a coupon", () => {
  assert.equal(orderSummary([{ cents: 900, qty: 1 }, { cents: 350, qty: 1 }]), "2 items · $12.50");
});
