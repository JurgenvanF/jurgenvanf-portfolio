import "./JobCard.scss";
import { Briefcase, TrendingUp, User } from "lucide-react";

import Card from "../../components/card/Card.jsx";
import CardHeader from "../../components/card/card-header/CardHeader.jsx";
import CardBody from "../../components/card/card-body/CardBody.jsx";
import CardFocus from "../../components/card/card-focus/CardFocus.jsx";
import CardList from "../../components/card/card-list/CardList.jsx";
import CardTags from "../../components/card/card-tags/CardTags.jsx";
import Button from "../../components/button/Button.jsx";

// A job on the timeline. job.status is either "active" (current job: green
// dot with a pulsing ring) or "inactive" (grey dot, no ring).
export default function JobCard({ job, onOpenProfile }) {
  const isActive = job.status === "active";

  return (
    <article className="job" id={job.id}>
      {isActive && <span className="sr-only">Huidige functie</span>}
      <div className="job__marker" aria-hidden="true">
        <span
          className={`job__marker-dot ${isActive ? "" : "job__marker-dot--inactive"}`}
        />
        {isActive && <span className="job__marker-ring" />}
      </div>

      <Card>
        <CardHeader
          title={job.title}
          subtitle={job.subtitle}
          tag={job.tag}
          location={job.location}
          date={job.date}
        />

        <CardBody>
          <p className="card-body__description">{job.description}</p>

          {job.profile && (
            <Button
              variant="accent"
              size="sm"
              icon={User}
              className="job__profile-button"
              onClick={onOpenProfile}
            >
              Over Mij
            </Button>
          )}

          {job.relevance && (
            <CardFocus title="Product Owner-perspectief">
              {job.relevance}
            </CardFocus>
          )}

          <CardList
            icon={Briefcase}
            title="Verantwoordelijkheden"
            items={job.responsibilities}
          />
          <CardList
            icon={TrendingUp}
            title="Prestaties"
            items={job.achievements}
            checkmark
          />
          <CardTags title="Technologieën" items={job.tech} />
        </CardBody>
      </Card>
    </article>
  );
}
