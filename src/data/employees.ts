/**
 * Bron: "Wie doet wat bij 4All" (versie 3, mei 2026).
 * Shape gekozen zodat dit later 1-op-1 te mappen is op een Payload
 * Employees collectie (name, role, team, bio, callFor, avatar).
 */

export type TeamSlug =
  | "directie"
  | "finance"
  | "merk-content"
  | "performance-groei"
  | "franchise-activatie"
  | "tech-innovatie"
  | "formulemanagement";

export type Team = {
  slug: TeamSlug;
  name: string;
  description: string;
};

export type Employee = {
  name: string;
  role: string;
  teamSlug: TeamSlug;
  /** Eén zin die de persoon typeert, uit "Wie doet wat". */
  bio: string;
  /** Waarvoor je deze collega belt. */
  callFor: string;
  /** Zonder foto tonen we een tegel met initialen. */
  avatarUrl?: string;
  isLead?: boolean;
};

export const teams: Team[] = [
  {
    slug: "directie",
    name: "Directie",
    description:
      "Strategie, groei en koers over beide formules. Zij houden richting en rekening.",
  },
  {
    slug: "finance",
    name: "Finance",
    description: "Elke euro in beeld. Van maandcijfers tot cashflow, strak en helder.",
  },
  {
    slug: "merk-content",
    name: "Merk & Content",
    description:
      "Van concept tot campagne, van vormgeving tot copy. Zij bouwen het verhaal van onze merken.",
  },
  {
    slug: "performance-groei",
    name: "Performance & Groei",
    description:
      "SEO, SEA, automation en alles wat online groei mogelijk maakt. Waar data en creativiteit elkaar raken.",
  },
  {
    slug: "franchise-activatie",
    name: "Franchise & Lokale Activatie",
    description:
      "De brug tussen het Servicekantoor en 49 winkels. Van verbouwing tot opening tot klantenservice.",
  },
  {
    slug: "tech-innovatie",
    name: "Tech & Innovatie",
    description:
      "Het 4All Platform, data en tooling. Zij zorgen dat techniek doet waar het goed in is: dingen makkelijker maken.",
  },
  {
    slug: "formulemanagement",
    name: "Formulemanagement",
    description:
      "Collectie, presentatie en samenwerking met winkels per formule. Van strategie naar wat er in de winkel ligt en hangt.",
  },
];

export const employees: Employee[] = [
  // Directie
  {
    name: "Stef Bosgoed",
    role: "Mede-eigenaar · Directeur Finance & Strategie",
    teamSlug: "directie",
    bio: "Onze strateeg. Bouwt aan de lange lijn van 4All.",
    callFor: "Strategische keuzes, investeringen, financiering en contracten.",
    avatarUrl: "/team/stef-bosgoed.jpg",
    isLead: true,
  },
  {
    name: "Lamco de Vries",
    role: "Mede-eigenaar · Directeur Inkoop & Formulemanagement",
    teamSlug: "directie",
    bio: "Onze handelsman. Vraag iets aan hem en het is vandaag geregeld.",
    callFor: "Inkoop, leveranciers, nieuwe panden en nieuwe franchisers.",
    avatarUrl: "/team/lamco-de-vries.jpg",
    isLead: true,
  },

  // Finance
  {
    name: "Tim van Ommen",
    role: "Controller",
    teamSlug: "finance",
    bio: "Onze cijferbewaker. Kent elke euro in de boekhouding.",
    callFor: "Budgetten, kostenposten, facturen en de aansluiting achter de cijfers.",
    avatarUrl: "/team/tim-van-ommen.jpg",
  },

  // Merk & Content
  {
    name: "Ilse Janssen-Vermeulen",
    role: "Teamlead Merk & Content",
    teamSlug: "merk-content",
    bio: "Onze merkbewaker. Zorgt dat K4A en S4A één herkenbaar gezicht hebben.",
    callFor: "Brand voice, content-strategie, campagneplanning en vormgeving.",
    avatarUrl: "/team/ilse-janssen-vermeulen.jpg",
    isLead: true,
  },
  {
    name: "Inge Heijltjes",
    role: "Lead design",
    teamSlug: "merk-content",
    bio: "Onze maker. Geef haar een briefing en je krijgt werk dat klopt.",
    callFor: "Ontwerp, winkelmateriaal, campagne-uitingen en drukwerk.",
    avatarUrl: "/team/inge-heiltjes.jpg",
  },
  {
    name: "Isabelle Janssen",
    role: "Content marketeer, focus grafisch",
    teamSlug: "merk-content",
    bio: "Content met een oog voor beeld. Maakt de mooie dingen, van campagne tot winkelmateriaal, strak in de huisstijl.",
    callFor: "Content, ontwerp en visuele uitingen.",
    avatarUrl: "/team/isabelle-janssen.jpg",
  },
  {
    name: "Patty Wezendonk",
    role: "Marketeer lokale support",
    teamSlug: "merk-content",
    bio: "Lokale marketingsupport voor leden, en trekker van onze employer branding.",
    callFor: "Lokale marketingsupport, maatwerkverzoeken en employer branding.",
    avatarUrl: "/team/patty-wezendonk.jpg",
  },
  {
    name: "Liza Yeung",
    role: "Marketing coördinator",
    teamSlug: "merk-content",
    bio: "Houdt het overzicht over campagnes, planning en beeld. Zorgt dat alles op tijd klaarstaat.",
    callFor: "Campagneplanning, fotografie en afstemming met team Merk & Content.",
    avatarUrl: "/team/liza-yeung.jpg",
  },
  {
    name: "Jasper van Alst",
    role: "Digital content marketeer",
    teamSlug: "merk-content",
    bio: "Maakt de content waarmee onze merken elke week zichtbaar zijn, van socials tot campagne.",
    callFor: "Socials, content en campagnes.",
    avatarUrl: "/team/jasper-van-alst.jpg",
  },

  // Performance & Groei
  {
    name: "Marianne Wesselink",
    role: "Teamlead Performance & Groei",
    teamSlug: "performance-groei",
    bio: "Onze data-strateeg. Houdt het cijfer- en testritme strak.",
    callFor: "Performance-strategie, attribution, ads-budget en marketing automation.",
    avatarUrl: "/team/marianne-wesselink.jpg",
    isLead: true,
  },
  {
    name: "Boy Nijland",
    role: "SEO marketeer",
    teamSlug: "performance-groei",
    bio: "Maakt onze pagina's vindbaar, van structuur tot snelheid.",
    callFor: "SEO-vragen, pagina-optimalisatie en zoekwoord-strategie.",
    avatarUrl: "/team/boy-nijland.jpg",
  },
  {
    name: "Marc van der Meulen",
    role: "SEA marketeer",
    teamSlug: "performance-groei",
    bio: "Stuurt onze ads dag in dag uit. Google, Meta, Pinterest.",
    callFor: "Google Ads, Meta Ads, campagne-instellingen en A/B-tests.",
    avatarUrl: "/team/marc-van-der-meulen.jpg",
  },
  {
    name: "Nordin Verwey",
    role: "Marketing automation specialist",
    teamSlug: "performance-groei",
    bio: "Laat alle flows flowen, vooral die van onze e-mails. Denk aan magazine-mails, de 3D-tool en afspraakbevestigingen.",
    callFor: "Alles rond onze e-mails. Foutje gezien? Foto onjuist? Nordin helpt je verder.",
    avatarUrl: "/team/nordin-verwey.jpg",
  },

  // Franchise & Lokale Activatie
  {
    name: "Rik Buitelaar",
    role: "Teamlead Franchise & Lokale Activatie",
    teamSlug: "franchise-activatie",
    bio: "De brug tussen het Servicekantoor en de winkels.",
    callFor: "Franchise-vragen, lokale activatie en opening van nieuwe winkels.",
    avatarUrl: "/team/rik-buitelaar-2026.jpg",
    isLead: true,
  },
  {
    name: "Pascal Reulink",
    role: "Retail specialist",
    teamSlug: "franchise-activatie",
    bio: "Onze specialist in winkelbeleving en retailactivatie. Verbindt formule, marketing en winkelvloer.",
    callFor: "Winkeloptimalisatie, instore marketing, retailactivatie, winkeluitstraling en (ver)bouwprojecten.",
    avatarUrl: "/team/pascal-reulink.jpg",
  },
  {
    name: "Simon van der Laan",
    role: "Projectleider nieuwbouw winkels",
    teamSlug: "franchise-activatie",
    bio: "Stuurt het bouwproces van nieuwe winkels en bewaakt de pijplijn.",
    callFor: "Planning nieuwbouw, bouwteam en leveranciers op de bouw.",
    avatarUrl: "/team/simon-van-der-laan.jpg",
  },
  {
    name: "Fleur Kelderman",
    role: "Franchise coördinator",
    teamSlug: "franchise-activatie",
    bio: "Eerste aanspreekpunt voor onze ondernemers.",
    callFor: "Ondernemers-vragen, afspraken en dagelijkse coördinatie.",
    avatarUrl: "/team/fleur-kelderman.jpg",
  },
  {
    name: "Charelle van Amerongen",
    role: "Klantenservice medewerker",
    teamSlug: "franchise-activatie",
    bio: "De vaste bemanning van onze telefoon, en vliegende keep van het team.",
    callFor: "Klantvragen, klachten en ad-hoc support.",
    avatarUrl: "/team/charelle-van-amerongen.jpg",
  },

  // Tech & Innovatie
  {
    name: "Rutger Thus",
    role: "Teamlead Tech & Innovatie",
    teamSlug: "tech-innovatie",
    bio: "Onze CTO-in-de-praktijk. Bewaakt het 4All Platform.",
    callFor: "Platform-vragen, tooling, integraties en de roadmap.",
    avatarUrl: "/team/rutger-thus.jpg",
    isLead: true,
  },
  {
    name: "Bas Prinsen",
    role: "Product owner",
    teamSlug: "tech-innovatie",
    bio: "Onze bouwer. Zorgt dat de websites van K4A en S4A doen wat ze moeten doen.",
    callFor: "Website-vragen, techniek en data.",
    avatarUrl: "/team/bas-prinsen.jpg",
  },
  {
    name: "Arend van der Pauw",
    role: "Data engineer",
    teamSlug: "tech-innovatie",
    bio: "Houdt de datapijp tussen WinnerBizz, PostHog en BI helder en op tijd.",
    callFor: "Data-vragen, BI-aansluiting en datapipeline issues.",
    avatarUrl: "/team/arend-van-der-pauw.jpg",
  },
  {
    name: "Kylian Gerner",
    role: "Developer & AI specialist",
    teamSlug: "tech-innovatie",
    // CONCEPT: bio en callFor nog laten bevestigen door Kylian.
    bio: "Bouwt mee aan onze tooling en zet AI in waar het werk slimmer en makkelijker wordt.",
    callFor: "Development, AI-toepassingen en automatisering.",
    avatarUrl: "/team/kylian-gerner.jpg",
  },

  // Formulemanagement
  {
    name: "Tjerk Wiggers",
    role: "Franchise performance manager K4A",
    teamSlug: "formulemanagement",
    bio: "Bewaakt collectie, kaders en samenwerking met K4A-winkels.",
    callFor: "K4A-formule, collectie, winkelpresentatie en K4A-leveranciers.",
    avatarUrl: "/team/tjerk-wiggers.jpg",
  },
];

export function employeesByTeam(slug: TeamSlug): Employee[] {
  return employees.filter((e) => e.teamSlug === slug);
}
