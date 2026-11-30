import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  User,
  GraduationCap,
  Briefcase,
  Folder,
  Compass,
  Sun,
  Moon,
  Mail,
  Linkedin,
  Github,
} from "lucide-react";
import Logo from "../logo/Logo";
import useScrollLock from "../../hooks/useScrollLock";
import useDarkMode from "../../hooks/useDarkMode";
import { MAIL_LINK, LINKEDIN_URL, GITHUB_URL } from "../../data/contact";
import "./Navbar.scss";

// "theme" picks the accent color of the active link; Home uses the brand color
const NAV_ITEMS = [
  { to: "/", label: "Home", icon: <User /> },
  {
    to: "/werkwijze",
    label: "Werkwijze",
    icon: <Compass />,
    theme: "approach",
  },
  {
    to: "/beroep",
    label: "Beroep",
    icon: <Briefcase />,
    theme: "profession",
  },
  {
    to: "/opleiding",
    label: "Opleiding",
    icon: <GraduationCap />,
    theme: "education",
  },
  {
    to: "/projecten",
    label: "Projecten",
    icon: <Folder />,
    theme: "projects",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, toggleDarkMode] = useDarkMode();

  // The menu is a full-height drawer on small screens
  useScrollLock(menuOpen);

  return (
    <nav className="navbar" aria-label="Hoofdnavigatie">
      <NavLink to="/" className="navbar__brand">
        <Logo className="navbar__logo" />
        <span className="navbar__brand-text">
          <span className="navbar__brand-name">Jurgen van Fraeijenhove</span>
          <span className="navbar__brand-role">Product Owner</span>
        </span>
      </NavLink>

      <button
        type="button"
        className="navbar__toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Sluit menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div
        className={`navbar__overlay ${menuOpen ? "navbar__overlay--active" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        id="main-menu"
        className={`navbar__menu ${menuOpen ? "navbar__menu--open" : ""}`}
      >
        <p className="navbar__menu-title">Menu</p>

        <button
          type="button"
          className="navbar__darkmode"
          onClick={toggleDarkMode}
          aria-label={
            darkMode ? "Schakel naar lichte modus" : "Schakel naar donkere modus"
          }
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          <span className="navbar__darkmode-label" aria-hidden="true">
            {darkMode ? "Lichte modus" : "Donkere modus"}
          </span>
        </button>

        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            data-theme={item.theme}
            className={({ isActive }) =>
              `navbar__link ${isActive ? "navbar__link--active" : ""}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="navbar__menu-footer">
          <a href={MAIL_LINK} aria-label="E-mail">
            <Mail size={20} aria-hidden="true" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}
