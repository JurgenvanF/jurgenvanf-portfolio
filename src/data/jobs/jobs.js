// Official logos of the organisations, shown in the card header
import infodatekLogo from "../../assets/orgs/infodatek-mark.svg";
import nedbaseLogo from "../../assets/orgs/nedbase.svg";
import yoursurpriseLogo from "../../assets/orgs/yoursurprise-mark.svg";

const jobs = [
  {
    id: "infodatek",
    logo: infodatekLogo,
    status: "active",
    profile: false,
    title: "Product Owner",
    subtitle: "Infodatek",
    location: "Nederland",
    date: "Augustus 2026 - heden",
    tag: "Fulltime",
    description:
      "Sinds augustus 2026 ben ik Product Owner bij Infodatek, mijn eerste baan na mijn studie. Ik ben de eigenaar van een intern platform voor technische specialisten. Ik ontdek wat gebruikers echt nodig hebben, bepaal wat er gebouwd wordt en in welke volgorde, en zorg dat developers precies weten wat er van hen verwacht wordt. Waar nodig bouw ik zelf het gereedschap om dat werk te sturen.",
    focus: "Productontwikkeling",
    responsibilities: [
      "Gebruikers en stakeholders bevragen en hun wensen omzetten in duidelijke tickets",
      "Prioriteren in één geordende rij, met een vast afwegingskader",
      "Een jaarroadmap bijhouden en tot drie weken vooruit plannen",
      "Een idee tastbaar maken met een klikbaar voorbeeld voordat er gebouwd wordt",
      "Na oplevering navragen of het probleem echt is opgelost",
    ],
    achievements: [
      "Handmatig werk uit een belangrijk proces gehaald, met een duidelijk resultaat in cijfers",
      "Een ingewikkeld proces omgezet naar een eenvoudige tool, met een klikbaar voorbeeld vooraf",
      "Een roadmap met vaste datums ingevoerd, waar die eerder ontbraken",
      "Gebruikers bevraagd en hun wensen vastgelegd in profielen",
      "Mijn plannen gepresenteerd aan de directie",
    ],
    tech: ["Claude", "Agile / Scrum", "Roadmapping", "Prioriteren", "UX Research", "Product Management"],
  },
  {
    id: "nedbase",
    logo: nedbaseLogo,
    status: "inactive",
    profile: false,
    title: "Frontend Developer",
    subtitle: "Nedbase",
    location: "Middelburg, Nederland",
    date: "Februari 2024 - Juni 2024",
    tag: "Stage",
    description:
      "Tijdens mijn afstudeerstage bij Nedbase heb ik de basis gelegd voor MijnNedbase, een tool waarmee klanten een overzichtelijk dashboard krijgen van hun projecten, resultaten, financiën, contactpersonen en nog veel meer. Ik begon bij de vraag wat de klant echt nodig heeft: ik interviewde alle afdelingen, analyseerde de informatie en verwerkte feedback van klanten. Samen met het UX-team vertaalde ik die behoeften naar een ontwerp, dat ik daarna zelf bouwde in Angular.",
    focus: "Maatwerk",
    responsibilities: [
      "Interviews afnemen bij alle afdelingen om te bepalen welke informatie relevant is voor de klant",
      "Klantbehoeften en de haalbaarheid van de oplossing analyseren",
      "De behoeften samen met het UX-team vertalen naar een ontwerp",
      "Het ontwerp zelf realiseren in Angular, componentgebaseerd",
      "Een consistente en onderhoudbare basis neerzetten met de BEM-methodiek",
    ],
    achievements: [
      "Van klantvraag tot werkend eerste concept: de basis van MijnNedbase zelfstandig opgezet",
      "Klantfeedback verwerkt zodat het dashboard relevant en overzichtelijk bleef",
      "Nieuwe technieken in Angular en BEM-methodiek toegepast om herbruikbare componenten te creëren",
    ],
    tech: ["Angular", "TypeScript", "SCSS / BEM", "REST APIs", "Figma", "Git"],
  },
  {
    id: "yoursurprise",
    logo: yoursurpriseLogo,
    status: "inactive",
    profile: false,
    title: "Software Engineer",
    subtitle: "YourSurprise",
    location: "Zierikzee, Nederland",
    date: "September 2022 - Januari 2023",
    tag: "Stage",
    description:
      "Tijdens mijn stage bij YourSurprise werkte ik aan TIM (Theme Image Manager), onderdeel van hun Page Manager, een systeem om thema-afbeeldingen voor producten te beheren. Ik inventariseerde de wensen en de huidige werkwijze van verschillende afdelingen, ontwierp de interface en realiseerde het uploaden en koppelen van afbeeldingen via Bynder en het koppelen van combi-artikelen. Tests borgden de kwaliteit. Tot slot schreef ik een advies met wireflow voor vervolgstappen, zoals een afbeeldingplanner en gestructureerde opslag.",
    focus: "Webshop Development",
    responsibilities: [
      "Interviews houden met afdelingen om wensen en huidige workflow te inventariseren",
      "De wensen vertalen naar het ontwerp van TIM, inclusief sidebar en datavakken",
      "Productinformatie en afbeeldingen koppelen via SQL en integratie",
      "Functionaliteit opleveren voor het toevoegen, wijzigen en verwijderen van afbeeldingen",
      "De kwaliteit borgen met tests voor alle nieuwe functionaliteit (happy en unhappy paths)",
    ],
    achievements: [
      "TIM systeem opgezet om thema-afbeeldingen per product te beheren",
      "Integratie gerealiseerd met Bynder en bestaande productinformatie voor juiste afbeeldingskoppelingen",
      "Combi-artikelen succesvol gekoppeld zodat meerdere producten dezelfde afbeelding delen",
      "Advies met wireflow opgesteld voor toekomstig beheer en planning van afbeeldingen",
    ],
    tech: ["PHP", "SQL", "HTML / CSS", "MockFlow", "Git"],
  },
];

export default jobs;
