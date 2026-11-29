import "./CardHeader.scss";
import { MapPin, Calendar } from "lucide-react";

const CardHeader = ({ title, subtitle, tag, location, date }) => {
  return (
    <div className="card-header">
      <div className="card-header__main">
        <h2 className="card-header__title">{title}</h2>
        <div className="card-header__tag">{tag}</div>
      </div>
      <div className="card-header__meta">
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
    </div>
  );
};

export default CardHeader;
