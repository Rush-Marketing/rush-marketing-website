import Image from "next/image";

const values = [
  {
    title: "Echt ontzorgen",
    motto: "Underpromise, overdeliver. Mikken op een 9+.",
    body: "We doen wat we beloven, denken vooruit en nemen eigenaarschap.",
    img: { src: "/imagery/inactie/opening-maassluis-loper.jpg", alt: "De rode loper ligt klaar bij de opening in Maassluis", position: "50% 50%" },
  },
  {
    title: "Samen dichtbij",
    motto: "Dichtbij als voorwaarde.",
    body: "We kennen de ondernemers persoonlijk en zeggen het eerlijk als iets niet kan.",
    img: { src: "/imagery/inactie/opening-leiderdorp-team.jpg", alt: "Vier mannen poseren tussen de ballonnen bij de opening van Sani4All Leiderdorp", position: "50% 35%" },
  },
  {
    title: "Steeds slimmer",
    motto: "Start before you're ready.",
    body: "Snel concreet maken, uitproberen, kijken of het werkt. Techniek is de versneller, nooit het doel.",
    img: { src: "/imagery/inactie/merk-lego.jpg", alt: "Collega's bouwen met lego tijdens een merksessie", position: "50% 45%" },
  },
];

export function Values() {
  return (
    <section className="values" id="values">
      <div className="container">
        <div className="section-intro">
          <span className="hand" data-reveal>
            Onze kernwaarden
          </span>
          <h2 data-reveal="1">
            Fijn om erbij te <em>zijn</em>.
          </h2>
          <p data-reveal="2">Dat moet een ondernemer, een collega en een klant voelen.</p>
        </div>
        <div className="grid">
          {values.map((v, i) => (
            <div key={v.title} className="value" data-reveal={i} tabIndex={0}>
              <div className="orb">
                <div className="disc" aria-hidden="true" />
                <div className="lens">
                  <Image
                    src={v.img.src}
                    alt={v.img.alt}
                    fill
                    sizes="(max-width: 960px) 70vw, 340px"
                    style={{ objectPosition: v.img.position }}
                  />
                  <div className="veil">
                    <p>{v.body}</p>
                  </div>
                </div>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{v.title}</h3>
              <span className="motto">{v.motto}</span>
              <p className="vbody" aria-hidden="true">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
