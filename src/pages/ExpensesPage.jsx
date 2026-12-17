import { useState } from "react";
import ExpenseForm from "../components/expenses/ExpenseForm.jsx";
import ExpenseList from "../components/expenses/ExpenseList.jsx";
import PageFooter from "../components/PageFooter.jsx";
import TodayCard from "../components/TodayCard.jsx";
import { ExpenseIcon } from "../components/Icons.jsx";
import { formatCurrency, formatMediumDate, isToday } from "../lib/format.js";
import { createId } from "../lib/storage.js";

const INITIAL_FORM = { name: "", amount: "", note: "" };

export default function ExpensesPage({ expenses, onAddExpense, showToast }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const todaysExpenses = expenses.filter((expense) => isToday(expense.createdAt));
  const total = todaysExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = form.name.trim();
    const amount = Number.parseInt(form.amount, 10);
    const note = form.note.trim();
    if (!name || !Number.isSafeInteger(amount) || amount <= 0) return;

    onAddExpense({
      id: createId("EXP"),
      name,
      amount,
      note,
      createdAt: new Date().toISOString(),
    });
    setForm(INITIAL_FORM);
    showToast("Pengeluaran berhasil dicatat.");
  };

  const handleReset = () => setForm(INITIAL_FORM);

  return (
    <div className="page-content admin-page">
      <section className="page-heading">
        <div>
          <h1>Pengeluaran Harian</h1>
          <p className="page-subtitle">Catat biaya operasional laundry hari ini.</p>
        </div>
        <TodayCard
          icon={<ExpenseIcon />}
          label="TOTAL PENGELUARAN HARI INI"
          value={formatCurrency(total)}
          valueId="expense-total"
        />
      </section>

      <div className="expense-grid">
        <ExpenseForm
          form={form}
          dateLabel={formatMediumDate()}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
        <ExpenseList expenses={todaysExpenses} />
      </div>

      <PageFooter note="Catat pengeluaran agar arus kas tetap terpantau." />
    </div>
  );
}
