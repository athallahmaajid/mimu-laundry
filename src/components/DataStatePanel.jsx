import { AlertIcon, RefreshIcon } from "./Icons.jsx";

export default function DataStatePanel({ status, error, onRetry }) {
  if (status === "loading") {
    return (
      <div className="data-state panel" role="status" aria-live="polite">
        <span className="spinner spinner-lg" aria-hidden="true" />
        <div>
          <strong>Memuat data...</strong>
          <p>Mengambil daftar pesanan dan pengeluaran dari server.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="data-state panel is-error" role="alert">
      <span className="data-state-icon" aria-hidden="true">
        <AlertIcon />
      </span>
      <div className="data-state-copy">
        <strong>Gagal memuat data</strong>
        <p>{error || "Terjadi kesalahan saat menghubungi server."}</p>
        <button type="button" className="button button-primary" onClick={onRetry}>
          <RefreshIcon />
          <span>Coba lagi</span>
        </button>
      </div>
    </div>
  );
}
