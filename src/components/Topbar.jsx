import { formatFullDate } from "../lib/format.js";

export default function Topbar({ pageTitle }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="crumb-slash">/</span>
        <strong id="breadcrumb-page">{pageTitle}</strong>
      </div>
      <div className="topbar-right">
        <span className="today-date" id="today-date">{formatFullDate()}</span>
        <div className="header-profile">
          <span>Admin Toko</span>
          <div className="header-avatar">A</div>
        </div>
      </div>
    </header>
  );
}
