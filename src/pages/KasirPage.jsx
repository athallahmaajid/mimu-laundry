import { useState } from "react";
import OrderForm from "../components/kasir/OrderForm.jsx";
import OrderHistoryPanel from "../components/kasir/OrderHistoryPanel.jsx";
import ReceiptPanel from "../components/kasir/ReceiptPanel.jsx";
import PageFooter from "../components/PageFooter.jsx";
import TodayCard from "../components/TodayCard.jsx";
import { ChartIcon } from "../components/Icons.jsx";
import { isToday } from "../lib/format.js";
import { calculateTotal, getService } from "../lib/pricing.js";
import { createId } from "../lib/storage.js";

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
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!details.name || (isDelivery && !details.address) || details.weight <= 0) return;

    const order = {
      ...details,
      id: createId("BL"),
      createdAt: new Date().toISOString(),
      collected: false,
      collectedAt: null,
    };

    onSaveOrder(order);
    setSavedOrder(order);
    showToast(`Pesanan ${order.id} berhasil disimpan.`);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSavedOrder(null);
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
