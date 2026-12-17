import { AlertIcon, ArrowRightIcon, NoteIcon, WalletIcon } from "../Icons.jsx";

export default function ExpenseForm({
  form,
  dateLabel,
  onChange,
  onSubmit,
  onReset,
  saving = false,
  error = "",
}) {
  return (
    <section className="expense-form-panel panel" aria-labelledby="expense-form-title">
      <div className="panel-heading">
        <div>
          <h2 id="expense-form-title">Tambah pengeluaran</h2>
          <p>Tanggal pencatatan mengikuti hari ini.</p>
        </div>
        <span className="expense-date" id="expense-date">{dateLabel}</span>
      </div>

      <form onSubmit={onSubmit} onReset={onReset}>
        <div className="field">
          <label htmlFor="expense-name">
            Nama pengeluaran <span className="required-marker">*</span>
          </label>
          <div className="input-wrap">
            <WalletIcon />
            <input
              id="expense-name"
              name="name"
              type="text"
              placeholder="Contoh: Detergen dan pewangi"
              maxLength="100"
              required
              value={form.name}
              onChange={onChange}
              disabled={saving}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="expense-amount">
            Jumlah pengeluaran <span className="required-marker">*</span>
          </label>
          <div className="input-wrap">
            <span className="currency-prefix">Rp</span>
            <input
              id="expense-amount"
              name="amount"
              type="number"
              placeholder="0"
              min="1"
              max="1000000000"
              step="1"
              inputMode="numeric"
              required
              value={form.amount}
              onChange={onChange}
              disabled={saving}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="expense-note">
            Catatan <small>(opsional)</small>
          </label>
          <div className="input-wrap textarea-wrap">
            <NoteIcon />
            <textarea
              id="expense-note"
              name="note"
              placeholder="Catatan tambahan..."
              rows="2"
              maxLength="240"
              value={form.note}
              onChange={onChange}
              disabled={saving}
            />
          </div>
        </div>

        {error ? (
          <div className="form-error" role="alert">
            <AlertIcon />
            <span>{error}</span>
          </div>
        ) : null}

        <div className="form-actions">
          <button className="button button-quiet" type="reset" disabled={saving}>
            Bersihkan
          </button>
          <button className="button button-primary" type="submit" disabled={saving}>
            <span>{saving ? "Menyimpan..." : "Simpan pengeluaran"}</span>
            {saving ? (
              <span className="spinner spinner-light spinner-sm" aria-hidden="true" />
            ) : (
              <ArrowRightIcon />
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
