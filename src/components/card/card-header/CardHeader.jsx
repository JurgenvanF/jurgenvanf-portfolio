import "./CardHeader.scss";
import { MapPin, Calendar } from "lucide-react";

// "logo" is shown as a large, faint watermark behind the text. It is bigger
// than the header on purpose: the part that sticks out is clipped.
const CardHeader = ({ title, subtitle, tag, location, date, logo }) => {
  return (
    <div className="card-header">
      {logo && (
        <img
          className="card-header__watermark"
          src={logo}
          alt=""
          aria-hidden="true"
          decoding="async"
        />
      )}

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
