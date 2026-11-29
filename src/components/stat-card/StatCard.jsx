import "./StatCard.scss";

// A list of statistics. Use StatCard inside it.
export function StatGrid({ children, className = "" }) {
  return <ul className={`stat-grid ${className}`.trim()}>{children}</ul>;
}

// "color" is any CSS color, for example a variable: "var(--color-data-work)"
export default function StatCard({ value, label, color }) {
  return (
    <li className="stat-card" style={{ "--stat-color": color }}>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </li>
  );
}
