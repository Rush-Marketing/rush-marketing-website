"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    src: "/imagery/inactie/recept-kookstudio.jpg",
    caption: "Receptenshoot in onze kookstudio",
    position: "50% 45%",
  },
  {
    src: "/imagery/inactie/emmen-advies.jpg",
    caption: "Fotoshoot bij Sani4All Emmen",
    position: "50% 40%",
  },
  {
    src: "/imagery/inactie/livegang-team.jpg",
    caption: "Livegang nieuwe website · servicekantoor Doetinchem",
    position: "50% 40%",
  },
  {
    src: "/imagery/inactie/teamdag-kampvuur.jpg",
    caption: "Teamdagen in Otterlo",
    position: "50% 55%",
  },
];

/**
 * Wisselt de hero-achtergrond rustig door foto's van het team in actie,
 * met een langzame cross-fade, Ken Burns-zoom en een meelopend
 * onderschrift. Valt terug op één stilstaand beeld bij prefers-reduced-motion.
 */
export function HeroBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            style={{ objectPosition: slide.position }}
            className={`slide${i === active ? " on" : ""}`}
          />
        ))}
      </div>
      <span className="caption" aria-hidden="true">
        <span className="dots">
          {SLIDES.map((slide, i) => (
            <i key={slide.src} className={i === active ? "on" : undefined} />
          ))}
        </span>
        <span key={active} className="text">
          {SLIDES[active].caption}
        </span>
      </span>
    </>
  );
}
