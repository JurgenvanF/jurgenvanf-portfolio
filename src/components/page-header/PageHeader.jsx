import "./PageHeader.scss";

// Label, large title and subtitle at the top of a section page, with an
// optional photo or other content ("aside") on the right. The accent colors
// come from the surrounding data-theme.
export default function PageHeader({
  icon,
  label,
  title,
  subtitle,
  image,
  aside,
}) {
  const Icon = icon;
  const wide = Boolean(image?.wide);

  return (
    <header
      className={`page-header ${(image && !wide) || aside ? "page-header--with-image" : ""}`}
    >
      <div className="page-header__text">
        <p className="page-header__eyebrow">
          <Icon size={18} aria-hidden="true" />
          {label}
        </p>
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__subtitle">{subtitle}</p>
      </div>

      {aside && <div className="page-header__aside">{aside}</div>}

      {image && (
        <figure
          className={`page-header__figure ${wide ? "page-header__figure--wide" : ""}`}
        >
          <img
            className="page-header__image"
            src={image.src}
            alt={image.alt}
            decoding="async"
          />
          {image.credit && (
            <figcaption className="page-header__credit">{image.credit}</figcaption>
          )}
        </figure>
      )}
    </header>
  );
}
