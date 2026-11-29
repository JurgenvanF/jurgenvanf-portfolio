import "./ProjectCard.scss";
import {
  Github,
  ExternalLink,
  Youtube,
  MonitorCheck,
  Lock,
  ChevronDown,
} from "lucide-react";

const SELF_HOST = "jurgenvanfraeijenhove.nl";

function isYoutube(url) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

// The first sentence works as a short summary, the rest goes into the details
function splitDescription(description) {
  const end = description.indexOf(". ");
  if (end === -1) return { lead: description, rest: "" };
  return {
    lead: description.slice(0, end + 1),
    rest: description.slice(end + 2),
  };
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
  const { lead, rest } = splitDescription(project.description);
  const hasDetails = Boolean(rest) || project.highlights?.length > 0;

  return (
    <article className="project-card">
      <div className="project-card__media">
        <span className="project-card__type">{project.type}</span>
        <img
          className="project-card__picture"
          src={project.image}
          alt={project.alt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__name">{project.title}</h3>
        <p className="project-card__lead">{lead}</p>

        {project.tech?.length > 0 && (
          <ul className="project-card__tech">
            {project.tech.map((tech) => (
              <li key={tech} className="project-card__tech-item">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasDetails && (
          <details className="project-card__details">
            <summary className="project-card__summary">
              <span className="project-card__summary-open">Meer details</span>
              <span className="project-card__summary-close">Minder details</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>

            {rest && <p className="project-card__description">{rest}</p>}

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
          </details>
        )}
      </div>

      {project.private ? (
        <div className="project-card__private">
          <Lock size={18} aria-hidden="true" />
          <span>Dit project is privé</span>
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
