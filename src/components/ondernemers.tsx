import { Spotlight, type SpotItem } from "@/components/spotlight";

const pillars: SpotItem[] = [
  {
    title: "Marketeers als collega's, geen bureau als leverancier",
    body: "We werken maar voor twee formules. We kennen elke winkel, elke regio en elke actie.",
    img: {
      src: "/imagery/inactie/franchise-q3-gesprek.jpg",
      alt: "Drie mannen in gesprek tijdens de franchisedag",
      position: "50% 35%",
    },
  },
  {
    title: "Lokaal wint van landelijk",
    body: "Een landelijke commercial vult geen winkel in Hoogeveen. Daarom bouwen we campagnes rond jouw regio.",
    img: {
      src: "/imagery/campagnes/lokaal-emmen.jpg",
      alt: "Still uit de lokale tv-spot van de winkel in Emmen",
      position: "50% 40%",
    },
  },
  {
    title: "Data op de werkvloer, niet in de kelder",
    body: "Geen veertig dashboards, maar heldere cijfers over wat er echt gebeurt in jouw winkel.",
    img: {
      src: "/imagery/inactie/studio-telefoon.jpg",
      alt: "4All Studio op een telefoon",
      position: "50% 45%",
    },
  },
  {
    title: "Slimmer met tech, persoonlijk in de winkel",
    body: "Eigen platform en AI halen dubbel werk weg. Zo houd jij tijd over voor je klanten.",
    img: {
      src: "/imagery/inactie/emmen-advies.jpg",
      alt: "Een adviseur lacht aan tafel in de winkel in Emmen",
      position: "35% 40%",
    },
  },
];

export function Ondernemers() {
  return (
    <section className="ondernemers" id="ondernemers">
      <div className="container">
        <Spotlight
          items={pillars}
          shape="arch"
          stage="right"
          label="Hoe we werken voor de ondernemers"
          head={
            <div className="split-head">
              <span className="hand" data-reveal>
                Voor onze ondernemers
              </span>
              <h2 data-reveal="1">
                Retail kan anders.
                <br />
                Dat bewijzen we <em>samen</em>.
              </h2>
              <p className="lede" data-reveal="2">
                Zij staan elke dag voor hun klanten. Wij staan elke dag voor
                hen.
              </p>
            </div>
          }
        />
      </div>
    </section>
  );
}
