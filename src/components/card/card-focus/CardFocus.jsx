import "./CardFocus.scss";

export default function CardFocus({ title, children }) {
  return (
    <div className="card-focus">
      <p className="card-focus__title">{title}</p>
      <p className="card-focus__content">{children}</p>
    </div>
  );
}
