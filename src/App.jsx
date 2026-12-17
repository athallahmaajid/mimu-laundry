import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Toast from "./components/Toast.jsx";
import DataStatePanel from "./components/DataStatePanel.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import KasirPage from "./pages/KasirPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import { useSession } from "./hooks/useSession.js";
import { useToast } from "./hooks/useToast.js";
import {
  createExpense,
  createOrder,
  fetchExpenses,
  fetchOrders,
  logout,
  updateOrderCollected,
} from "./lib/api.js";

const PAGE_TITLES = {
  "kasir-page": "Kasir",
  "pengeluaran-harian-page": "Pengeluaran Harian",
  "history-page": "History",
};

const getPageFromHash = () => {
  const page = window.location.hash.slice(1);
  return PAGE_TITLES[page] ? page : "kasir-page";
};

function Dashboard({ user, showToast }) {
  const [page, setPage] = useState(getPageFromHash);
  const [orders, setOrders] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loadState, setLoadState] = useState({ status: "loading", error: "" });
  const [pendingOrderIds, setPendingOrderIds] = useState(() => new Set());
  const pendingOrderIdsRef = useRef(new Set());
  const loadRequestRef = useRef(0);

  const loadData = useCallback(async () => {
    const requestId = ++loadRequestRef.current;
    setLoadState({ status: "loading", error: "" });

    try {
      const [ordersData, expensesData] = await Promise.all([fetchOrders(), fetchExpenses()]);
      if (requestId !== loadRequestRef.current) return;

      setOrders(ordersData);
      setExpenses(expensesData);
      setLoadState({ status: "ready", error: "" });
    } catch (error) {
      if (requestId !== loadRequestRef.current) return;
      if (error?.status === 401) return; // Session cleared; App shows the login page.

      setLoadState({
        status: "error",
        error: error?.message || "Terjadi kesalahan saat menghubungi server.",
      });
    }
  }, []);

  useEffect(() => {
    loadData();
    return () => {
      loadRequestRef.current += 1;
    };
  }, [loadData]);

  useEffect(() => {
    const syncPage = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const navigate = useCallback((pageId) => {
    if (!PAGE_TITLES[pageId]) return;
    setPage(pageId);
    window.history.replaceState(null, "", `#${pageId}`);
  }, []);

  const saveOrder = useCallback(async (payload) => {
    const order = await createOrder(payload);
    setOrders((current) => [order, ...current]);
    return order;
  }, []);

  const addExpense = useCallback(async (payload) => {
    const expense = await createExpense(payload);
    setExpenses((current) => [expense, ...current]);
    return expense;
  }, []);

  const toggleOrderCollected = useCallback(
    async (orderId, collected) => {
      if (pendingOrderIdsRef.current.has(orderId)) return;

      const existing = orders.find((order) => order.id === orderId);
      if (!existing) return;

      pendingOrderIdsRef.current.add(orderId);
      setPendingOrderIds(new Set(pendingOrderIdsRef.current));
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId
            ? {
                ...order,
                collected,
                collectedAt: collected ? new Date().toISOString() : null,
              }
            : order,
        ),
      );

      try {
        const updated = await updateOrderCollected(orderId, collected);
        setOrders((current) =>
          current.map((order) => (order.id === orderId ? updated : order)),
        );
        showToast(
          collected
            ? "Pesanan ditandai sudah diambil."
            : "Status pesanan diubah menjadi belum diambil.",
        );
      } catch (error) {
        if (error?.status !== 401) {
          setOrders((current) =>
            current.map((order) =>
              order.id === orderId
                ? {
                    ...order,
                    collected: existing.collected,
                    collectedAt: existing.collectedAt,
                  }
                : order,
            ),
          );
          showToast(error?.message || "Gagal memperbarui status pesanan.");
        }
      } finally {
        pendingOrderIdsRef.current.delete(orderId);
        setPendingOrderIds(new Set(pendingOrderIdsRef.current));
      }
    },
    [orders, showToast],
  );

  const handleLogout = useCallback(() => {
    void logout();
  }, []);

  return (
    <div className="app-shell">
      <Sidebar activePage={page} onNavigate={navigate} user={user} onLogout={handleLogout} />
      <main className="main-content">
        <Topbar pageTitle={PAGE_TITLES[page]} user={user} onLogout={handleLogout} />

        {loadState.status !== "ready" ? (
          <div className="page-content admin-page">
            <DataStatePanel
              status={loadState.status}
              error={loadState.error}
              onRetry={loadData}
            />
          </div>
        ) : (
          <>
            {page === "kasir-page" ? (
              <KasirPage orders={orders} onSaveOrder={saveOrder} showToast={showToast} />
            ) : null}
            {page === "pengeluaran-harian-page" ? (
              <ExpensesPage
                expenses={expenses}
                onAddExpense={addExpense}
                showToast={showToast}
              />
            ) : null}
            {page === "history-page" ? (
              <HistoryPage
                orders={orders}
                onToggleCollected={toggleOrderCollected}
                pendingOrderIds={pendingOrderIds}
              />
            ) : null}
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  const session = useSession();
  const { message, visible, showToast } = useToast();

  return (
    <>
      {session ? (
        <Dashboard
          key={session.user?.id || session.user?.email || "active-user"}
          user={session.user}
          showToast={showToast}
        />
      ) : (
        <AuthPage />
      )}
      <Toast message={message} visible={visible} />
    </>
  );
}
