import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// A tile on the home page that links to a section. Colors come from the
// data-theme ("education", "profession" or "projects").
export default function RouteCard({ to, theme, icon, number, title, text }) {
  const Icon = icon;

  return (
    <Link to={to} data-theme={theme} className="route-card">
      <span className="route-card__top">
        <span className="route-card__number" aria-hidden="true">
          {number}
        </span>
        <Icon className="route-card__icon" size={26} aria-hidden="true" />
      </span>
      <h3 className="route-card__title">{title}</h3>
      <p className="route-card__text">{text}</p>
      <span className="route-card__more">
        Bekijk
        <ArrowRight size={18} aria-hidden="true" />
      </span>
    </Link>
  );
}
