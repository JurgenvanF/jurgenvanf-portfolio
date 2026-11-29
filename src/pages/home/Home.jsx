import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import {
  GraduationCap,
  Briefcase,
  Folder,
  Mail,
  Github,
  Linkedin,
  Rocket,
  Heart,
  User,
} from "lucide-react";
import ProfileModal from "../../components/profile-modal/ProfileModal";
import HeadViewer from "../../components/head-viewer/HeadViewer";
import usePageTitle from "../../hooks/usePageTitle";
import {
  MAIL_LINK,
  GITHUB_URL,
  LINKEDIN_URL,
  OPEN_TO_WORK,
} from "../../data/contact";

const SKILLS = [
  { key: "html", label: "HTML" },
  { key: "css", label: "CSS / SCSS" },
  { key: "js", label: "JavaScript / TypeScript" },
  { key: "react", label: "React" },
  { key: "angular", label: "Angular" },
  { key: "laravel", label: "PHP / Laravel" },
  { key: "sql", label: "SQL" },
  { key: "git", label: "Git" },
  { key: "ux", label: "UI/UX Design" },
];

const STATS = [
  { key: "years", icon: "⏰", value: "5+", label: "Jaren codeer ervaring" },
  { key: "projects", icon: "🚀", value: "10+", label: "Voltooide projecten" },
  { key: "snacks", icon: "🍔", value: "∞", label: "Snacks" },
  { key: "lines", icon: "💻", value: "Te veel", label: "Regels code" },
];

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  usePageTitle("Home");

  return (
    <>
      <HeadViewer />

      <h1 className="title__home">Jurgen van Fraeijenhove</h1>
      <p className="title__semititle">Front-end Designer & Developer 🚀</p>
      <p className="title__description">
        Hallo! 👋 Ik ben een developer met een passie voor design en houd ervan
        om websites te maken en ontwerpen. Wanneer ik niet aan het coderen ben
        speel ik graag een spelletje 🎮
      </p>

      <div className="title__buttons">
        <a
          href={MAIL_LINK}
          className="title__buttons__mail"
        >
          <Mail className="title__buttons__mail__icon" />
          Let's Chat
        </a>

        <button onClick={openModal} className="title__buttons__modal">
          <User className="title__buttons__modal__icon" />
          Over Mij
        </button>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="title__buttons__github"
        >
          <Github className="title__buttons__github__icon" />
          GitHub
        </a>
      </div>

      <div className="pageRouting">
        <Link to="/opleiding" className="pageRouting__education">
          <GraduationCap className="pageRouting__education__icon" />
          <br />
          <h2 className="pageRouting__education__title">Opleiding 🎓</h2>
          <p className="pageRouting__education__text">
            Mijn academische avonturen
          </p>
        </Link>

        <Link
          to="/beroep"
          className={`pageRouting__profession${OPEN_TO_WORK ? " open-position" : ""}`}
        >
          {OPEN_TO_WORK && <span className="open-position-icon">🔍</span>}
          <Briefcase className="pageRouting__profession__icon" />
          <h2 className="pageRouting__profession__title">Beroep 💼</h2>
          <p className="pageRouting__profession__text">
            Waar ik heb gewerkt en wat ik heb gebouwd
          </p>
        </Link>

        <Link to="/projecten" className="pageRouting__projects">
          <Folder className="pageRouting__projects__icon" />
          <h2 className="pageRouting__projects__title">Projecten 🎨</h2>
          <p className="pageRouting__projects__text">
            Coole dingen die ik heb gemaakt
          </p>
        </Link>
      </div>

      <h2 className="skills__title">
        <Rocket className="skills__icon" />
        Skills & Tech Stack
      </h2>
      <p>Technologieën waar ik mee gewerkt heb</p>

      <div className="skills__container">
        {SKILLS.map((skill) => (
          <div className="skills__container__item" key={skill.key}>
            <span className={`skills__container__text ${skill.key}`}>
              {skill.label}
            </span>
          </div>
        ))}
      </div>

      <div className="data__container">
        {STATS.map((stat) => (
          <div className="data__container__item" key={stat.key}>
            <span className="data__container__icon">{stat.icon}</span>
            <br />
            <span className={`data__container__text ${stat.key}`}>
              {stat.value}
            </span>
            <p className="data__container__subtext">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="finish">
        <Heart className="finish__icon" />
        <h2 className="finish__text">Ik vind het leuk dat je er bent!</h2>
        <p className="finish__subtext">
          Heb je een interessant project in gedachten? Of wil je simpelweg
          contact met mij opnemen? Ik sta altijd open voor een praatje!!
        </p>
        <div className="finish__socialbuttons">
          <a
            href={MAIL_LINK}
            className="finish__buttons mail"
          >
            <Mail className="finish__buttons__icon mail" />
            Stuur Email
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="finish__buttons linkedin"
          >
            <Linkedin className="finish__buttons__icon linkedin" />
            LinkedIn
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="finish__buttons github"
          >
            <Github className="finish__buttons__icon github" />
            GitHub
          </a>
        </div>
      </div>

      <ProfileModal isModalOpen={isModalOpen} closeModal={closeModal} />
    </>
  );
}

export default Home;
