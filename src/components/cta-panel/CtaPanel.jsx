import "./CtaPanel.scss";

// A call to action: a large serif title and text on the left, buttons on the right.
export default function CtaPanel({ title, text, children }) {
  return (
    <section className="cta-panel">
      <div className="cta-panel__content">
        <h2 className="cta-panel__title">{title}</h2>
        <p className="cta-panel__text">{text}</p>
      </div>
      <div className="cta-panel__actions">{children}</div>
    </section>
  );
}
