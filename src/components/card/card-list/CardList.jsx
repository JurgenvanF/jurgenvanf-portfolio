import "./CardList.scss";

// A titled bullet list. With "checkmark" the bullets are check marks.
export default function CardList({ icon: Icon, title, items, checkmark = false }) {
  if (!items?.length) return null;

  return (
    <div className="card-list">
      <p className="card-list__title">
        {Icon && <Icon size={20} aria-hidden="true" />}
        {title}
      </p>
      <ul className="card-list__items">
        {items.map((item) => (
          <li
            key={item}
            className={`card-list__item ${checkmark ? "card-list__item--check" : ""}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
