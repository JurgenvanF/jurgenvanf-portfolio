// How I work as a Product Owner and where I add value. The texts are written
// so that any employer can read them: they describe what I do, how I do it and
// what it brings, with figures as evidence. They hold no product names, customer
// names or internal details of an employer.

// The five steps of the product process. "text" is how I do it, "example" is
// what it brings. No figures or details here: those belong to the examples
// below, so nothing is told twice.
export const WORKING_STEPS = [
  {
    title: "Begrijpen",
    text: "Ik praat met gebruikers en stakeholders en leg vast wat ze echt nodig hebben, in gebruikers- en rolprofielen.",
    example:
      "Je bouwt wat nodig is, niet wat iemand denkt te willen.",
  },
  {
    title: "Tastbaar maken",
    text: "Ik laat een idee eerst zien als klikbaar voorbeeld, voordat er een regel code geschreven wordt.",
    example:
      "Feedback komt voordat bouwen geld kost.",
  },
  {
    title: "Kiezen",
    text: "Ik zet het werk in één geordende rij, met vaste criteria: deadline, afhankelijkheden, bereik, waarde en visie. En ik leg uit waarom.",
    example:
      "Het team werkt aan wat het meest oplevert en niemand hoeft te raden waarom iets eerst komt.",
  },
  {
    title: "Opleveren",
    text: "Ik schrijf tickets die zeggen wat er wel en niet gebouwd wordt en wanneer iets af is.",
    example:
      "Developers bouwen het in één keer goed, met minder herwerk en minder vragen achteraf.",
  },
  {
    title: "Leren",
    text: "Na oplevering vraag ik na of het probleem echt is opgelost en neem ik dat mee naar de volgende keuze.",
    example:
      "Je stuurt bij op wat echt werkt en kiest de volgende keer scherper.",
  },
];

// The five steps as one sentence for the home page: strings are plain text,
// objects are a marked step (numbered like WORKING_STEPS)
export const APPROACH_SENTENCE = [
  "Ik ",
  { words: "begrijp", step: 1 },
  " wat gebruikers echt nodig hebben, ",
  { words: "maak het tastbaar", step: 2 },
  " voordat er een regel code geschreven wordt, ",
  { words: "kies", step: 3 },
  " wat het meeste oplevert, ",
  { words: "maak helder wat er gebouwd wordt", step: 4 },
  " en ",
  { words: "leer", step: 5 },
  " wat echt werkt.",
];

// Three examples in the same form: what I saw, what I chose, what it brought
export const CASES = [
  {
    title: "Een handmatig proces dat nooit af was",
    saw: "Elke controle moest apart gedaan worden, ook alles wat goed ging. Na een week afwezigheid stonden er duizenden controles klaar en klikte je alleen nog op goedkeuren.",
    chose:
      "Niet meer elk detail beoordelen, maar op het juiste niveau. Wat zeker goed ging, staat vanzelf op in orde, met elke dag een kleine steekproef als controle.",
    result: "Van duizenden controles naar enkele tientallen",
    outcome: "Een lijst die echt naar nul kan.",
  },
  {
    title: "Een ingewikkeld Excel-proces omzetten",
    saw: "Een spreadsheet met zo'n tien tabbladen. Zelfs voor mij, na maanden in het onderwerp, was het een puzzel, en gebruikers moesten hem zelf invullen.",
    chose:
      "Alles in één vragenlijst, en eerst een klikbaar voorbeeld laten zien voordat er gebouwd werd, zodat de feedback kwam voordat het geld kostte.",
    result: "In ongeveer een maand van spreadsheet naar productie",
    outcome: "De eerste gebruikers zijn ermee gestart.",
  },
  {
    title: "Een harde deadline halen zonder concessies",
    saw: "Voor een wettelijke deadline moesten gebruikers kunnen aantonen dat hun zaken op orde waren, maar ze konden het nergens zien.",
    chose:
      "Elke uitkomst moet na te rekenen zijn, en bij elke afwijking moet je direct iets kunnen doen.",
    result: "Op tijd live, met een rapport dat gebruikers kunnen laten zien",
    outcome: "Een cijfer dat niet klopt, wordt pas bij een controle duur.",
  },
];

// What I add to a team, in a few lines
export const VALUE_POINTS = [
  {
    title: "Ik verbind",
    text: "Ik vertaal tussen gebruikers, business en developers, zodat iedereen hetzelfde bedoelt. Mijn technische en UX-achtergrond zorgt dat ik beide kanten versta.",
  },
  {
    title: "Ik maak keuzes zichtbaar",
    text: "Een heldere volgorde met een reden erbij, zodat het team en de stakeholders weten waar ze aan toe zijn.",
  },
  {
    title: "Ik vereenvoudig",
    text: "Ik zoek de oplossing die werk wegneemt in plaats van toevoegt. Een lijst moet naar nul kunnen, een formulier moet iemand zonder uitleg kunnen invullen.",
  },
];

// What I build myself, as someone with a technical background who works with AI
export const OWN_TOOLS = [
  {
    title: "Een planningstool",
    text: "Ik kan plannen en schuiven tot het klopt voordat ik iets beloof. Gebouwd met Claude, afgestemd op hoe ik werk.",
  },
  {
    title: "Een prototypetool",
    text: "Ik laat een idee zien voordat er echte code geschreven wordt. Zo reageert iemand op iets tastbaars in plaats van op een beschrijving.",
  },
];

// The facts next to the title of the page: how it is built, not a result
export const RESULTS = [
  { value: "5", label: "stappen, van begrijpen tot leren" },
  { value: "3", label: "voorbeelden, elk met een keuze en een resultaat" },
];
