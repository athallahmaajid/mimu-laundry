import OrderHistoryList from "../components/history/OrderHistoryList.jsx";
import PageFooter from "../components/PageFooter.jsx";
import TodayCard from "../components/TodayCard.jsx";
import { ClockIcon } from "../components/Icons.jsx";

export default function HistoryPage({ orders, onToggleCollected, showToast }) {
  const pendingCount = orders.filter((order) => !order.collected).length;

  const handleToggleCollected = (order, collected) => {
    onToggleCollected(order.id, collected);
    showToast(
      collected
        ? "Pesanan ditandai sudah diambil."
        : "Status pesanan diubah menjadi belum diambil.",
    );
  };

  return (
    <div className="page-content admin-page">
      <section className="page-heading">
        <div>
          <h1>History pesanan</h1>
          <p className="page-subtitle">Pantau pesanan dan tandai jika sudah diambil pelanggan.</p>
        </div>
        <TodayCard
          icon={<ClockIcon />}
          label="PESANAN BELUM DIAMBIL"
          value={`${pendingCount} pesanan`}
          valueId="pending-order-count"
        />
      </section>

      <OrderHistoryList orders={orders} onToggleCollected={handleToggleCollected} />

      <PageFooter note="Status pengambilan tersimpan di perangkat ini." />
    </div>
  );
}
