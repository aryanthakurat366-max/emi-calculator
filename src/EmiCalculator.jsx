import { useMemo, useState } from "react";
import { LIMITS, summarize, validateField } from "./emi.js";
import "./EmiCalculator.css";

const FIELDS = [
  { name: "amount", label: "Loan amount", unit: "INR", step: "1000", hint: "1,000 to 10,00,00,000" },
  { name: "rate", label: "Interest rate", unit: "% per year", step: "0.1", hint: "0.1 to 50" },
  { name: "tenure", label: "Tenure", unit: "months", step: "1", hint: "1 to 360" },
];

const inr = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: "500000", rate: "10", tenure: "60" });
  const [touched, setTouched] = useState({});

  const checks = useMemo(() => {
    const out = {};
    for (const f of FIELDS) out[f.name] = validateField(f.name, values[f.name]);
    return out;
  }, [values]);

  const allValid = FIELDS.every((f) => checks[f.name].error === null);

  const result = useMemo(() => {
    if (!allValid) return null;
    return summarize(checks.amount.value, checks.rate.value, checks.tenure.value);
  }, [allValid, checks]);

  const onChange = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));
  const onBlur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));

  const reset = () => {
    setValues({ amount: "500000", rate: "10", tenure: "60" });
    setTouched({});
  };

  return (
    <section className="emi" aria-labelledby="emi-title">
      <h2 id="emi-title">Loan EMI Calculator</h2>

      <form className="emi-form" onSubmit={(e) => e.preventDefault()} noValidate>
        {FIELDS.map((f) => {
          const { error } = checks[f.name];
          const showError = touched[f.name] && error;
          return (
            <div className="emi-field" key={f.name}>
              <label htmlFor={`emi-${f.name}`}>
                {f.label} <span className="emi-unit">({f.unit})</span>
              </label>
              <input
                id={`emi-${f.name}`}
                type="number"
                inputMode="decimal"
                step={f.step}
                min={LIMITS[f.name].min}
                max={LIMITS[f.name].max}
                value={values[f.name]}
                onChange={onChange(f.name)}
                onBlur={onBlur(f.name)}
                aria-invalid={showError ? "true" : "false"}
                aria-describedby={`emi-${f.name}-msg`}
                className={showError ? "has-error" : ""}
              />
              <small id={`emi-${f.name}-msg`} className={showError ? "error" : "hint"} role={showError ? "alert" : undefined}>
                {showError ? error : f.hint}
              </small>
            </div>
          );
        })}
        <button type="button" className="emi-reset" onClick={reset}>
          Reset
        </button>
      </form>

      <div className="emi-output" aria-live="polite">
        {result ? (
          <>
            <div className="emi-main">
              <span>Monthly EMI</span>
              <strong>{inr(result.emi)}</strong>
            </div>
            <div className="emi-row">
              <span>Total interest</span>
              <strong>{inr(result.totalInterest)}</strong>
            </div>
            <div className="emi-row">
              <span>Total payment</span>
              <strong>{inr(result.totalPayment)}</strong>
            </div>
          </>
        ) : (
          <p className="emi-empty">Fix the highlighted inputs to see your EMI.</p>
        )}
      </div>
    </section>
  );
}
