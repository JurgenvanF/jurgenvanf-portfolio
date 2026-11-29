import { ArrowRight } from "lucide-react";
import profile from "../../assets/madrid-portrait.jpg";
import street from "../../assets/madrid-street.jpg";
import Button from "../button/Button";
import "./AboutTeaser.scss";

// A personal section on the home page: a photo and a short story, with a
// button that opens the full "about me" window.
export default function AboutTeaser({ onOpen }) {
  return (
    <section className="about-teaser" aria-labelledby="about-title">
      <div className="about-teaser__photo">
        <img
          className="about-teaser__image"
          src={profile}
          alt="Jurgen van Fraeijenhove in Madrid, in de avond"
          loading="lazy"
          decoding="async"
        />
        <img
          className="about-teaser__second"
          src={street}
          alt="Een straat in Madrid met een rode kerktoren"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="about-teaser__content">
        <p className="about-teaser__eyebrow">Over mij</p>
        <h2 id="about-title" className="about-teaser__title">
          Structuur aanbrengen in chaos
        </h2>
        <p className="about-teaser__text">
          Ik ben detailgericht en kan me volledig vastbijten in een project. Van
          een onoverzichtelijk Excel-bestand naar een helder systeem met een
          fijne flow: dat geeft mij veel voldoening. Overzicht, rust en
          gebruiksgemak vind ik heel belangrijk.
        </p>
        <p className="about-teaser__text">
          Buiten werk fascineert de ruimte mij, en ik woonde een half jaar in
          Madrid tijdens mijn Minor.
        </p>
        <Button variant="outline" size="lg" onClick={onOpen}>
          Lees meer over mij
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
