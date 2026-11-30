import "./Approach.scss";
import { Compass, Mail } from "lucide-react";

import {
  WORKING_STEPS,
  CASES,
  VALUE_POINTS,
  OWN_TOOLS,
  RESULTS,
} from "../../data/way-of-working.js";
import PageHeader from "../../components/page-header/PageHeader.jsx";
import SectionHeading from "../../components/section-heading/SectionHeading.jsx";
import ProcessSteps from "../../components/process-steps/ProcessSteps.jsx";
import StatCard, { StatGrid } from "../../components/stat-card/StatCard.jsx";
import CtaPanel from "../../components/cta-panel/CtaPanel.jsx";
import Button from "../../components/button/Button.jsx";
import usePageTitle from "../../hooks/usePageTitle.js";
import { MAIL_LINK } from "../../data/contact.js";

function Approach() {
  usePageTitle("Werkwijze");

  return (
    <div data-theme="approach">
      <PageHeader
        icon={Compass}
        hero
        label="Werkwijze"
        title="Eerst begrijpen, dan bouwen"
        subtitle="Waar ik waarde toevoeg in het productproces, hoe ik dat doe en wat het oplevert."
        aside={
          <StatGrid className="stat-grid--stacked">
            {RESULTS.map((item) => (
              <StatCard
                key={item.label}
                value={item.value}
                label={item.label}
                color="var(--accent-title)"
              />
            ))}
          </StatGrid>
        }
      />

      <section className="approach__section" aria-labelledby="steps-title">
        <SectionHeading
          eyebrow="Aanpak"
          title="Waar ik waarde toevoeg: vijf stappen"
          subtitle="Bij elke stap zie je wat ik doe en wat het jouw team oplevert."
          id="steps-title"
        />
        <ProcessSteps steps={WORKING_STEPS} />
      </section>

      <section
        className="approach__section approach__section--band"
        aria-labelledby="cases-title"
      >
        <SectionHeading
          eyebrow="Voorbeelden"
          title="Drie keer: wat ik zag, koos en opleverde"
          subtitle="Voorbeelden van hoe ik waarde toevoegde, steeds met een keuze die je kunt nalopen en een resultaat in cijfers."
          id="cases-title"
        />

        <div className="approach__cases">
          {CASES.map((item, index) => (
            <article className="approach-case" key={item.title}>
              <header className="approach-case__header">
                <span className="approach-case__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="approach-case__title">{item.title}</h3>
              </header>

              <div className="approach-case__grid">
                <div>
                  <h4 className="approach-case__label">Wat ik zag</h4>
                  <p>{item.saw}</p>
                </div>
                <div>
                  <h4 className="approach-case__label">Wat ik koos</h4>
                  <p>{item.chose}</p>
                </div>
                <div className="approach-case__result">
                  <h4 className="approach-case__label">Wat het opleverde</h4>
                  <p className="approach-case__result-main">{item.result}</p>
                  <p>{item.outcome}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach__section" aria-labelledby="principles-title">
        <SectionHeading
          eyebrow="Waarde"
          title="Wat ik toevoeg aan een team"
          id="principles-title"
        />
        <div className="approach__principles">
          {VALUE_POINTS.map((item) => (
            <article className="approach__principle" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="approach__section approach__section--band"
        aria-labelledby="tools-title"
      >
        <SectionHeading
          eyebrow="Zelf bouwen"
          title="Een Product Owner die ook zelf kan bouwen"
          subtitle="Met mijn technische achtergrond en AI maak ik zelf het gereedschap dat ik nodig heb, in plaats van erop te wachten."
          id="tools-title"
        />
        <div className="approach__tools">
          {OWN_TOOLS.map((tool) => (
            <article className="approach__tool" key={tool.title}>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="approach__section approach__section--last">
        <CtaPanel
          title="Benieuwd hoe dit bij jouw product zou werken?"
          text="Ik denk graag mee over wat gebruikers nodig hebben en wat je als eerste moet bouwen."
        >
          <Button variant="light" size="lg" icon={Mail} href={MAIL_LINK}>
            Neem contact op
          </Button>
        </CtaPanel>
      </div>
    </div>
  );
}

export default Approach;
