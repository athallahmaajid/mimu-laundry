import {
  BrandIcon,
  CashierIcon,
  ExpenseIcon,
  HistoryIcon,
  LogoutIcon,
} from "./Icons.jsx";
import { getEmail, getUserInitial, getUserName } from "../lib/user.js";

const NAV_ITEMS = [
  { page: "kasir-page", label: "Kasir Laundry", Icon: CashierIcon, showDot: true },
  { page: "pengeluaran-harian-page", label: "Pengeluaran Harian", Icon: ExpenseIcon },
  { page: "history-page", label: "History", Icon: HistoryIcon },
];

export default function Sidebar({ activePage, onNavigate, user, onLogout }) {
  const displayName = getUserName(user);
  const email = getEmail(user);
  const initial = getUserInitial(user);

  return (
    <aside className="sidebar" aria-label="Navigasi admin">
      <a
        className="brand"
        href="#kasir-page"
        aria-label="Bersih Studio, beranda"
        onClick={(event) => {
          event.preventDefault();
          onNavigate("kasir-page");
        }}
      >
        <span className="brand-mark" aria-hidden="true">
          <BrandIcon />
        </span>
        <span className="brand-copy">
          <strong>Bersih Studio</strong>
          <small>LAUNDRY &amp; CARE</small>
        </span>
      </a>

      <div className="nav-caption">MENU ADMIN</div>
      <nav className="main-nav">
        {NAV_ITEMS.map(({ page, label, Icon, showDot }) => {
          const active = activePage === page;
          return (
            <a
              key={page}
              className={`nav-item${active ? " active" : ""}`}
              href={`#${page}`}
              aria-current={active ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(page);
              }}
            >
              <Icon />
              <span>{label}</span>
              {showDot ? <span className="nav-dot" /> : null}
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="note-icon" aria-hidden="true">✦</span>
          <p>
            <strong>Hari yang produktif!</strong>
            <br />
            Setiap cucian punya cerita baru.
          </p>
        </div>
        <div className="profile">
          <div className="avatar" aria-hidden="true">{initial}</div>
          <div className="profile-copy">
            <strong title={displayName}>{displayName}</strong>
            <small title={email || "Pengguna"}>{email || "Pengguna"}</small>
          </div>
          <button
            type="button"
            className="profile-logout"
            onClick={onLogout}
            aria-label="Keluar dari akun"
            title="Keluar"
          >
            <LogoutIcon />
          </button>
        </div>
      </div>
    </aside>
  );
}
