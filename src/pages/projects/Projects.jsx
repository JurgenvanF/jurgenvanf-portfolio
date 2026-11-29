import "./Projects.scss";
import { Folder, Github, Code2 } from "lucide-react";

import projects from "../../data/projects/projects";
import PageHeader from "../../components/page-header/PageHeader";
import ProjectCard from "../../components/card/project-card/ProjectCard";
import Button from "../../components/button/Button";
import usePageTitle from "../../hooks/usePageTitle";
import { GITHUB_URL } from "../../data/contact";

function Projects() {
  usePageTitle("Projecten 🎨");

  return (
    <div data-theme="projects">
      <PageHeader
        icon={Folder}
        title="Projecten 🎨"
        subtitle="Dit zijn een aantal grote projecten die ik gedaan heb!"
      />

      <section className="projects__container">
        <div className="projects__items">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="projects__github">
        <Code2 className="projects__github-icon" aria-hidden="true" />
        <h2 className="projects__github-title">Wil je meer zien?</h2>
        <p className="projects__github-description">
          Bekijk mijn GitHub profiel voor meer projecten en bijdragen tijdens
          mijn studie
        </p>
        <Button variant="light" icon={Github} href={GITHUB_URL} external>
          Bekijk GitHub profiel
        </Button>
      </section>
    </div>
  );
}

export default Projects;
