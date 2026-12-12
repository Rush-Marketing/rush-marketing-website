import { Spotlight, type SpotItem } from "@/components/spotlight";

const IM = "/imagery/";

const perks: SpotItem[] = [
  {
    title: "Lunch elke dag",
    body: "Vegetarisch en verzorgd. Op maandag kookt een collega.",
    img: {
      src: IM + "rush-lunch-1.jpg",
      alt: "Een collega met schort houdt een bord met lunch vast",
      position: "50% 22%",
    },
  },
  {
    title: "Sport onder werktijd",
    body: "Elke week een uur met een personal trainer, in de baas z'n tijd.",
    img: {
      src: IM + "inactie/teamdag-otterlo-boom.jpg",
      alt: "Het team zit samen in een grote boom op de teamdag in Otterlo",
      position: "50% 30%",
    },
  },
  {
    title: "Vier teamdagen per jaar",
    body: "Vier keer per jaar samen uit de werkmodus.",
    img: {
      src: IM + "inactie/teamdag-karaoke.jpg",
      alt: "Twee collega's zingen karaoke op de teamdag",
      position: "50% 30%",
    },
  },
  {
    title: "Flexibele werktijden",
    body: "Starten tussen 07:00 en 09:00. Woensdag thuis.",
    img: {
      src: IM + "rush-office-vide.jpg",
      alt: "De vide van het kantoor in Doetinchem",
      position: "50% 50%",
    },
  },
  {
    title: "25 vakantiedagen",
    body: "Plus bijkopen tot 40 uur en een dag voor een goed doel.",
    img: {
      src: IM + "rush-office-lounge.jpg",
      alt: "De lounge op het kantoor in Doetinchem",
      position: "50% 50%",
    },
  },
  {
    title: "Opleidingsbudget",
    body: "Cursus, opleiding of inspiratiereis: passend bij waar je naartoe wilt.",
    img: {
      src: IM + "inactie/franchise-q3-zaal.jpg",
      alt: "Een presentatie voor een volle zaal tijdens de franchisedag",
      position: "50% 40%",
    },
  },
  {
    title: "Eigen salarishuis",
    body: "Transparant, met duidelijke groeipaden. Positief boven de cao.",
    img: {
      src: IM + "rush-office-tafel.jpg",
      alt: "De grote tafel op kantoor",
      position: "50% 50%",
    },
  },
  {
    title: "Gezondheid op niveau",
    body: "Medische check elke twee jaar en een goede werkplek, ook thuis.",
    img: {
      src: IM + "rush-kook-2.jpg",
      alt: "Een collega maakt groenten klaar in de kookstudio",
      position: "50% 30%",
    },
  },
];

export function Perks() {
  return (
    <section className="perks" id="perks">
      <div className="container">
        <Spotlight
          items={perks}
          shape="circle"
          stage="left"
          label="Arbeidsvoorwaarden"
          head={
            <div className="split-head">
              <span className="hand" data-reveal>
                Werken bij Rush
              </span>
              <h2 data-reveal="1">
                Hoe we voor je <em>zorgen</em>.
              </h2>
              <p className="lede" data-reveal="2">
                Rust, gezondheid en ruimte om te groeien.
              </p>
            </div>
          }
        />
      </div>
    </section>
  );
}
