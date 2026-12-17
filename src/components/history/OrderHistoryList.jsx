import { formatCurrency, formatDateTime } from "../../lib/format.js";

export default function OrderHistoryList({ orders, onToggleCollected, pendingOrderIds }) {
  return (
    <section className="order-history-panel panel" aria-labelledby="order-history-title">
      <div className="order-history-heading">
        <div>
          <h2 id="order-history-title">Semua pesanan</h2>
          <p>Centang setelah pesanan diserahkan kepada pelanggan.</p>
        </div>
        <span id="all-order-count">{orders.length} pesanan</span>
      </div>

      <div className="order-history-list" id="order-history-list">
        {orders.length === 0 ? (
          <div className="history-empty">Belum ada pesanan yang tersimpan.</div>
        ) : (
          orders.map((order) => {
            const pending = Boolean(pendingOrderIds?.has(order.id));
            return (
              <article
                className={`order-history-item${order.collected ? " is-collected" : ""}`}
                key={order.id}
              >
                <div className="order-history-details">
                  <strong className="order-history-customer">{order.name}</strong>
                  <span className="order-history-meta">
                    {order.id} · {formatDateTime(order.createdAt)}
                  </span>
                  <span className="order-history-service">
                    {order.service.label} · {order.weight} kg · {order.method}
                  </span>
                  {order.method === "Antar" && order.address ? (
                    <span className="order-history-address">
                      Alamat pengantaran: {order.address}
                    </span>
                  ) : null}
                </div>

                <strong className="order-history-total">{formatCurrency(order.total)}</strong>

                <label
                  className={`pickup-status${pending ? " is-pending" : ""}`}
                  aria-busy={pending || undefined}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(order.collected)}
                    disabled={pending}
                    aria-label={`Pesanan ${order.id} sudah diambil pelanggan`}
                    onChange={(event) => onToggleCollected(order, event.target.checked)}
                  />
                  <span>
                    {pending
                      ? "Menyimpan..."
                      : order.collected
                        ? "Sudah diambil"
                        : "Belum diambil"}
                  </span>
                </label>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
