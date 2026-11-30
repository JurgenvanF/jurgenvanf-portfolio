// Official logos of the schools, shown in the card header
import tilburgLogo from "../../assets/orgs/tilburg-mark.svg";
import hzLogo from "../../assets/orgs/hz-mark.svg";
import tilburgClass from "../../assets/class-tilburg.jpg";
import hzClass from "../../assets/class-hz.jpg";

const studies = [
  {
    id: "tilburg-university",
    logo: tilburgLogo,
    photo: {
      src: tilburgClass,
      alt: "De afgestudeerden van Tilburg University met hun diploma's op het gras",
      caption: "De afstudeerklas van Tilburg University",
    },
    title: "MSc Communicatie- en Informatiewetenschappen",
    subtitle: "Tilburg University",
    tag: "Master",
    location: "Tilburg, Nederland",
    date: "Augustus 2024 - Februari 2026",
    description:
      "In mijn master leerde ik hoe je digitale producten maakt die aansluiten bij echte gebruiksbehoeften, en hoe je dat onderbouwt met onderzoek in plaats van aannames. Gebruikerservaring, interactieontwerp en menselijke cognitie stonden centraal. Door prototyping, evaluatiemethoden en nieuwe technologie zoals virtual reality kan ik concepten niet alleen bedenken, maar ook testen en verbeteren. Mijn scriptie met 111 deelnemers is daar het voorbeeld van.",
    focus: "New Media Design",
    list: [
      "Onderzoek uitvoeren en rapporteren op universitair niveau, om keuzes te onderbouwen",
      "Effecten van digitale media op gebruikers kritisch analyseren",
      "Psychologische inzichten toepassen in interactieontwerp en storytelling",
      "Experimenteren met innovatieve technologie zoals VR",
    ],
    accordionSections: [
      {
        sectionTitle: "Scriptie",
        items: [
          {
            title: "Visual Congruence in Interface Design",
            paragraphs: [
              "Voor mijn master New Media Design aan Tilburg University onderzocht ik hoe visuele kenmerken van knoppen, specifiek kleur en vorm, beïnvloeden hoe duidelijk gebruikers een knop vinden. In digitale interfaces moeten mensen vaak snel beslissen wat een knop doet, nog voordat ze de tekst goed lezen.",
              "In een experimentele studie met 111 deelnemers testte ik verschillende combinaties van kleuren, vormen en taaktypes (bijv. positieve of negatieve acties). De resultaten laten zien dat knoppen vooral duidelijker worden wanneer hun visuele uitstraling past bij de betekenis van de taak (congruentie). Alleen een “visuele match” tussen kleur en vorm was niet genoeg om duidelijkheid te vergroten. Wanneer kleur en vorm met elkaar in conflict waren, bleek kleur een sterkere invloed te hebben dan vorm.",
              "Deze inzichten helpen designers bij het maken van knoppen die sneller en intuïtiever begrepen worden, wat kan bijdragen aan gebruiksvriendelijkere en betrouwbaardere interfaces.",
            ],
            list: [
              "H1 (visuele match tussen kleur en vorm verhoogt duidelijkheid) werd niet ondersteund: Knoppen waarvan kleur en vorm visueel bij elkaar pasten, werden niet als duidelijker ervaren dan visueel mismatched knoppen.",
              "H2 (visuele congruentie met de taak verhoogt duidelijkheid) werd wél ondersteund: Knoppen waarvan het visuele ontwerp aansloot bij de betekenis van de taak (bijv. een “positieve” knop voor een positieve actie) werden significant duidelijker gevonden.",
              "Exploratieve vraag: Wanneer kleur en vorm met elkaar in conflict waren, had kleur een duidelijk sterkere invloed op ervaren duidelijkheid dan vorm.",
            ],
            link: "https://drive.google.com/file/d/1F6wOfVD4yq90sjVhUr1LKp0i213hlp53/preview",
            linkTitle: "Masterscriptie: Visual Congruence in Interface Design",
          },
        ],
      },
    ],
    courses: [
      "Design Research",
      "Responsible UX Design",
      "Virtual, Augmented and Mixed Reality",
      "Digital Inequality",
      "Psychology of Creativity",
      "The Human Mind in the Digital World",
    ],
  },
  {
    id: "hz-university-of-applied-sciences",
    logo: hzLogo,
    photo: {
      src: hzClass,
      alt: "De afgestudeerden van HZ gooien hun afstudeerhoeden in de lucht",
      caption: "De afstudeerklas van HZ",
    },
    title: "HBO-ICT",
    subtitle: "HZ, University of Applied Sciences",
    tag: "Bachelor",
    location: "Middelburg, Nederland",
    date: "Augustus 2019 - Juni 2024",
    description:
      "Tijdens HBO-ICT werkte ik in teams aan echte projecten voor opdrachtgevers. Ik leerde niet alleen bouwen, maar ook luisteren naar de klant, samenwerken in multidisciplinaire groepen en iteratief werken volgens agile methodes. Zo heb ik de hele levenscyclus van een product meegemaakt, van concept en prototype tot implementatie en evaluatie, en weet ik wat een opdrachtgever wil én wat een ontwikkelteam nodig heeft.",
    focus: "Software development",
    list: [
      "Meerdere projecten opgeleverd voor echte opdrachtgevers",
      "Intensieve ervaring opgedaan met Agile en Scrum",
      "Gegroeid van beginnend programmeur naar ontwikkelaar die ook de klantkant begrijpt",
    ],
    accordionSections: [
      {
        sectionTitle: "Stages",
        items: [
          {
            title: "YourSurprise",
            paragraphs: [
              "Hier heb ik ervaring opgedaan in het werken binnen een professioneel team. Ik leerde hoe je effectief samenwerkt, communiceert en bijdraagt aan gezamenlijke doelen. Daarnaast maakte ik kennis met workflows en ontwikkelde ik een beter begrip van het werken in een kantoor omgeving.",
            ],
            list: [
              "Ontwikkelde een dynamische afbeeldingswisselaar voor het ontwerpteam, waardoor per seizoen andere visuals in de webshop getoond kunnen worden.",
              "Werkte samen binnen een multidisciplinair team om webshop functionaliteiten te optimaliseren en problemen efficiënt op te lossen.",
              "Leerde en paste gebruiksvriendelijke workflows toe binnen de ontwikkelomgeving om de productiviteit te verhogen.",
            ],
            link: "/beroep#yoursurprise",
          },
          {
            title: "Afstudeerstage - Nedbase",
            paragraphs: [
              "Hier werkte ik in een team dat maatwerk applicaties ontwikkelde. Mijn focus lag vooral op de front-end: welke informatie beschikbaar moest zijn, hoe dit overzichtelijk gepresenteerd kon worden en hoe de interface er uiteindelijk uit moest zien.",
            ],
            list: [
              "Ontwikkelde (front-end) functionaliteiten voor een klantgerichte tool die de toegankelijkheid en het overzicht van website-informatie verbeterde.",
              "Leerde en gebruikte moderne ontwikkeltools en frameworks binnen een professionele ontwikkelomgeving.",
            ],
            link: "/beroep#nedbase",
          },
        ],
      },
    ],
    courses: [
      "Software Design",
      "Object Oriented Programming",
      "Digital Innovation",
      "Digital Transformation",
      "Design Thinking",
    ],
  },
];

export default studies;
