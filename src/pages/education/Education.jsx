import "./Education.scss";
import { useState } from "react";
import { GraduationCap } from "lucide-react";

import PageHeader from "../../components/page-header/PageHeader.jsx";
import PdfModal from "../../components/pdf-modal/PdfModal.jsx";
import StudyCard from "./StudyCard.jsx";
import studies from "../../data/studies/studies.js";
import usePageTitle from "../../hooks/usePageTitle.js";

function Education() {
  usePageTitle("Opleiding 🎓");

  // Only one accordion item is open at a time, across all studies
  const [openId, setOpenId] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);

  const toggleAccordion = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div data-theme="education">
      <PageHeader
        icon={GraduationCap}
        title="Opleiding 🎓"
        subtitle="Deze opleidingen heb ik gevolgd!"
      />

      <section className="education__container">
        <h2 className="education__container__title">
          <GraduationCap className="education__container__icon" aria-hidden="true" />
          <span>Academische Diplomas</span>
        </h2>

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

      <PdfModal
        isOpen={pdfUrl !== null}
        onClose={() => setPdfUrl(null)}
        pdfUrl={pdfUrl ?? ""}
      />
    </div>
  );
}

export default Education;
