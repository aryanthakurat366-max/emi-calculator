// Pure EMI logic, kept separate from the UI so it is easy to test.

export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0.1, max: 50 },
  tenure: { min: 1, max: 360 }, // months
};

// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
// P = principal, r = monthly rate (annual / 12 / 100), n = months
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export function summarize(principal, annualRate, months) {
  const emi = calculateEmi(principal, annualRate, months);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  return { emi, totalPayment, totalInterest };
}

// Returns { value, error } for one field. Empty / non-numeric / out of range gives an error.
export function validateField(name, raw) {
  const text = String(raw ?? "").trim();
  if (text === "") return { value: null, error: "This field is required" };

  const value = Number(text);
  if (!Number.isFinite(value)) return { value: null, error: "Enter a valid number" };

  const { min, max } = LIMITS[name];
  if (value < min) return { value, error: `Must be at least ${min}` };
  if (value > max) return { value, error: `Must be at most ${max}` };

  if (name === "tenure" && !Number.isInteger(value)) {
    return { value, error: "Tenure must be a whole number of months" };
  }
  return { value, error: null };
}
