import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.scss";
import {
  GraduationCap,
  Briefcase,
  Folder,
  Mail,
  Github,
  Linkedin,
  Heart,
  User,
  MapPin,
  CalendarDays,
  Users,
  Rocket,
  Sparkles,
} from "lucide-react";
import HeadViewer from "../../components/head-viewer/HeadViewer";
import ProfileModal from "../../components/profile-modal/ProfileModal";
import Button from "../../components/button/Button";
import SectionHeading from "../../components/section-heading/SectionHeading";
import StatCard, { StatGrid } from "../../components/stat-card/StatCard";
import CtaPanel from "../../components/cta-panel/CtaPanel";
import RouteCard from "./RouteCard";
import jobs from "../../data/jobs/jobs";
import projects from "../../data/projects/projects";
import studies from "../../data/studies/studies";
import usePageTitle from "../../hooks/usePageTitle";
import {
  MAIL_LINK,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  DEGREE,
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
  { key: "ai", label: "AI / Claude" },
  { key: "ux", label: "UI/UX Design" },
];

// Every number is a fact that can be defended, and is read from the data so it
// cannot drift from the other pages.
const startYear = studies
  .find((study) => study.tag === "Bachelor")
  ?.date.match(/\d{4}/)?.[0];

// "...experimentele studie met 111 deelnemers..." in the master thesis
const participants = studies
  .flatMap((study) => study.accordionSections ?? [])
  .flatMap((section) => section.items)
  .flatMap((item) => item.paragraphs ?? [])
  .join(" ")
  .match(/(\d+) deelnemers/)?.[1];

const STATS = [
  {
    key: "since",
    icon: CalendarDays,
    value: startYear,
    label: "Bouwend aan software sinds",
    color: "var(--color-data-years)",
  },
  {
    key: "participants",
    icon: Users,
    value: participants,
    label: "Deelnemers in mijn masteronderzoek",
    color: "var(--color-data-ai)",
  },
  {
    key: "projects",
    icon: Rocket,
    value: projects.length,
    label: "Voltooide projecten",
    color: "var(--color-data-projects)",
  },
  {
    key: "degrees",
    icon: GraduationCap,
    value: studies.length,
    label: "Diploma's: master en bachelor",
    color: "var(--color-data-lines)",
  },
].filter((stat) => stat.value);

// What the visitor sees first: am I available, or what do I do right now?
function getStatusText() {
  if (OPEN_TO_WORK) return "Open voor nieuwe kansen";
  const current = jobs.find((job) => job.status === "active");
  return current ? `${current.title} bij ${current.subtitle}` : null;
}

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const status = getStatusText();

  usePageTitle("Home");

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          {status && (
            <p className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              {status}
            </p>
          )}

          <h1 className="hero__title">Jurgen van Fraeijenhove</h1>
          <p className="hero__role">Front-end Designer & Developer</p>
          <p className="hero__pitch">
            Ik ben een developer met een passie voor design en houd ervan om
            websites te maken en te ontwerpen. Wanneer ik niet aan het coderen
            ben, speel ik graag een spelletje.
          </p>

          <ul className="hero__facts">
            <li>
              <MapPin size={16} aria-hidden="true" />
              {LOCATION}
            </li>
            <li>
              <GraduationCap size={16} aria-hidden="true" />
              {DEGREE}
            </li>
            <li>
              <Sparkles size={16} aria-hidden="true" />
              Veel ervaring met AI
            </li>
          </ul>

          <div className="hero__actions">
            <Button icon={Mail} href={MAIL_LINK}>
              Neem contact op
            </Button>
            <Button as={Link} to="/projecten" variant="outline" icon={Folder}>
              Bekijk projecten
            </Button>
            <div className="hero__social">
              <Button
                variant="accent"
                icon={User}
                onClick={() => setIsModalOpen(true)}
              >
                Over mij
              </Button>
              <Button
                variant="outline"
                iconOnly
                icon={Linkedin}
                href={LINKEDIN_URL}
                external
                aria-label="LinkedIn"
                title="LinkedIn"
              />
              <Button
                variant="outline"
                iconOnly
                icon={Github}
                href={GITHUB_URL}
                external
                aria-label="GitHub"
                title="GitHub"
              />
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <HeadViewer />
        </div>
      </section>

      <section className="home-section" aria-labelledby="routes-title">
        <SectionHeading
          eyebrow="Portfolio"
          title="Verken mijn werk"
          id="routes-title"
        />
        <nav className="home__routes" aria-label="Pagina's">
          <RouteCard
            to="/opleiding"
            theme="education"
            icon={GraduationCap}
            title="Opleiding"
            text="Mijn academische avonturen"
          />
          <RouteCard
            to="/beroep"
            theme="profession"
            icon={Briefcase}
            title="Beroep"
            text="Waar ik heb gewerkt en wat ik heb gebouwd"
            highlight={OPEN_TO_WORK}
          />
          <RouteCard
            to="/projecten"
            theme="projects"
            icon={Folder}
            title="Projecten"
            text="Coole dingen die ik heb gemaakt"
          />
        </nav>
      </section>

      <section className="home-section" aria-labelledby="skills-title">
        <SectionHeading
          eyebrow="Expertise"
          title="Skills & Tech Stack"
          subtitle="Technologieën waar ik mee gewerkt heb"
          id="skills-title"
        />
        <ul className="skills">
          {SKILLS.map((skill) => (
            <li
              className="skills__item"
              key={skill.key}
              style={{ "--skill-gradient": `var(--grad-${skill.key})` }}
            >
              <span className="skills__dot" aria-hidden="true" />
              {skill.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section">
        <StatGrid>
          {STATS.map((stat) => (
            <StatCard
              key={stat.key}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              color={stat.color}
            />
          ))}
        </StatGrid>
      </section>

      <div className="home-section">
        <CtaPanel
          icon={Heart}
          title="Ik vind het leuk dat je er bent!"
          text="Heb je een interessant project in gedachten? Of wil je simpelweg contact met mij opnemen? Ik sta altijd open voor een praatje!"
        >
          <Button variant="light" icon={Mail} href={MAIL_LINK}>
            Stuur e-mail
          </Button>
          <Button variant="light" icon={Linkedin} href={LINKEDIN_URL} external>
            LinkedIn
          </Button>
          <Button variant="light" icon={Github} href={GITHUB_URL} external>
            GitHub
          </Button>
        </CtaPanel>
      </div>

      <ProfileModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default Home;
