import { Link } from "react-router-dom";
import { House } from "lucide-react";
import "./NotFound.scss";
import Button from "../../components/button/Button";
import usePageTitle from "../../hooks/usePageTitle";
import street from "../../assets/madrid-street.jpg";

export default function NotFound() {
  usePageTitle("Pagina niet gevonden");

  return (
    <div className="not-found">
      <div className="not-found__content">
        <p className="not-found__label">Fout 404</p>
        <h1 className="not-found__title">Hier ben ik even de weg kwijt</h1>
        <p className="not-found__text">
          De pagina waar je naar zoekt bestaat niet. Gelukkig is de rest van
          het portfolio nog gewoon te vinden.
        </p>
        <Button as={Link} to="/" size="lg" icon={House}>
          Terug naar de homepagina
        </Button>
        <aside className="not-found__story">
          <p className="not-found__story-label">User story #404</p>
          <p className="not-found__story-text">
            Als bezoeker wil ik deze pagina zien, zodat ik meer te weten kom.
          </p>
          <p className="not-found__story-criterion">
            Acceptatiecriterium: de pagina bestaat.
          </p>
          <p className="not-found__story-status">
            <span>Status</span> Niet gevonden
          </p>
        </aside>
      </div>

      <figure className="not-found__figure">
        <img
          src={street}
          alt="Jurgen van Fraeijenhove loopt door een straat in Madrid"
          decoding="async"
        />
        <figcaption>Even verdwaald in Madrid</figcaption>
      </figure>
    </div>
  );
}
