export type ProjectCategory =
  | "Achter de schermen"
  | "Winkelopeningen"
  | "4All Studio"
  | "Websites"
  | "Merk & Content"
  | "Teamdagen";

export type ProjectPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** object-position voor de uitsnede in de tegel, zodat gezichten in beeld blijven. */
  position?: string;
};

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  text: string;
  photos: ProjectPhoto[];
  /** Korte, stille loop die in de tegel speelt (poster = eerste frame). */
  video?: { src: string; poster: string };
  /** Grote tegel in de muur. */
  wide?: boolean;
  tall?: boolean;
};

const IN = "/imagery/inactie/";
const CA = "/imagery/campagnes/";

/** Liggende foto (1800 breed), met optionele uitsnede en hoogte. */
const land = (file: string, alt: string, position?: string, h = 1200): ProjectPhoto => ({
  src: IN + file,
  alt,
  width: 1800,
  height: h,
  position,
});
/** Staande foto (1800 hoog). */
const portrait = (file: string, alt: string, width = 1200, position?: string): ProjectPhoto => ({
  src: IN + file,
  alt,
  width,
  height: 1800,
  position,
});
/** Afgeronde campagne-uiting. */
const ad = (file: string, alt: string, width = 1200, height = 1200): ProjectPhoto => ({
  src: CA + file,
  alt,
  width,
  height,
});

/**
 * Projecten en mensen in actie. Foto's komen uit de Contentbibliotheek en
 * Campagnes & acties (Merk & Content) en staan verkleind in public/imagery.
 * Nieuwe reeks erbij? Voeg een object toe; de filters volgen vanzelf.
 */
export const projecten: Project[] = [
  {
    slug: "winkelopeningen",
    category: "Winkelopeningen",
    title: "Lint door, deuren open",
    text: "Bij elke opening staan we naast de ondernemer. Van campagne en inrichting tot de dag zelf.",
    wide: true,
    photos: [
      land("opening-assen-lint.jpg", "Het lint wordt doorgeknipt bij de opening van Kitchen4All Assen, met een volle winkel erachter"),
      portrait("opening-leeuwarden-lint.jpg", "Het lint wordt doorgeknipt bij de opening van Sani4All Leeuwarden", 1233, "50% 45%"),
      { src: IN + "opening-almelo-lint.jpg", alt: "Het lint wordt doorgeknipt bij de opening van Sani4All Almelo", width: 1080, height: 1080 },
      portrait("opening-assen-koken.jpg", "Hapjes worden klaargemaakt op het kookeiland bij de opening in Assen", 1200, "50% 30%"),
      land("opening-leiderdorp-team.jpg", "Vier mannen poseren tussen de ballonnen bij de opening van Sani4All Leiderdorp", "50% 40%", 1201),
      portrait("opening-maassluis-loper.jpg", "De rode loper bij de ingang van Kitchen4All en Sani4All Maassluis", 1124),
      { src: IN + "opening-almelo-filmen.jpg", alt: "Een bezoeker filmt met haar telefoon hoe het lint in Almelo wordt doorgeknipt", width: 1080, height: 1350 },
      portrait("opening-leeuwarden-bloemen.jpg", "Een vrouw met bloemen en een man met een grote schaar bij de opening in Leeuwarden", 1200, "50% 35%"),
      land("opening-assen-gevel.jpg", "De gevel van Kitchen4All Assen op de openingsdag"),
      land("opening-emmen-gevel.jpg", "De gevel van Sani4All Emmen op de openingsdag"),
    ],
  },
  {
    slug: "achter-de-schermen",
    category: "Achter de schermen",
    title: "Op de set van onze tv-spots",
    text: "Camera's, lampen en veel koffie. Zo ontstaan de video's die je op tv en social ziet.",
    tall: true,
    video: { src: "/imagery/video/bts-draaidagen.mp4", poster: "/imagery/video/bts-draaidagen.jpg" },
    photos: [
      land("bts-draaidag-4.jpg", "Een cameraman filmt in een badkamer in de winkel", "50% 30%", 1013),
      land("bts-draaidag-2.jpg", "Een cameraman filmt een gesprek aan de keukentafel", "50% 40%", 1013),
      land("bts-draaidag-3.jpg", "Close-up van een camera met monitor op de set", undefined, 1013),
      land("bts-draaidag-5.jpg", "De crew filmt een gesprek in de winkel", "50% 40%", 1013),
      land("bts-draaidag-6.jpg", "Een cameraman filmt een gesprek aan tafel", "50% 40%", 1013),
      land("bts-draaidag-7.jpg", "Regie kijkt mee op een monitor terwijl er gefilmd wordt", "50% 40%", 1013),
    ],
  },
  {
    slug: "4all-studio",
    category: "4All Studio",
    title: "4All Studio: de badkamer zien voor hij er is",
    text: "Onze eigen ontwerptool, waar we nu volop aan bouwen. Ontwerp en render in één gesprek.",
    tall: true,
    photos: [
      {
        src: IN + "studio-telefoon.jpg",
        alt: "Een plattegrond in 4All Studio op een telefoon",
        width: 720,
        height: 1280,
      },
      {
        src: IN + "studio-render.jpg",
        alt: "Render van een badkamer met zwevend toilet, ronde spiegel en waskom, gemaakt in 4All Studio",
        width: 1600,
        height: 1200,
      },
    ],
  },
  {
    slug: "livegang-website",
    category: "Websites",
    title: "Nieuwe website, zelf gebouwd",
    text: "Onze websites bouwen we zelf, met AI als vaste collega. Bij de livegang vierde het hele kantoor mee.",
    wide: true,
    photos: [
      land("livegang-team.jpg", "Vier collega's lachen achter een fotolijst 'Livegang nieuwe website' tussen de ballonnen", "50% 35%"),
      land("livegang-ballonnen.jpg", "Twee collega's poseren met een fotolijst 'Livegang nieuwe website' tussen oranje en blauwe ballonnen", "50% 35%"),
    ],
  },
  {
    slug: "receptenshoot",
    category: "Achter de schermen",
    title: "Receptenshoot in de kookstudio",
    text: "Onze kookstudio is ook fotostudio. Collega's koken, wij maken de beelden.",
    photos: [
      land("recept-kookstudio.jpg", "Een collega snijdt wortels in de kookstudio, met het Rush-logo op de achtergrond", "40% 40%"),
      land("recept-opmaken.jpg", "Een collega maakt borden met bietencarpaccio op in de kookstudio", "50% 30%"),
      land("recept-bts-opmaken.jpg", "Handen leggen plakjes biet op borden voor de foto"),
    ],
  },
  {
    slug: "franchisedag",
    category: "Merk & Content",
    title: "Elk kwartaal om tafel met de ondernemers",
    text: "Op de franchisedag laten we zien wat eraan komt, en horen we wat er in de winkels speelt.",
    photos: [
      land("franchise-q3-zaal.jpg", "Een presentatie voor de ondernemers in een volle winkel"),
      land("franchise-q3-gesprek.jpg", "Drie mannen in gesprek tijdens de franchisedag"),
    ],
  },
  {
    slug: "fotoshoot-emmen",
    category: "Achter de schermen",
    title: "Fotoshoot in de winkel",
    text: "Echte mensen, echte winkels. Zo zien klanten bij wie ze binnenstappen.",
    photos: [
      land("emmen-kranen.jpg", "Twee adviseurs van Sani4All Emmen bekijken kranen aan de materiaaltafel", "50% 35%", 1201),
      land("emmen-advies.jpg", "Een adviseur van Sani4All Emmen lacht tijdens een adviesgesprek aan tafel", "50% 35%", 1201),
    ],
  },
  {
    slug: "walking-diner",
    category: "Merk & Content",
    title: "Ook ons eigen feest krijgt een campagne",
    text: "Uitnodiging, barwand en menukaart voor de kerstborrel: allemaal zelf gemaakt. Dresscode: glitter.",
    video: { src: "/imagery/video/walking-diner.mp4", poster: "/imagery/video/walking-diner.jpg" },
    photos: [ad("walking-diner-uitnodiging.jpg", "Uitnodiging voor de kerstborrel met de tekst 'Glitter mee.'", 960, 1200)],
  },
  {
    slug: "merk-content-lego",
    category: "Merk & Content",
    title: "Bouwen aan het merk",
    text: "Soms letterlijk: met Lego bouwden we aan wie we zijn en waar we naartoe willen.",
    photos: [land("merk-lego.jpg", "Collega's van Merk & Content bouwen met Lego aan een tafel vol blokjes", undefined, 1013)],
  },
  {
    slug: "teamdagen",
    category: "Teamdagen",
    title: "Vier teamdagen per jaar",
    text: "Mountainbiken in Otterlo, koken bij BSH, karaoke tot laat.",
    wide: true,
    video: { src: "/imagery/video/teamdag-otterlo.mp4", poster: "/imagery/video/teamdag-otterlo.jpg" },
    photos: [
      land("teamdag-mountainbike.jpg", "Collega's met mountainbikes en helmen poseren op een grasveld", "50% 12%", 1350),
      portrait("teamdag-bsh-schort.jpg", "Een man met schort lacht tijdens de kookworkshop op de teamdag", 1013, "50% 25%"),
      land("teamdag-kampvuur.jpg", "Het team zit 's avonds in een kring rond het kampvuur", undefined, 1350),
      portrait("teamdag-bsh-koken.jpg", "Twee mannen koken samen tijdens de teamdag", 1013, "50% 30%"),
      land("teamdag-karaoke.jpg", "Twee collega's met cowboyhoeden zingen karaoke op een podium", "50% 30%", 1350),
      portrait("teamdag-bsh-lach.jpg", "Een man lacht achter het aanrecht tijdens de kookworkshop", 1013, "50% 30%"),
      land("teamdag-otterlo-boom.jpg", "Het hele team op een groepsfoto onder een grote boom in Otterlo"),
    ],
  },
];

/** Uitingen voor de campagnewand (afgeronde exports uit Campagnes & acties). */
export type Uiting = ProjectPhoto & { label: string };

const uiting = (photo: ProjectPhoto, label: string): Uiting => ({ ...photo, label });

export const uitingen: { vierkant: Uiting[]; breed: Uiting[] } = {
  vierkant: [
    uiting(ad("k4a-maak-m-mooi.jpg", "Kitchen4All: een gratis Quooker maakt je keuken af"), "Maak 'm Mooi Weken"),
    uiting(ad("s4a-montage-thuis.jpg", "Sani4All: en eindigen met montage bij jou thuis"), "Goed Geregeld Weken"),
    uiting(ad("k4a-lekker-wonen.jpg", "Kitchen4All: lekker dit jaar nog gemonteerd"), "Lekker Wonen Weken"),
    uiting(ad("s4a-zonder-gedoe.jpg", "Sani4All: een nieuwe badkamer zonder gedoe", 960, 1200), "Toekomst Bouwers"),
    uiting(ad("k4a-frisse-start.jpg", "Kitchen4All: gratis upgrade van je werkblad"), "Frisse Start Weken"),
    uiting(ad("s4a-10-jaar.jpg", "Sani4All: jouw lokale badkamerspecialist, 10 jaar"), "10 jaar Sani4All"),
    uiting(ad("s4a-extra-lekker-wonen.jpg", "Sani4All: extra lekker wonen, voor welk voordeel kies jij?"), "Lekker Wonen Weken"),
    uiting(ad("s4a-montage-goed.jpg", "Sani4All: een montage waarvan je voelt dat het goed zit"), "Goed Geregeld Weken"),
  ],
  breed: [
    uiting(ad("lokaal-emmen.jpg", "Lokale tv-versie met de eigenaren van Sani4All Emmen", 1200, 675), "Lokale tv-spot, Emmen"),
    uiting(ad("s4a-frisse-start.jpg", "Sani4All: gratis upgrade van je tegels", 1200, 628), "Frisse Start Weken"),
    uiting(ad("lokaal-rotterdam.jpg", "Lokale tv-versie met de eigenaar van Sani4All Rotterdam", 1200, 675), "Lokale tv-spot, Rotterdam"),
    uiting(ad("s4a-goed-geregeld.jpg", "Sani4All: gratis toiletruimte tijdens de Goed Geregeld Weken", 1200, 628), "Goed Geregeld Weken"),
  ],
};

export const projectCategories: ProjectCategory[] = Array.from(
  new Set(projecten.map((p) => p.category)),
);
