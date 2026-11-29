import "./Education.scss";
import { useState } from "react";
import { GraduationCap } from "lucide-react";

import PageHeader from "../../components/page-header/PageHeader.jsx";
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
          {studies.map((study, index) => (
            <StudyCard
              key={study.id}
              photoLeft={index % 2 === 0}
              study={study}
              openId={openId}
              onToggle={toggleAccordion}
              onOpenPdf={setPdfUrl}
            />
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
