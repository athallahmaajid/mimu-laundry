import { formatCurrency, formatDateTime } from "../../lib/format.js";
import { getWeightLabel } from "../../lib/pricing.js";
import { BrandIcon, PrintIcon } from "../Icons.jsx";

export default function ReceiptPanel({ details, savedOrder, onPrint }) {
  const receiptDate = formatDateTime(savedOrder?.createdAt ?? new Date());
  const addressBlock = details.method === "Antar" ? (
    <span id="receipt-address-block">
      <span className="receipt-address-label" id="receipt-address-label">Alamat pengantaran</span>
      <span id="receipt-address">{details.address || "Alamat akan tampil di sini"}</span>
    </span>
  ) : null;

  return (
    <section className="receipt-panel panel" aria-labelledby="receipt-heading">
      <div className="receipt-panel-heading">
        <div>
          <div className="receipt-title-line">
            <span className="receipt-heading-icon" aria-hidden="true">▤</span>
            <h2 id="receipt-heading">Preview bon</h2>
          </div>
          <p>Bon akan terisi setelah pesanan disimpan.</p>
        </div>
        <span className="preview-tag">PREVIEW</span>
      </div>

      <div className="receipt-paper" id="receipt-paper">
        <div className="receipt-brand">
          <span className="receipt-logo" aria-hidden="true">
            <BrandIcon />
          </span>
          <strong>Bersih Studio</strong>
          <small>LAUNDRY &amp; CARE</small>
        </div>
        <div className="receipt-dash" />
        <div className="receipt-meta">
          <span>No. pesanan</span>
          <strong id="receipt-number">{savedOrder?.id ?? "Akan dibuat"}</strong>
        </div>
        <div className="receipt-meta">
          <span>Tanggal</span>
          <strong id="receipt-date">{receiptDate}</strong>
        </div>
        <div className="receipt-dash" />
        <div className="receipt-customer">
          <small>PELANGGAN</small>
          <strong id="receipt-name">{details.name || "Nama pelanggan"}</strong>
          {addressBlock}
        </div>
        <div className="receipt-meta">
          <span>Metode</span>
          <strong id="receipt-method">{details.method}</strong>
        </div>
        <div className="receipt-dash" />
        <div className="receipt-order-label">RINCIAN PESANAN</div>
        <div className="receipt-item">
          <div>
            <strong id="receipt-service">{details.service.label}</strong>
            <span id="receipt-weight">{getWeightLabel(details.service, details.weight)}</span>
          </div>
          <strong id="receipt-subtotal">{formatCurrency(details.total)}</strong>
        </div>
        <div className="receipt-dash" />
        <div className="receipt-total">
          <span>Total pembayaran</span>
          <strong id="receipt-total">{formatCurrency(details.total)}</strong>
        </div>
        <div className="receipt-thanks">
          Terima kasih sudah mempercayakan
          <br />
          pakaian Anda kepada kami ♡
        </div>
      </div>

      <button
        className="button button-print"
        id="print-button"
        type="button"
        disabled={!savedOrder}
        onClick={onPrint}
      >
        <PrintIcon />
        Cetak bon
      </button>
    </section>
  );
}
