import { Link } from "react-router-dom";
import { House, Ghost } from "lucide-react";
import "./NotFound.scss";
import Button from "../../components/button/Button";
import usePageTitle from "../../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Pagina niet gevonden");

  return (
    <div className="not-found">
      <div className="not-found__code">
        <h1 className="not-found__digits">404</h1>
        {/* Decorative: punches the "0" out of the number */}
        <span className="not-found__cutout" aria-hidden="true">
          ⬮
        </span>
        <Ghost className="not-found__ghost" aria-hidden="true" />
      </div>
      <h2 className="not-found__title">Oeps! Deze pagina is niet gevonden.</h2>
      <p className="not-found__text">
        De pagina waar je naar zoekt bestaat niet.
      </p>
      <Button as={Link} to="/" icon={House}>
        Terug naar de homepagina
      </Button>
      <p className="not-found__quote">
        "Not all those who wander are lost"
        <br /> - J.R.R. Tolkien
      </p>
    </div>
  );
}
