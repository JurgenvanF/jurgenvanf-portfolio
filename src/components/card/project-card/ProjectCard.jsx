import "./ProjectCard.scss";
import {
  Github,
  ExternalLink,
  Youtube,
  MonitorCheck,
  Lock,
} from "lucide-react";

const SELF_HOST = "jurgenvanfraeijenhove.nl";

function isYoutube(url) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function DemoButton({ demo }) {
  // Not defined at all: render nothing
  if (demo === undefined) return null;

  // Defined but unavailable
  if (!demo) {
    return (
      <div className="projects__button__demo hide">
        <ExternalLink className="projects__button__demo__icon" />
        Open
      </div>
    );
  }

  // The visitor is already on this site
  if (demo.includes(SELF_HOST)) {
    return (
      <div className="projects__button__demo disable">
        <MonitorCheck className="projects__button__demo__icon" />
        Je bent er al
      </div>
    );
  }

  const youtube = isYoutube(demo);
  const Icon = youtube ? Youtube : ExternalLink;

  return (
    <a
      href={demo}
      target="_blank"
      rel="noopener noreferrer"
      className="projects__button__demo"
    >
      <Icon className="projects__button__demo__icon" />
      {youtube ? "Demo" : "Open"}
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="projects__container__item">
      <div className="projects__type">{project.type}</div>
      <img
        className="projects__picture"
        src={project.image}
        alt={project.alt}
        loading="lazy"
        decoding="async"
      />
      <h3 className="projects__name">{project.title}</h3>
      <p className="projects__description">{project.description}</p>

      {project.highlights?.length > 0 && (
        <>
          <p className="projects__highlights">Belangrijkste punten</p>
          <ul className="projects__highlights__list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {project.tech?.length > 0 && (
        <div className="projects__tech">
          {project.tech.map((tech) => (
            <div key={tech} className="projects__tech__item">
              {tech}
            </div>
          ))}
        </div>
      )}

      {project.private ? (
        <div className="projects__private">
          <Lock className="projects__private__icon" />
          <span className="projects__private__text">Dit project is privé</span>
        </div>
      ) : (
        <div className="projects__button">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="projects__button__github"
            >
              <Github className="projects__button__github__icon" />
              Code
            </a>
          )}
          <DemoButton demo={project.demo} />
        </div>
      )}
    </div>
  );
}

export default ProjectCard;
