import "./Profession.scss";
import { useState } from "react";
import { Briefcase } from "lucide-react";

import jobs from "../../data/jobs/jobs.js";
import PageHeader from "../../components/page-header/PageHeader.jsx";
import ProfileModal from "../../components/profile-modal/ProfileModal.jsx";
import JobCard from "./JobCard.jsx";
import usePageTitle from "../../hooks/usePageTitle.js";

const SUMMARY = [
  { key: "years", value: "5+", label: "Jaren codeer ervaring" },
  { key: "projects", value: "2", label: "Voltooide stages" },
  { key: "tech", value: "10", label: "Technologieën gebruikt" },
];

function Profession() {
  usePageTitle("Beroep 💼");

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div data-theme="profession">
      <PageHeader
        icon={Briefcase}
        title="Beroep 💼"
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

      <section className="summary">
        <h2 className="summary__title">Samenvatting professionele skills</h2>
        <div className="summary__container">
          {SUMMARY.map((item) => (
            <div className="summary__item" key={item.key}>
              <span className={`summary__value summary__value--${item.key}`}>
                {item.value}
              </span>
              <div className="summary__label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <ProfileModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default Profession;
