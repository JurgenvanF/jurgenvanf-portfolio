import "./Education.scss";
import { useState } from "react";
import { GraduationCap } from "lucide-react";

import PageHeader from "../../components/page-header/PageHeader.jsx";
import SectionHeading from "../../components/section-heading/SectionHeading.jsx";
import PdfModal from "../../components/pdf-modal/PdfModal.jsx";
import StudyCard from "./StudyCard.jsx";
import diplomaPhoto from "../../assets/diploma-signing.jpg";
import studies from "../../data/studies/studies.js";
import usePageTitle from "../../hooks/usePageTitle.js";

function Education() {
  usePageTitle("Opleiding");

  // Only one accordion item is open at a time, across all studies
  const [openId, setOpenId] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);

  const toggleAccordion = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div data-theme="education">
      <PageHeader
        icon={GraduationCap}
        label="Opleiding"
        image={{
          src: diplomaPhoto,
          alt: "Jurgen van Fraeijenhove bij het ondertekenen van zijn diploma",
        }}
        title="De basis onder mijn werk"
        subtitle="Onderzoek, UX en software: de opleidingen waarop mijn werk als Product Owner rust."
      />

      <section className="education__container">
        <div className="education__container__items">
          {studies.map((study) => (
            <StudyCard
              key={study.id}
              study={study}
              openId={openId}
              onToggle={toggleAccordion}
              onOpenPdf={setPdfUrl}
            />
          ))}
        </div>
      </section>

      <section className="education__gallery" aria-labelledby="gallery-title">
        <SectionHeading
          eyebrow="Afstuderen"
          title="Twee afstudeerdagen"
          id="gallery-title"
        />
        <div className="education__photos">
          {studies
            .filter((study) => study.photo)
            .map((study) => (
              <figure className="education__photo" key={study.id}>
                <img
                  src={study.photo.src}
                  alt={study.photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{study.photo.caption}</figcaption>
              </figure>
            ))}
        </div>
      </section>

      <PdfModal
        isOpen={pdfUrl !== null}
        onClose={() => setPdfUrl(null)}
        pdfUrl={pdfUrl ?? ""}
      />
    </div>
  );
}

export default Education;
