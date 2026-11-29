import "./PageHeader.scss";

// Icon, title and subtitle at the top of a section page.
// The accent colors come from the surrounding data-theme.
export default function PageHeader({ icon, title, subtitle }) {
  const Icon = icon;

  return (
    <header className="page-header">
      <Icon className="page-header__icon" aria-hidden="true" />
      <h1 className="page-header__title">{title}</h1>
      <p className="page-header__subtitle">{subtitle}</p>
    </header>
  );
}
