import { CATEGORIES, fmt } from "../constants";
import "./SummaryPanel.css";

export default function SummaryPanel({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const breakdown = CATEGORIES.map((cat) => ({
    ...cat,
    total: expenses
      .filter((e) => e.category === cat.id)
      .reduce((sum, e) => sum + e.amount, 0),
  })).filter((cat) => cat.total > 0);

  return (
    <div className="summary">
      {/* Total */}
      <div className="card">
        <div className="card-title">Total Spending</div>
        <div className="total-block">
          <p className="total-label">All Expenses — INR</p>
          <p className="total-amount">{fmt(total)}</p>
        </div>
      </div>

      {/* Category breakdown */}
      {breakdown.length > 0 && (
        <div className="card">
          <div className="card-title">By Category</div>
          <div className="categories">
            {breakdown.map((cat) => (
              <div key={cat.id} className="cat-row">
                <div
                  className="cat-dot"
                  style={{ background: cat.color }}
                />
                <span className="cat-name">{cat.id}</span>
                <div className="cat-bar-wrap">
                  <div
                    className="cat-bar"
                    style={{
                      width: total > 0 ? `${(cat.total / total) * 100}%` : "0%",
                      background: cat.color,
                    }}
                  />
                </div>
                <span className="cat-val">{fmt(cat.total)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}