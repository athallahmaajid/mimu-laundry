import { SERVICE_OPTIONS } from "../../data/services.js";
import { formatCurrency } from "../../lib/format.js";
import { getPriceNote, getRateLabel } from "../../lib/pricing.js";
import {
  AlertIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  DeliveryIcon,
  PickupIcon,
  PinIcon,
  UserIcon,
  WeightIcon,
} from "../Icons.jsx";

const METHODS = [
  { value: "Jemput", title: "Jemput", subtitle: "Ambil dari alamat", icon: PickupIcon, id: "method-pickup" },
  { value: "Antar", title: "Antar", subtitle: "Kirim ke alamat", icon: DeliveryIcon, id: "method-delivery" },
];

export default function OrderForm({
  form,
  service,
  total,
  onChange,
  onSubmit,
  onReset,
  saving = false,
  error = "",
}) {
  const isDelivery = form.method === "Antar";
  const addressLabel = isDelivery ? "Alamat pengantaran" : "Alamat penjemputan";
  const addressHint = isDelivery
    ? "Alamat tujuan pengantaran pakaian yang sudah selesai."
    : "Alamat tidak diperlukan untuk layanan jemput.";

  return (
    <section className="form-panel panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <div className="step-badge">01</div>
        <div>
          <h2 id="form-title">Data pesanan</h2>
          <p>Lengkapi informasi pakaian pelanggan.</p>
        </div>
        <span className="required-note"><i>*</i> wajib diisi</span>
      </div>

      <form onSubmit={onSubmit} onReset={onReset}>
        <div className="field">
          <label htmlFor="customer-name">
            Nama pelanggan <span className="required-marker">*</span>
          </label>
          <div className="input-wrap">
            <UserIcon />
            <input
              id="customer-name"
              name="customerName"
              type="text"
              placeholder="Contoh: Nadia Putri"
              autoComplete="name"
              required
              maxLength="80"
              value={form.customerName}
              onChange={onChange}
              disabled={saving}
            />
          </div>
        </div>

        <fieldset className="field delivery-field">
          <legend>Metode layanan <span className="required-marker">*</span></legend>
          <div className="delivery-options">
            {METHODS.map(({ value, title, subtitle, icon: Icon, id }) => {
              const selected = form.method === value;
              return (
                <label
                  key={value}
                  className={`delivery-option${selected ? " selected" : ""}`}
                  htmlFor={id}
                >
                  <input
                    id={id}
                    type="radio"
                    name="method"
                    value={value}
                    checked={selected}
                    onChange={onChange}
                    disabled={saving}
                  />
                  <span className="option-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="option-copy">
                    <strong>{title}</strong>
                    <small>{subtitle}</small>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className={`field${isDelivery ? "" : " is-disabled"}`} id="address-field">
          <label htmlFor="customer-address">
            <span id="address-label">{addressLabel}</span>{" "}
            {isDelivery ? <span className="required-marker" id="address-required">*</span> : null}
          </label>
          <div className="input-wrap textarea-wrap">
            <PinIcon />
            <textarea
              id="customer-address"
              name="address"
              placeholder={isDelivery ? "Alamat tujuan, nama penerima, kecamatan..." : "Alamat tidak diperlukan untuk jemput"}
              rows="2"
              required={isDelivery}
              disabled={!isDelivery}
              maxLength="240"
              value={form.address}
              onChange={onChange}
              disabled={!isDelivery || saving}
            />
          </div>
          <small className="field-hint" id="address-hint">{addressHint}</small>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="weight">
              Berat pakaian <span className="required-marker">*</span>
            </label>
            <div className="input-wrap weight-wrap">
              <WeightIcon />
              <input
                id="weight"
                name="weight"
                type="number"
                placeholder="0,0"
                min="0.1"
                max="500"
                step="0.1"
                inputMode="decimal"
                required
                value={form.weight}
                onChange={onChange}
                disabled={saving}
              />
              <span className="input-suffix">kg</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="service">
              Jenis jasa <span className="required-marker">*</span>
            </label>
            <div className="select-wrap">
              <select id="service" name="service" required value={form.service} onChange={onChange} disabled={saving}>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon />
            </div>
          </div>
        </div>

        <div className="price-summary">
          <span>
            <span className="summary-dot" /> Estimasi harga <small id="rate-label">{getRateLabel(service)}</small>
          </span>
          <strong id="estimate-price">{formatCurrency(total)}</strong>
        </div>
        <p className="price-note" id="price-note">{getPriceNote(service)}</p>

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
            <span>{saving ? "Menyimpan..." : "Simpan & buat bon"}</span>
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
