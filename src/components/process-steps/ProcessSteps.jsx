import "./ProcessSteps.scss";

// A numbered way of working: icon, title and a short text per step
export default function ProcessSteps({ steps }) {
  return (
    <ol className="process-steps">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <li
            className="process-steps__item"
            key={step.title}
            style={{ "--step-color": `var(--step-${index + 1})` }}
          >
            <span className="process-steps__number" aria-hidden="true">
              {index + 1}
            </span>
            <span className="process-steps__icon" aria-hidden="true">
              <Icon size={24} />
            </span>
            <h3 className="process-steps__title">{step.title}</h3>
            <p className="process-steps__text">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
