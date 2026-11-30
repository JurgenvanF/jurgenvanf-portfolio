import "./ProcessSteps.scss";

// A numbered way of working: a large number, a title and a short text per step,
// and optionally an example. With numbers="label" every step shows its own
// label (for example a month) instead of a number.
export default function ProcessSteps({ steps, numbers = "index" }) {
  return (
    <ol className="process-steps">
      {steps.map((step, index) => (
        <li className="process-steps__item" key={step.title}>
          <span
            className={`process-steps__number ${numbers === "label" ? "process-steps__number--label" : ""}`}
            aria-hidden={numbers === "label" ? undefined : "true"}
          >
            {numbers === "label"
              ? step.label
              : String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="process-steps__title">{step.title}</h3>
          <p className="process-steps__text">{step.text}</p>
          {step.example && (
            <p className="process-steps__example">
              <span>Wat het oplevert</span>
              {step.example}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
