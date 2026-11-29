import { Link } from "react-router-dom";

// A tile on the home page that links to a section. Colors come from the
// data-theme ("education", "profession" or "projects").
export default function RouteCard({
  to,
  theme,
  icon,
  title,
  text,
  highlight = false,
  highlightIcon,
}) {
  const Icon = icon;

  return (
    <Link
      to={to}
      data-theme={theme}
      className={`route-card ${highlight ? "route-card--highlight" : ""}`}
    >
      {highlight && highlightIcon && (
        <span className="route-card__highlight-icon" aria-hidden="true">
          {highlightIcon}
        </span>
      )}
      <Icon className="route-card__icon" aria-hidden="true" />
      <h2 className="route-card__title">{title}</h2>
      <p className="route-card__text">{text}</p>
    </Link>
  );
}
