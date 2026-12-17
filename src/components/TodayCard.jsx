export default function TodayCard({ icon, label, value, valueId, showArrow = false }) {
  return (
    <div className="today-card">
      <div className="today-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <small>{label}</small>
        <strong id={valueId}>{value}</strong>
      </div>
      {showArrow ? <span className="today-arrow" aria-hidden="true">↗</span> : null}
    </div>
  );
}
