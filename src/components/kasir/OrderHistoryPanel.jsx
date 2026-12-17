import { formatCurrency } from "../../lib/format.js";

export default function OrderHistoryPanel({ orders }) {
  const recentOrders = orders.slice(0, 8);

  return (
    <section className="history-panel panel" aria-labelledby="history-heading">
      <div className="history-heading">
        <div>
          <h2 id="history-heading">Pesanan tersimpan</h2>
          <p>Riwayat transaksi terbaru dari server</p>
        </div>
        <span id="history-count">{orders.length}</span>
      </div>
      <div className="history-list" id="history-list">
        {recentOrders.length === 0 ? (
          <div className="history-empty">
            Belum ada transaksi. Pesanan yang disimpan akan muncul di sini.
          </div>
        ) : (
          recentOrders.map((order) => (
            <div className="history-item" key={order.id}>
              <span className="history-icon" aria-hidden="true">✓</span>
              <span className="history-info">
                <strong>{order.name}</strong>
                <small>{order.id} · {order.weight} kg · {order.service.label}</small>
              </span>
              <span className="history-price">{formatCurrency(order.total)}</span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
