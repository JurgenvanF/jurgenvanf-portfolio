import { Link } from "react-router-dom";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import "./Footer.scss";
import {
  EMAIL,
  MAIL_LINK,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
} from "../../data/contact";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/werkwijze", label: "Werkwijze" },
  { to: "/beroep", label: "Beroep" },
  { to: "/opleiding", label: "Opleiding" },
  { to: "/projecten", label: "Projecten" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__about">
          <p className="footer__name">Jurgen van Fraeijenhove</p>
          <p className="footer__role">Product Owner</p>
          <p className="footer__location">
            <MapPin size={16} aria-hidden="true" />
            {LOCATION}
          </p>
        </div>

        <nav className="footer__column" aria-label="Pagina's">
          <h2 className="footer__title">Pagina&apos;s</h2>
          <ul className="footer__list">
            {PAGES.map((page) => (
              <li key={page.to}>
                <Link to={page.to}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__column">
          <h2 className="footer__title">Contact</h2>
          <ul className="footer__list">
            <li>
              <a href={MAIL_LINK}>
                <Mail size={16} aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="footer__legal">
        &copy; 2026 Jurgen van Fraeijenhove
      </p>
    </footer>
  );
}
