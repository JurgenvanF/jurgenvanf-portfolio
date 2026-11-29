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
        <p className="not-found__quote">
          &ldquo;Not all those who wander are lost&rdquo;
          <span> J.R.R. Tolkien</span>
        </p>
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
