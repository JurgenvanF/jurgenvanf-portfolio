import "./CardTags.scss";

export default function CardTags({ title, items }) {
  if (!items?.length) return null;

  return (
    <div className="card-tags">
      <p className="card-tags__title">{title}</p>
      <ul className="card-tags__items">
        {items.map((item) => (
          <li key={item} className="card-tags__item">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
