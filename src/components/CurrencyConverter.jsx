import { useState, useEffect, useCallback } from "react";
import { CURRENCIES, fmt } from "../constants";
import "./CurrencyConverter.css";

export default function CurrencyConverter({ total }) {
  const [target, setTarget]       = useState("USD");
  const [rate, setRate]           = useState(null);
  const [status, setStatus]       = useState("loading");
  const [updatedAt, setUpdatedAt] = useState("");

  const fetchRate = useCallback(async (currency) => {
    setStatus("loading");
    try {
      let inrToTarget;

      if (currency === "USD") {
        // Special case: fetch USD->INR, then invert to get INR->USD
        const res = await fetch(
          "https://api.frankfurter.app/latest?from=USD&to=INR"
        );
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        const usdToInr = data.rates["INR"];
        if (!usdToInr) throw new Error("Rate missing");
        inrToTarget = 1 / usdToInr;
      } else {
        // General case: fetch USD->INR and USD->target, derive cross rate
        const res = await fetch(
          "https://api.frankfurter.app/latest?from=USD&to=INR," + currency
        );
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        const usdToInr    = data.rates["INR"];
        const usdToTarget = data.rates[currency];
        if (!usdToInr || !usdToTarget) throw new Error("Rate missing");
        // Cross rate: INR->target = (USD->target) / (USD->INR)
        inrToTarget = usdToTarget / usdToInr;
      }

      setRate(inrToTarget);
      setStatus("ok");
      setUpdatedAt(new Date().toLocaleTimeString());
    } catch {
      setStatus("error");
      setRate(null);
    }
  }, []);

  useEffect(() => {
    fetchRate(target);
  }, [target, fetchRate]);

  const converted = rate !== null ? total * rate : null;

  return (
    <div className="card">
      <div className="card-title">Currency Conversion</div>

      <div className="converter-row">
        <span className="from-label">INR →</span>
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="currency-select"
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {status === "loading" && (
        <p className="status loading">↻ Fetching rate…</p>
      )}

      {status === "error" && (
        <div className="status error">
          <span>✕ Could not fetch rate.</span>
          <button className="retry-btn" onClick={() => fetchRate(target)}>
            Retry
          </button>
        </div>
      )}

      {status === "ok" && converted !== null && (
        <div className="result">
          <p className="converted-amount">{fmt(converted, target)}</p>
          <p className="rate-note">
            1 INR = {rate?.toFixed(6)} {target} · Updated {updatedAt}
          </p>
        </div>
      )}
    </div>
  );
}