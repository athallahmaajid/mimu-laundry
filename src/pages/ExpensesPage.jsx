import { useState } from "react";
import ExpenseForm from "../components/expenses/ExpenseForm.jsx";
import ExpenseList from "../components/expenses/ExpenseList.jsx";
import PageFooter from "../components/PageFooter.jsx";
import TodayCard from "../components/TodayCard.jsx";
import { ExpenseIcon } from "../components/Icons.jsx";
import { formatCurrency, formatMediumDate, isToday } from "../lib/format.js";

const INITIAL_FORM = { name: "", amount: "", note: "" };

export default function ExpensesPage({ expenses, onAddExpense, showToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const todaysExpenses = expenses.filter((expense) => isToday(expense.createdAt));
  const total = todaysExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    const name = form.name.trim();
    const amount = Number.parseInt(form.amount, 10);
    const note = form.note.trim();

    if (!name) {
      setFormError("Nama pengeluaran wajib diisi.");
      return;
    }
    if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000000) {
      setFormError("Jumlah pengeluaran tidak valid.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      await onAddExpense({ name, amount, note });
      setForm(INITIAL_FORM);
      showToast("Pengeluaran berhasil dicatat.");
    } catch (error) {
      const message = error?.message || "Gagal menyimpan pengeluaran. Silakan coba lagi.";
      setFormError(message);
      showToast(message);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (saving) return;
    setForm(INITIAL_FORM);
    setFormError("");
  };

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
          saving={saving}
          error={formError}
        />
        <ExpenseList expenses={todaysExpenses} />
      </div>

      <PageFooter note="Catat pengeluaran agar arus kas tetap terpantau." />
    </div>
  );
}
