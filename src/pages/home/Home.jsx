import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.scss";
import {
  GraduationCap,
  Briefcase,
  Folder,
  Compass,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  User,
} from "lucide-react";
import HeroPhoto from "../../components/hero-photo/HeroPhoto";
import ProfileModal from "../../components/profile-modal/ProfileModal";
import Button from "../../components/button/Button";
import SectionHeading from "../../components/section-heading/SectionHeading";
import StatCard, { StatGrid } from "../../components/stat-card/StatCard";
import CtaPanel from "../../components/cta-panel/CtaPanel";
import AboutTeaser from "../../components/about-teaser/AboutTeaser";
import RouteCard from "./RouteCard";
import jobs from "../../data/jobs/jobs";
import { WORKING_STEPS, APPROACH_SENTENCE } from "../../data/way-of-working";
import StepSentence from "../../components/step-sentence/StepSentence";
import usePageTitle from "../../hooks/usePageTitle";
import {
  projectCount,
  clientCount,
  workMonths,
  degreeCount,
} from "../../data/stats";
import {
  MAIL_LINK,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  DEGREE,
  OPEN_TO_WORK,
} from "../../data/contact";

const PRODUCT_SKILLS = [
  "Product Management",
  "Agile / Scrum",
  "User stories & backlog",
  "Stakeholdermanagement",
  "UX Research",
  "AI / Claude",
];

// The technical background that I build on as a Product Owner
const TECH_SKILLS = [
  "HTML",
  "CSS / SCSS",
  "JavaScript / TypeScript",
  "React",
  "Angular",
  "PHP / Laravel",
  "SQL",
  "Git",
  "UI/UX Design",
];

// Every number is counted from the data (see data/stats.js), so it can be
// checked against the other pages. The colors match the sections.
const STATS = [
  {
    key: "projects",
    value: projectCount,
    label: "Opgeleverde projecten",
    color: "var(--color-data-projects)",
  },
  {
    key: "clients",
    value: clientCount,
    label: "Opdrachtgevers waarvoor ik heb gebouwd",
    color: "var(--color-data-clients)",
  },
  {
    key: "months",
    value: workMonths,
    label: "Maanden werkervaring, stages en baan",
    color: "var(--color-data-work)",
  },
  {
    key: "degrees",
    value: degreeCount,
    label: "Diploma's: master en bachelor",
    color: "var(--color-data-study)",
  },
];

// What the visitor sees first: am I available, or what do I do right now?
function getStatusText() {
  if (OPEN_TO_WORK) return "Open voor nieuwe kansen";
  const current = jobs.find((job) => job.status === "active");
  return current ? `${current.title} bij ${current.subtitle}` : null;
}

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const status = getStatusText();

  usePageTitle("Product Owner");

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
          <p className="hero__pitch">
            Ik verbind gebruikers, business en development. Ik vertaal
            gebruikersbehoeften naar duidelijke requirements, prioriteer samen
            met stakeholders en het ontwikkelteam, en combineer mijn technische
            achtergrond met mijn kennis van UX en digitale producten.
          </p>

          <div className="hero__actions">
            <Button size="lg" icon={Mail} href={MAIL_LINK}>
              Neem contact op
            </Button>
            <Button
              as={Link}
              to="/beroep"
              variant="outline"
              size="lg"
              icon={Briefcase}
            >
              Mijn ervaring
            </Button>
            <div className="hero__social">
              <Button
                variant="outline"
                size="lg"
                icon={User}
                onClick={() => setIsModalOpen(true)}
              >
                Over mij
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconOnly
                icon={Linkedin}
                href={LINKEDIN_URL}
                external
                aria-label="LinkedIn"
                title="LinkedIn"
              />
              <Button
                variant="outline"
                size="lg"
                iconOnly
                icon={Github}
                href={GITHUB_URL}
                external
                aria-label="GitHub"
                title="GitHub"
              />
            </div>
          </div>

          <ul className="hero__facts">
            <li>
              <span className="hero__fact-label">Locatie</span>
              <span className="hero__fact-value">{LOCATION}</span>
            </li>
            <li>
              <span className="hero__fact-label">Opleiding</span>
              <span className="hero__fact-value">{DEGREE}</span>
            </li>
            <li>
              <span className="hero__fact-label">Ervaring</span>
              <span className="hero__fact-value">Veel ervaring met AI</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <HeroPhoto />
        </div>
      </section>

      <section
        className="home-section home-section--band"
        aria-labelledby="approach-title"
      >
        <SectionHeading
          eyebrow="Werkwijze"
          title="Hoe ik als Product Owner werk"
          subtitle="Vijf stappen waarin ik waarde toevoeg aan jouw team."
          id="approach-title"
        />
        <StepSentence parts={APPROACH_SENTENCE} steps={WORKING_STEPS} />
        <p className="home__more-link">
          <Link to="/werkwijze">
            Lees per stap wat ik doe, met drie voorbeelden in cijfers
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </section>

      <div className="home-section">
        <AboutTeaser onOpen={() => setIsModalOpen(true)} />
      </div>

      <section className="home-section" aria-labelledby="routes-title">
        <SectionHeading
          eyebrow="Portfolio"
          title="Verken mijn werk"
          id="routes-title"
        />
        <nav className="home__routes" aria-label="Pagina's">
          <RouteCard
            to="/werkwijze"
            theme="approach"
            icon={Compass}
            number="01"
            title="Werkwijze"
            text="Hoe ik werk als Product Owner, met drie voorbeelden"
          />
          <RouteCard
            to="/beroep"
            theme="profession"
            icon={Briefcase}
            number="02"
            title="Beroep"
            text="Mijn rol als Product Owner en de ervaring die daaraan voorafging"
          />
          <RouteCard
            to="/opleiding"
            theme="education"
            icon={GraduationCap}
            number="03"
            title="Opleiding"
            text="Onderzoek, UX en software: de basis onder mijn werk"
          />
          <RouteCard
            to="/projecten"
            theme="projects"
            icon={Folder}
            number="04"
            title="Projecten"
            text="Producten die ik heb ontworpen en gebouwd"
          />
        </nav>
      </section>

      <section className="home-section" aria-labelledby="skills-title">
        <SectionHeading
          eyebrow="Vaardigheden"
          title="Product en techniek"
          subtitle="Wat ik als Product Owner meeneem uit mijn technische achtergrond"
          id="skills-title"
        />

        <div className="skill-group">
          <h3 className="skill-group__title">Product</h3>
          <ul className="skills">
            {PRODUCT_SKILLS.map((label) => (
              <li className="skills__item" key={label}>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="skill-group">
          <h3 className="skill-group__title">Technische achtergrond</h3>
          <ul className="skills skills--neutral">
            {TECH_SKILLS.map((label) => (
              <li className="skills__item" key={label}>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section">
        <StatGrid>
          {STATS.map((stat) => (
            <StatCard
              key={stat.key}
              value={stat.value}
              label={stat.label}
              color={stat.color}
            />
          ))}
        </StatGrid>
      </section>

      <div className="home-section">
        <CtaPanel
          title="Heb je een product dat beter kan?"
          text="Of wil je simpelweg contact met mij opnemen? Ik sta altijd open voor een praatje!"
        >
          <Button variant="light" size="lg" icon={Mail} href={MAIL_LINK}>
            Stuur e-mail
          </Button>
          <Button
            variant="light"
            size="lg"
            icon={Linkedin}
            href={LINKEDIN_URL}
            external
          >
            LinkedIn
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
