import "./Profession.scss";
import { useState } from "react";
import { Briefcase } from "lucide-react";

import notesPhoto from "../../assets/backlog-notes.jpg";
import jobs from "../../data/jobs/jobs.js";
import PageHeader from "../../components/page-header/PageHeader.jsx";
import SectionHeading from "../../components/section-heading/SectionHeading.jsx";
import StatCard, { StatGrid } from "../../components/stat-card/StatCard.jsx";
import ProfileModal from "../../components/profile-modal/ProfileModal.jsx";
import JobCard from "./JobCard.jsx";
import usePageTitle from "../../hooks/usePageTitle.js";
import { employerCount, internshipCount, workMonths } from "../../data/stats.js";

const SUMMARY = [
  { key: "employers", value: employerCount, label: "Organisaties waar ik heb gewerkt", color: "var(--color-data-work)" },
  { key: "internships", value: internshipCount, label: "Afgeronde stages", color: "var(--color-data-study)" },
  { key: "months", value: workMonths, label: "Maanden werkervaring", color: "var(--color-data-work)" },
];

function Profession() {
  usePageTitle("Beroep");

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div data-theme="profession">
      <PageHeader
        icon={Briefcase}
        label="Beroep"
        image={{
          src: notesPhoto,
          alt: "Oranje en blauwe plaknotities op een whiteboard",
          credit: "Foto: Paymo, Unsplash",
        }}
        title="Van developer naar Product Owner"
        subtitle="Mijn werkervaring: eerst bouwde ik zelf, nu bepaal ik samen met gebruikers en het team waar we aan bouwen."
      />

      <section className="profession__container">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onOpenProfile={() => setIsModalOpen(true)}
          />
        ))}
      </section>

      <section className="profession__summary" aria-labelledby="summary-title">
        <SectionHeading
          eyebrow="In het kort"
          title="Samenvatting professionele skills"
          id="summary-title"
        />
        <StatGrid>
          {SUMMARY.map((item) => (
            <StatCard
              key={item.key}
              value={item.value}
              label={item.label}
              color={item.color}
            />
          ))}
        </StatGrid>
      </section>

      <ProfileModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default Profession;
