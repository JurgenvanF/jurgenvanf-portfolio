import "./ProcessSteps.scss";

// A numbered way of working: a large number, a title and a short text per step
export default function ProcessSteps({ steps }) {
  return (
    <ol className="process-steps">
      {steps.map((step, index) => (
        <li className="process-steps__item" key={step.title}>
          <span className="process-steps__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="process-steps__title">{step.title}</h3>
          <p className="process-steps__text">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
