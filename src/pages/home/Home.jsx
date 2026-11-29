import { useState } from "react";
import "./Home.scss";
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
import HeadViewer from "../../components/head-viewer/HeadViewer";
import ProfileModal from "../../components/profile-modal/ProfileModal";
import Button from "../../components/button/Button";
import RouteCard from "./RouteCard";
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

  usePageTitle("Home");

  return (
    <>
      <HeadViewer />

      <h1 className="home__title">Jurgen van Fraeijenhove</h1>
      <p className="home__subtitle">Front-end Designer & Developer 🚀</p>
      <p className="home__description">
        Hallo! 👋 Ik ben een developer met een passie voor design en houd ervan
        om websites te maken en ontwerpen. Wanneer ik niet aan het coderen ben
        speel ik graag een spelletje 🎮
      </p>

      <div className="home__buttons">
        <Button icon={Mail} href={MAIL_LINK}>
          Let's Chat
        </Button>
        <Button
          variant="accent"
          icon={User}
          onClick={() => setIsModalOpen(true)}
        >
          Over Mij
        </Button>
        <Button variant="outline" icon={Github} href={GITHUB_URL} external>
          GitHub
        </Button>
      </div>

      <nav className="home__routes" aria-label="Pagina's">
        <RouteCard
          to="/opleiding"
          theme="education"
          icon={GraduationCap}
          title="Opleiding 🎓"
          text="Mijn academische avonturen"
        />
        <RouteCard
          to="/beroep"
          theme="profession"
          icon={Briefcase}
          title="Beroep 💼"
          text="Waar ik heb gewerkt en wat ik heb gebouwd"
          highlight={OPEN_TO_WORK}
          highlightIcon="🔍"
        />
        <RouteCard
          to="/projecten"
          theme="projects"
          icon={Folder}
          title="Projecten 🎨"
          text="Coole dingen die ik heb gemaakt"
        />
      </nav>

      <h2 className="home__section-title">
        <Rocket className="home__section-icon" aria-hidden="true" />
        Skills & Tech Stack
      </h2>
      <p>Technologieën waar ik mee gewerkt heb</p>

      <ul className="skills">
        {SKILLS.map((skill) => (
          <li className="skills__item" key={skill.key}>
            <span
              className="skills__text"
              style={{ "--skill-gradient": `var(--grad-${skill.key})` }}
            >
              {skill.label}
            </span>
          </li>
        ))}
      </ul>

      <ul className="stats">
        {STATS.map((stat) => (
          <li className="stats__item" key={stat.key}>
            <span className="stats__icon" aria-hidden="true">
              {stat.icon}
            </span>
            <span
              className="stats__value"
              style={{ "--stat-color": `var(--color-data-${stat.key})` }}
            >
              {stat.value}
            </span>
            <p className="stats__label">{stat.label}</p>
          </li>
        ))}
      </ul>

      <section className="finish">
        <Heart className="finish__icon" aria-hidden="true" />
        <h2 className="finish__title">Ik vind het leuk dat je er bent!</h2>
        <p className="finish__text">
          Heb je een interessant project in gedachten? Of wil je simpelweg
          contact met mij opnemen? Ik sta altijd open voor een praatje!!
        </p>
        <div className="finish__buttons">
          <Button variant="light" icon={Mail} href={MAIL_LINK}>
            Stuur Email
          </Button>
          <Button variant="light" icon={Linkedin} href={LINKEDIN_URL} external>
            LinkedIn
          </Button>
          <Button variant="light" icon={Github} href={GITHUB_URL} external>
            GitHub
          </Button>
        </div>
      </section>

      <ProfileModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default Home;
