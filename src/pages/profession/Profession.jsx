import "./Profession.scss";
import { useState } from "react";
import { Briefcase, Clock, GraduationCap, Layers } from "lucide-react";

import jobs from "../../data/jobs/jobs.js";
import PageHeader from "../../components/page-header/PageHeader.jsx";
import SectionHeading from "../../components/section-heading/SectionHeading.jsx";
import StatCard, { StatGrid } from "../../components/stat-card/StatCard.jsx";
import ProfileModal from "../../components/profile-modal/ProfileModal.jsx";
import JobCard from "./JobCard.jsx";
import usePageTitle from "../../hooks/usePageTitle.js";

const SUMMARY = [
  { key: "years", icon: Clock, value: "5+", label: "Jaren codeer ervaring", color: "var(--color-data-years)" },
  { key: "stages", icon: GraduationCap, value: "2", label: "Voltooide stages", color: "var(--color-data-lines)" },
  { key: "tech", icon: Layers, value: "10", label: "Technologieën gebruikt", color: "var(--color-data-projects)" },
];

function Profession() {
  usePageTitle("Beroep");

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div data-theme="profession">
      <PageHeader
        icon={Briefcase}
        title="Beroep"
        subtitle="Dit is mijn werkervaring!"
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
              icon={item.icon}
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
