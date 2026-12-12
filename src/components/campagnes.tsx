import Image from "next/image";

import { uitingen, type Uiting } from "@/data/projecten";

import { LoopVideo } from "./loop-video";

function Item({ u, dup }: { u: Uiting; dup?: boolean }) {
  return (
    <li className="uiting" aria-hidden={dup || undefined}>
      <Image
        src={u.src}
        alt={dup ? "" : u.alt}
        width={u.width}
        height={u.height}
        sizes="(max-width: 560px) 60vw, 320px"
      />
      <span className="label">{u.label}</span>
    </li>
  );
}

/**
 * Campagnewand: echte, afgeronde uitingen in twee rijen die langzaam
 * tegen elkaar in schuiven. Hover pauzeert. Bij reduced motion staat
 * alles stil en scrol je zelf.
 */
export function Campagnes() {
  const rij1 = uitingen.vierkant;
  const rij2 = uitingen.breed;
  return (
    <section className="campagnes" id="campagnes" aria-labelledby="campagnes-titel">
      <div className="container">
        <div className="campagnes-head">
          <div>
            <span className="hand" data-reveal>
              Gemaakt door ons
            </span>
            <h2 id="campagnes-titel" data-reveal="1">
              Van idee tot <em>uiting</em>, in eigen huis.
            </h2>
          </div>
          <figure className="bts" data-reveal="2">
            <LoopVideo
              src="/imagery/video/bts-draaidagen.mp4"
              poster="/imagery/video/bts-draaidagen.jpg"
              label="Achter de schermen op de set van een tv-spot"
            />
            <figcaption>
              <span className="rec" aria-hidden="true" />
              Achter de schermen
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="marquee" data-reveal="2">
        <ul className="track">
          {rij1.map((u) => (
            <Item key={u.src} u={u} />
          ))}
          {rij1.map((u) => (
            <Item key={`${u.src}-2`} u={u} dup />
          ))}
        </ul>
      </div>
      <div className="marquee reverse breed" data-reveal="3">
        <ul className="track">
          {[...rij2, ...rij2].map((u, i) => (
            <Item key={`${u.src}-${i}`} u={u} dup={i >= rij2.length} />
          ))}
          {[...rij2, ...rij2].map((u, i) => (
            <Item key={`${u.src}-b${i}`} u={u} dup />
          ))}
        </ul>
      </div>
    </section>
  );
}
