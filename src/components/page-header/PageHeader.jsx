import "./PageHeader.scss";

// Label, large title and subtitle at the top of a section page, with an
// optional photo on the right. The accent colors come from the surrounding
// data-theme.
export default function PageHeader({ icon, label, title, subtitle, image }) {
  const Icon = icon;

  return (
    <header className={`page-header ${image ? "page-header--with-image" : ""}`}>
      <div className="page-header__text">
        <p className="page-header__eyebrow">
          <Icon size={18} aria-hidden="true" />
          {label}
        </p>
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__subtitle">{subtitle}</p>
      </div>

      {image && (
        <figure className="page-header__figure">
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
