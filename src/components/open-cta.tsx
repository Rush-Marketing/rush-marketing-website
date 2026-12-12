import Image from "next/image";

export function OpenCta() {
  return (
    <section className="open-cta">
      <div className="container">
        <div className="open-grid">
          <div className="open-text">
            <div className="script-wrap" data-reveal>
              <Image src="/logos/zo-fijn-script.png" alt="Zo fijn kan 't zijn" width={2417} height={542} />
            </div>
            <h2 data-reveal="1">
              <em>Ook voor jou.</em>
            </h2>
            <p data-reveal="2">
              Niks gevonden dat past? Vertel ons wie je bent en wat je zoekt. We lezen alles.
            </p>
            <div className="ctas" data-reveal="3">
              <a href="mailto:info@rushmarketing.nl" className="btn btn-light">
                Stuur een open sollicitatie
              </a>
            </div>
          </div>
          <div className="open-stage" data-reveal="2" aria-hidden="true">
            <div className="disc" />
            <div className="lens">
              <Image
                src="/imagery/rush-teamfoto.jpg"
                alt=""
                fill
                sizes="(max-width: 960px) 80vw, 460px"
                style={{ objectPosition: "48% 60%" }}
              />
            </div>
            <div className="blok" />
            <div className="ring" />
          </div>
        </div>
      </div>
    </section>
  );
}
