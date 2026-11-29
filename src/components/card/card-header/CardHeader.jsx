import "./CardHeader.scss";
import { MapPin, Calendar } from "lucide-react";

const CardHeader = ({ title, subtitle, tag, location, date, logo }) => {
  return (
    <div className="card-header">
      <div className="card-header__main">
        <h2 className="card-header__title">{title}</h2>
        <div className="card-header__tag">{tag}</div>
      </div>
      <div className="card-header__meta">
        <div className="card-header__meta-text">
          <h3 className="card-header__subtitle">{subtitle}</h3>
          <div className="card-header__details">
            <div className="card-header__detail">
              <MapPin size={20} aria-hidden="true" />
              {location}
            </div>
            <div className="card-header__detail">
              <Calendar size={20} aria-hidden="true" />
              {date}
            </div>
          </div>
        </div>
        {logo && (
          <span className="card-header__logo">
            <img src={logo} alt={subtitle} loading="lazy" decoding="async" />
          </span>
        )}
      </div>
    </div>
  );
};

export default CardHeader;
