import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Toast from "./components/Toast.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import KasirPage from "./pages/KasirPage.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useToast } from "./hooks/useToast.js";
import { EXPENSES_STORAGE_KEY, ORDERS_STORAGE_KEY } from "./lib/storage.js";

const PAGE_TITLES = {
  "kasir-page": "Kasir",
  "pengeluaran-harian-page": "Pengeluaran Harian",
  "history-page": "History",
};

const getPageFromHash = () => {
  const page = window.location.hash.slice(1);
  return PAGE_TITLES[page] ? page : "kasir-page";
};

export default function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [orders, setOrders] = useLocalStorage(ORDERS_STORAGE_KEY, []);
  const [expenses, setExpenses] = useLocalStorage(EXPENSES_STORAGE_KEY, []);
  const { message, visible, showToast } = useToast();

  useEffect(() => {
    const syncPage = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const navigate = (pageId) => {
    if (!PAGE_TITLES[pageId]) return;
    setPage(pageId);
    window.history.replaceState(null, "", `#${pageId}`);
  };

  const saveOrder = (order) => setOrders((current) => [order, ...current]);

  const addExpense = (expense) => setExpenses((current) => [expense, ...current]);

  const toggleOrderCollected = (orderId, collected) =>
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

  return (
    <>
      <div className="app-shell">
        <Sidebar activePage={page} onNavigate={navigate} />
        <main className="main-content">
          <Topbar pageTitle={PAGE_TITLES[page]} />
          {page === "kasir-page" ? (
            <KasirPage orders={orders} onSaveOrder={saveOrder} showToast={showToast} />
          ) : null}
          {page === "pengeluaran-harian-page" ? (
            <ExpensesPage expenses={expenses} onAddExpense={addExpense} showToast={showToast} />
          ) : null}
          {page === "history-page" ? (
            <HistoryPage
              orders={orders}
              onToggleCollected={toggleOrderCollected}
              showToast={showToast}
            />
          ) : null}
        </main>
      </div>
      <Toast message={message} visible={visible} />
    </>
  );
}
