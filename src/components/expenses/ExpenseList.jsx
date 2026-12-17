import { formatCurrency, formatTime } from "../../lib/format.js";

export default function ExpenseList({ expenses }) {
  return (
    <section className="expense-history-panel panel" aria-labelledby="expense-history-title">
      <div className="expense-history-heading">
        <div>
          <h2 id="expense-history-title">Pengeluaran hari ini</h2>
          <p>Daftar biaya operasional yang dicatat hari ini.</p>
        </div>
        <span id="expense-count">{expenses.length}</span>
      </div>
      <div className="expense-list" id="expense-list">
        {expenses.length === 0 ? (
          <div className="history-empty">Belum ada pengeluaran yang dicatat hari ini.</div>
        ) : (
          expenses.map((expense) => (
            <article className="expense-item" key={expense.id}>
              <div className="expense-item-details">
                <strong>{expense.name}</strong>
                <small>
                  {expense.note
                    ? `${formatTime(expense.createdAt)} · ${expense.note}`
                    : formatTime(expense.createdAt)}
                </small>
              </div>
              <strong className="expense-item-amount">{formatCurrency(expense.amount)}</strong>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
