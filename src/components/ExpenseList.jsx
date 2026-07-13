import { CAT_MAP, fmt } from "../constants";
import "./ExpenseList.css";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="card">
        <div className="card-title">Expense Log</div>
        <p className="empty-msg">No expenses yet — add one to get started.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-title">Expense Log ({expenses.length})</div>

      <div className="expense-list">
        {[...expenses].reverse().map((expense) => {
          const cat = CAT_MAP[expense.category] || CAT_MAP["Other"];
          return (
            <div key={expense.id} className="expense-item">
              {/* Category Badge */}
              <div
                className="cat-badge"
                style={{ background: cat.bg }}
              >
                {cat.emoji}
              </div>

              {/* Info */}
              <div className="expense-info">
                <p className="expense-name">{expense.name}</p>
                <p className="expense-cat">{expense.category}</p>
              </div>

              {/* Amount */}
              <span
                className="expense-amount"
                style={{ color: cat.color }}
              >
                {fmt(expense.amount)}
              </span>

              {/* Delete */}
              <button
                className="btn-delete"
                onClick={() => onDelete(expense.id)}
                title="Delete expense"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}