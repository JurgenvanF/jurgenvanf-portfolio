import "./Button.scss";

// A pill button that renders as a link (when "href" is given), as any other
// component such as a router Link ("as"), or as a <button>.
// Variants: primary (gradient), outline (neutral), accent (purple), light (white).
export default function Button({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconOnly = false,
  as: Component,
  href,
  external = false,
  className = "",
  children,
  ...props
}) {
  const classes =
    `button button--${variant} button--${size} ${iconOnly ? "button--icon" : ""} ${className}`.trim();
  const content = (
    <>
      {Icon && <Icon className="button__icon" aria-hidden="true" />}
      {children}
    </>
  );

  if (Component) {
    return (
      <Component className={classes} {...props}>
        {content}
      </Component>
    );
  }

  if (href) {
    const externalProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a href={href} className={classes} {...externalProps} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
