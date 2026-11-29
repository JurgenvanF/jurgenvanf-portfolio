import "./Projects.scss";
import { Folder, Github } from "lucide-react";

import projects from "../../data/projects/projects";
import PageHeader from "../../components/page-header/PageHeader";
import ProjectCard from "../../components/card/project-card/ProjectCard";
import CtaPanel from "../../components/cta-panel/CtaPanel";
import Button from "../../components/button/Button";
import usePageTitle from "../../hooks/usePageTitle";
import { GITHUB_URL } from "../../data/contact";

function Projects() {
  usePageTitle("Projecten");

  return (
    <div data-theme="projects">
      <PageHeader
        icon={Folder}
        label="Projecten"
        title="Producten die ik heb gebouwd"
        subtitle="Ze vormen de basis van hoe ik nu als Product Owner naar development kijk."
      />

      <section className="projects__container">
        <div className="projects__items">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <CtaPanel
        title="Wil je meer zien?"
        text="Bekijk mijn GitHub profiel voor meer projecten en bijdragen tijdens mijn studie."
      >
        <Button
          variant="light"
          size="lg"
          icon={Github}
          href={GITHUB_URL}
          external
        >
          Bekijk GitHub profiel
        </Button>
      </CtaPanel>
    </div>
  );
}

export default Projects;
