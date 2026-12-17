import { LogoutIcon } from "./Icons.jsx";
import { formatFullDate } from "../lib/format.js";
import { getEmail, getUserInitial, getUserName } from "../lib/user.js";

export default function Topbar({ pageTitle, user, onLogout }) {
  const displayName = getUserName(user);
  const email = getEmail(user);
  const initial = getUserInitial(user);

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="crumb-slash">/</span>
        <strong id="breadcrumb-page">{pageTitle}</strong>
      </div>
      <div className="topbar-right">
        <span className="today-date" id="today-date">{formatFullDate()}</span>
        <div className="header-profile" title={email || displayName}>
          <span className="header-profile-name">{displayName}</span>
          <div className="header-avatar" aria-hidden="true">{initial}</div>
        </div>
        <button
          type="button"
          className="topbar-logout"
          onClick={onLogout}
          aria-label="Keluar dari akun"
          title="Keluar"
        >
          <LogoutIcon />
          <span>Keluar</span>
        </button>
      </div>
    </header>
  );
}
