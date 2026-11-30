import { useRef, useId } from "react";
import "./ProjectCard.scss";
import {
  Github,
  ExternalLink,
  Youtube,
  MonitorCheck,
  Lock,
  Info,
  X,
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

function Actions({ project }) {
  if (project.private) {
    return (
      <div className="project-card__private">
        <Lock size={18} aria-hidden="true" />
        <span>Dit project is privé</span>
      </div>
    );
  }

  return (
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
  );
}

function ProjectCard({ project }) {
  const { lead, rest } = splitDescription(project.description);
  const hasDetails = Boolean(rest) || project.highlights?.length > 0;
  const dialogRef = useRef(null);
  const titleId = useId();

  // A click on the dark area around the window closes it
  const closeOnBackdrop = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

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
          <button
            type="button"
            className="project-card__more"
            onClick={() => dialogRef.current.showModal()}
          >
            <Info size={16} aria-hidden="true" />
            Meer details
          </button>
        )}
      </div>

      <Actions project={project} />

      {hasDetails && (
        <dialog
          ref={dialogRef}
          className="project-dialog"
          aria-labelledby={titleId}
          onClick={closeOnBackdrop}
        >
          <div className="project-dialog__header">
            <img
              className="project-dialog__watermark"
              src={project.mark}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
            <div className="project-dialog__heading">
              <span className="project-dialog__type">{project.type}</span>
              <h3 id={titleId} className="project-dialog__title">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              className="project-dialog__close"
              onClick={() => dialogRef.current.close()}
              aria-label="Sluit"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="project-dialog__body">
            <p className="project-dialog__text">{lead}</p>
            {rest && <p className="project-dialog__text">{rest}</p>}

            {project.highlights?.length > 0 && (
              <>
                <h4 className="project-dialog__subtitle">Belangrijkste punten</h4>
                <ul className="project-dialog__highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <Actions project={project} />
        </dialog>
      )}
    </article>
  );
}

export default ProjectCard;
