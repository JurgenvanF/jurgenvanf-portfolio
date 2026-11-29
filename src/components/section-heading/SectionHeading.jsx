import "./SectionHeading.scss";

// Heading for a section of a page: small label, title and optional subtitle.
export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  );
}
