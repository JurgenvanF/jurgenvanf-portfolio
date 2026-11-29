import { Link } from "react-router-dom";
import { House } from "lucide-react";
import Button from "../../components/button/Button";
import ErrorPage from "./ErrorPage";
import usePageTitle from "../../hooks/usePageTitle";
import street from "../../assets/madrid-street.jpg";

export default function NotFound() {
  usePageTitle("Pagina niet gevonden");

  return (
    <ErrorPage
      code="404"
      label="Fout 404"
      title="Hier ben ik even de weg kwijt"
      text="De pagina waar je naar zoekt bestaat niet. Gelukkig is de rest van het portfolio nog gewoon te vinden."
      story={{
        label: "User story #404",
        text: "Als bezoeker wil ik deze pagina zien, zodat ik meer te weten kom.",
        criterion: "Acceptatiecriterium: de pagina bestaat.",
        status: "Niet gevonden",
      }}
      photo={{
        src: street,
        alt: "Jurgen van Fraeijenhove loopt door een straat in Madrid",
        caption: "Even verdwaald in Madrid",
      }}
    >
      <Button as={Link} to="/" size="lg" icon={House}>
        Terug naar de homepagina
      </Button>
    </ErrorPage>
  );
}
