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
  // No demo available: render nothing
  if (!demo) return null;

  // The visitor is already on this site
  if (demo.includes(SELF_HOST)) {
    return (
      <div className="project-card__action project-card__action--demo project-card__action--disabled">
        <MonitorCheck className="project-card__action-icon" aria-hidden="true" />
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
      className="project-card__action project-card__action--demo"
    >
      <Icon className="project-card__action-icon" aria-hidden="true" />
      {youtube ? "Demo" : "Open"}
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__type">{project.type}</div>
      <img
        className="project-card__picture"
        src={project.image}
        alt={project.alt}
        loading="lazy"
        decoding="async"
      />
      <h3 className="project-card__name">{project.title}</h3>
      <p className="project-card__description">{project.description}</p>

      {project.highlights?.length > 0 && (
        <>
          <p className="project-card__highlights-title">
            Belangrijkste punten
          </p>
          <ul className="project-card__highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {project.tech?.length > 0 && (
        <ul className="project-card__tech">
          {project.tech.map((tech) => (
            <li key={tech} className="project-card__tech-item">
              {tech}
            </li>
          ))}
        </ul>
      )}

      {project.private ? (
        <div className="project-card__private">
          <Lock aria-hidden="true" />
          <span className="project-card__private-text">
            Dit project is privé
          </span>
        </div>
      ) : (
        <div className="project-card__actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__action project-card__action--code"
            >
              <Github className="project-card__action-icon" aria-hidden="true" />
              Code
            </a>
          )}
          <DemoButton demo={project.demo} />
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
