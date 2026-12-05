import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmi, summarize, validateField } from "./emi.js";

const close = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test("known EMI: 10,00,000 at 8.5% for 240 months", () => {
  close(calculateEmi(1000000, 8.5, 240), 8678.23, 0.05);
});

test("known EMI: 5,00,000 at 10% for 60 months", () => {
  close(calculateEmi(500000, 10, 60), 10623.52, 0.05);
});

test("total interest = emi * n - principal", () => {
  const { emi, totalPayment, totalInterest } = summarize(500000, 10, 60);
  close(totalPayment, emi * 60);
  close(totalInterest, emi * 60 - 500000);
});

test("validation rejects empty, text, negative, out of range, decimals tenure", () => {
  assert.ok(validateField("amount", "").error);
  assert.ok(validateField("amount", "abc").error);
  assert.ok(validateField("amount", "-5").error);
  assert.ok(validateField("rate", "99").error);
  assert.ok(validateField("tenure", "12.5").error);
  assert.equal(validateField("amount", "500000").error, null);
  assert.equal(validateField("rate", "8.5").error, null);
  assert.equal(validateField("tenure", "60").error, null);
});
