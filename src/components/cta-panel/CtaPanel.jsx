import "./CtaPanel.scss";

// A call to action on the brand gradient: icon, serif title, text and buttons.
export default function CtaPanel({ icon, title, text, children }) {
  const Icon = icon;

  return (
    <section className="cta-panel">
      {Icon && <Icon className="cta-panel__icon" aria-hidden="true" />}
      <h2 className="cta-panel__title">{title}</h2>
      <p className="cta-panel__text">{text}</p>
      <div className="cta-panel__actions">{children}</div>
    </section>
  );
}
