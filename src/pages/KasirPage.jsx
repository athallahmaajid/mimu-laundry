import { useState } from "react";
import OrderForm from "../components/kasir/OrderForm.jsx";
import OrderHistoryPanel from "../components/kasir/OrderHistoryPanel.jsx";
import ReceiptPanel from "../components/kasir/ReceiptPanel.jsx";
import PageFooter from "../components/PageFooter.jsx";
import TodayCard from "../components/TodayCard.jsx";
import { ChartIcon } from "../components/Icons.jsx";
import { isToday } from "../lib/format.js";
import { calculateTotal, getService } from "../lib/pricing.js";

const INITIAL_FORM = {
  customerName: "",
  method: "Jemput",
  address: "",
  weight: "",
  service: "damp-wash",
};

export default function KasirPage({ orders, onSaveOrder, showToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [savedOrder, setSavedOrder] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const service = getService(form.service);
  const parsedWeight = Number.parseFloat(form.weight);
  const weight = Number.isFinite(parsedWeight) ? parsedWeight : 0;
  const isDelivery = form.method === "Antar";
  const total = calculateTotal(service, weight);
  const todayCount = orders.filter((order) => isToday(order.createdAt)).length;

  const details = {
    name: form.customerName.trim(),
    address: isDelivery ? form.address.trim() : "",
    method: form.method,
    weight,
    service,
    total,
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSavedOrder(null);
    if (formError) setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    if (!details.name) {
      setFormError("Nama pelanggan wajib diisi.");
      return;
    }
    if (isDelivery && !details.address) {
      setFormError("Alamat pengantaran wajib diisi untuk metode Antar.");
      return;
    }
    if (!Number.isFinite(parsedWeight) || parsedWeight < 0.1 || parsedWeight > 500) {
      setFormError("Berat pakaian harus antara 0.1 sampai 500 kg.");
      return;
    }

    setSaving(true);
    setFormError("");
    setSavedOrder(null);

    try {
      const order = await onSaveOrder({
        name: details.name,
        method: form.method,
        address: isDelivery ? details.address : "",
        weight: parsedWeight,
        serviceKey: form.service,
      });
      setSavedOrder(order);
      showToast(`Pesanan ${order.id} berhasil disimpan.`);
    } catch (error) {
      const message = error?.message || "Gagal menyimpan pesanan. Silakan coba lagi.";
      setFormError(message);
      showToast(message);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (saving) return;
    setForm(INITIAL_FORM);
    setSavedOrder(null);
    setFormError("");
  };

  const handlePrint = () => {
    if (savedOrder) window.print();
  };

  return (
    <div className="page-content admin-page">
      <section className="page-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> OPERASIONAL TOKO
          </div>
          <h1>
            Overview <span>Kasir Laundry</span>
          </h1>
          <p className="page-subtitle">Catat pesanan baru dan buat bon dalam satu langkah.</p>
        </div>
        <TodayCard
          icon={<ChartIcon />}
          label="TRANSAKSI HARI INI"
          value={`${todayCount} pesanan`}
          valueId="today-count"
          showArrow
        />
      </section>

      <div className="workspace-grid">
        <OrderForm
          form={form}
          service={service}
          total={total}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
          saving={saving}
          error={formError}
        />

        <aside className="receipt-column">
          <ReceiptPanel details={details} savedOrder={savedOrder} onPrint={handlePrint} />
          <OrderHistoryPanel orders={orders} />
        </aside>
      </div>

      <PageFooter note="Rapi, bersih, dan penuh perhatian." />
    </div>
  );
}
