import "./StatCard.scss";

// A list of statistics. Use StatCard inside it.
export function StatGrid({ children, className = "" }) {
  return <ul className={`stat-grid ${className}`.trim()}>{children}</ul>;
}

// "color" is any CSS color, for example a variable: "var(--color-data-years)"
export default function StatCard({ icon, value, label, color }) {
  const Icon = icon;

  return (
    <li className="stat-card" style={{ "--stat-color": color }}>
      {Icon && (
        <span className="stat-card__icon" aria-hidden="true">
          <Icon size={22} />
        </span>
      )}
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </li>
  );
}
