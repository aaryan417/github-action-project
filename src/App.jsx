import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";
import CurrencyConverter from "./components/CurrencyConverter";
import "./App.css";

const SAMPLE_EXPENSES = [
  { id: 1, name: "Team lunch", amount: 1000, category: "Food" },
  { id: 2, name: "Flight to Mumbai", amount: 5000, category: "Travel" },
  { id: 3, name: "Google Ads", amount: 2000, category: "Marketing" },
];

export default function App() {
  const [expenses, setExpenses] = useState(SAMPLE_EXPENSES);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { ...expense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <span className="header-eyebrow">Personal Finance</span>
          <h1 className="header-title">
            <span>Expense Tracker</span>
          </h1>
        </div>
        <div className="header-date">
          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </div>
      </header>

      <div className="grid">
        <div className="left-col">
          <ExpenseForm onAdd={addExpense} />
          <SummaryPanel expenses={expenses} />
          <CurrencyConverter total={total} />
        </div>
        <div className="right-col">
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </div>
      </div>
    </div>
  );
}