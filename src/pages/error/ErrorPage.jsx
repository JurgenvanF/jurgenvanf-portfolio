import "./ErrorPage.scss";

// The shared layout of the error pages (404, 500): a large faint code in the
// background, a title with text and actions, a user story and a photo.
export default function ErrorPage({
  code,
  label,
  title,
  text,
  story,
  photo,
  children,
}) {
  return (
    <div className="error-page">
      <span className="error-page__watermark" aria-hidden="true">
        {code}
      </span>

      <div className="error-page__content">
        <p className="error-page__label">{label}</p>
        <h1 className="error-page__title">{title}</h1>
        <p className="error-page__text">{text}</p>
        <div className="error-page__actions">{children}</div>

        <aside className="error-page__story">
          <p className="error-page__story-label">{story.label}</p>
          <p className="error-page__story-text">{story.text}</p>
          <p className="error-page__story-criterion">{story.criterion}</p>
          <p className="error-page__story-status">
            <span>Status</span> {story.status}
          </p>
        </aside>
      </div>

      <figure className="error-page__figure">
        <img src={photo.src} alt={photo.alt} decoding="async" />
        <figcaption>{photo.caption}</figcaption>
      </figure>
    </div>
  );
}
