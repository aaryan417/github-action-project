import { useState } from "react";
import { CATEGORIES } from "../constants";
import "./ExpenseForm.css";

export default function ExpenseForm({ onAdd }) {
  const [name, setName]       = useState("");
  const [amount, setAmount]   = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError]     = useState("");

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("Please enter a description.");
      return;
    }
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    setError("");
    onAdd({ name: name.trim(), amount: parseFloat(amount), category });
    setName("");
    setAmount("");
    setCategory("Food");
  };

  return (
    <div className="card">
      <div className="card-title">New Expense</div>

      <div className="form">
        <div className="field">
          <label htmlFor="exp-name">Description</label>
          <input
            id="exp-name"
            type="text"
            placeholder="e.g. Team lunch…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>

        <div className="field">
          <label htmlFor="exp-amount">Amount (INR)</label>
          <input
            id="exp-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="1.00"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>

        <div className="field">
          <label htmlFor="exp-cat">Category</label>
          <select
            id="exp-cat"
            placeholder="select category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.emoji} {c.id}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button className="btn-add" onClick={handleSubmit}>
          <span>＋</span> Add Expense
        </button>
      </div>
    </div>
  );
}  