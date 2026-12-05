# Loan EMI Calculator

A small React component that calculates the monthly EMI and total interest for a loan.

- Live demo: https://emi-calculator-three-green.vercel.app/
- Source code: https://github.com/aryanthakurat366-max/emi-calculator

## Features

- Inputs for loan amount, annual interest rate and tenure (in months)
- Validation: required, numeric, min/max range, whole-number tenure, with inline error messages
- Output: monthly EMI, total interest and total payment, updated live as you type
- Accessible: labels, `aria-invalid`, `aria-live` results
- EMI maths lives in `src/emi.js` and is covered by unit tests

## Formula

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

- `P` = loan amount
- `r` = monthly rate = annual rate / 12 / 100
- `n` = tenure in months

Total payment = EMI * n, and total interest = total payment - P.

## Run locally

```bash
npm install
npm run dev      # start dev server
npm test         # run unit tests
npm run build    # production build in dist/
```

## Use the component in your own app

```jsx
import EmiCalculator from "./EmiCalculator.jsx";

<EmiCalculator />
```

## Project structure

```
src/
  emi.js              EMI formula and validation (pure functions)
  emi.test.js         unit tests (node:test)
  EmiCalculator.jsx   React component
  EmiCalculator.css   styles
  main.jsx            entry point
```

## Validation limits

| Field  | Min   | Max         |
| ------ | ----- | ----------- |
| Amount | 1,000 | 10,00,00,000 |
| Rate   | 0.1%  | 50%         |
| Tenure | 1     | 360 months  |
