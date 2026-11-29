import { House, RotateCw } from "lucide-react";
import Button from "../../components/button/Button";
import ErrorPage from "./ErrorPage";
import usePageTitle from "../../hooks/usePageTitle";
import quad from "../../assets/profilepicture2.jpg";

// Shown when something breaks while a page is drawn. Plain links are used on
// purpose: a full page load also clears whatever state caused the problem.
export default function ServerError() {
  usePageTitle("Er ging iets mis");

  return (
    <ErrorPage
      code="500"
      label="Fout 500"
      title="Hier ging iets mis"
      text="Er is iets kapot gegaan terwijl ik de pagina opbouwde. Dat ligt niet aan jou. Probeer het nog eens, of ga terug naar de homepagina."
      story={{
        label: "Bug #500",
        text: "Als bezoeker wil ik dat de pagina werkt, zodat ik niet hoef te wachten.",
        criterion: "Acceptatiecriterium: er gaat niets kapot.",
        status: "Wordt opgepakt",
      }}
      photo={{
        src: quad,
        alt: "Jurgen van Fraeijenhove op een quad in een woestijnachtig landschap",
        caption: "Even een pitstop",
      }}
    >
      <Button icon={RotateCw} size="lg" onClick={() => window.location.reload()}>
        Probeer opnieuw
      </Button>
      <Button variant="outline" size="lg" icon={House} href="/">
        Naar de homepagina
      </Button>
    </ErrorPage>
  );
}
