import { Link } from "react-router-dom";
import { Award, FileText, ArrowRight } from "lucide-react";

import Card from "../../components/card/Card.jsx";
import CardHeader from "../../components/card/card-header/CardHeader.jsx";
import CardBody from "../../components/card/card-body/CardBody.jsx";
import CardFocus from "../../components/card/card-focus/CardFocus.jsx";
import CardList from "../../components/card/card-list/CardList.jsx";
import CardTags from "../../components/card/card-tags/CardTags.jsx";
import Accordion from "../../components/accordion/Accordion.jsx";

// "Label: text" renders the label in bold on its own line
function ListItemText({ text }) {
  const colon = text.indexOf(":");
  if (colon === -1) return text;

  return (
    <>
      <strong>
        {text.slice(0, colon)}: <br />
      </strong>
      {text.slice(colon + 1)}
    </>
  );
}

function AccordionLink({ link, title, onOpenPdf }) {
  if (link.startsWith("http")) {
    return (
      <button
        type="button"
        className="accordion__link"
        onClick={() => onOpenPdf({ url: link, title })}
      >
        <FileText size={16} aria-hidden="true" />
        Bekijk de volledige scriptie
      </button>
    );
  }

  return (
    <Link to={link} className="accordion__link">
      Bekijk de beroep-pagina voor meer informatie
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export default function StudyCard({ study, openId, onToggle, onOpenPdf }) {
  return (
    <Card>
      <CardHeader
        title={study.title}
        subtitle={study.subtitle}
        tag={study.tag}
        location={study.location}
        date={study.date}
        logo={study.logo}
      />

      <CardBody>
        <div className="study-intro">
          <p className="card-body__description">{study.description}</p>

          <div className="study-intro__grid">
            {study.photo && (
              <figure className="study-intro__figure">
                <img
                  src={study.photo.src}
                  alt={study.photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{study.photo.caption}</figcaption>
              </figure>
            )}

            <div className="study-intro__side">
              <CardFocus title="Specialisatie">{study.focus}</CardFocus>
              <CardList icon={Award} title="Prestaties" items={study.list} />
            </div>
          </div>
        </div>

        {study.accordionSections?.map((section) => (
          <div key={section.sectionTitle}>
            <div className="accordion__section-title">
              {section.sectionTitle}
            </div>

            {section.items.map((item) => {
              const itemId = `${study.id}-${item.title}`;

              return (
                <Accordion
                  key={itemId}
                  sectionTitle={item.title}
                  isOpen={openId === itemId}
                  onToggle={() => onToggle(itemId)}
                >
                  {item.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="accordion__content-text">
                      {paragraph}
                    </p>
                  ))}

                  {item.list && (
                    <ul className="accordion__content-list">
                      {item.list.map((entry) => (
                        <li key={entry} className="accordion__content-list-item">
                          <ListItemText text={entry} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.link && (
                    <AccordionLink
                      link={item.link}
                      title={item.linkTitle}
                      onOpenPdf={onOpenPdf}
                    />
                  )}
                </Accordion>
              );
            })}
          </div>
        ))}

        <CardTags title="Kernvakken" items={study.courses} />
      </CardBody>
    </Card>
  );
}
