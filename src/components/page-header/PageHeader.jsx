import "./PageHeader.scss";

// Label, large title and subtitle at the top of a section page.
// The accent colors come from the surrounding data-theme.
export default function PageHeader({ icon, label, title, subtitle }) {
  const Icon = icon;

  return (
    <header className="page-header">
      <p className="page-header__eyebrow">
        <Icon size={18} aria-hidden="true" />
        {label}
      </p>
      <h1 className="page-header__title">{title}</h1>
      <p className="page-header__subtitle">{subtitle}</p>
    </header>
  );
}
