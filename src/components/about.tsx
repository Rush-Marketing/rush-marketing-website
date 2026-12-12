"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { employees } from "@/data/employees";

type Moment = {
  label: string;
  caption: string;
  main: { src: string; alt: string; position?: string };
  arch: { src: string; alt: string; position?: string };
};

const IN = "/imagery/inactie/";

const moments: Moment[] = [
  {
    label: "Op teamdag",
    caption: "Teamdag in Otterlo",
    main: { src: IN + "teamdag-mountainbike.jpg", alt: "Collega's met mountainbikes en helmen op een grasveld", position: "50% 18%" },
    arch: { src: IN + "teamdag-bsh-schort.jpg", alt: "Een man met schort lacht tijdens de kookworkshop op de teamdag", position: "50% 22%" },
  },
  {
    label: "Bij een opening",
    caption: "Opening Sani4All Almelo",
    main: { src: IN + "opening-almelo-lint.jpg", alt: "Het lint wordt doorgeknipt bij de opening van Sani4All Almelo", position: "50% 45%" },
    arch: { src: IN + "opening-assen-koken.jpg", alt: "Hapjes maken op het kookeiland bij de opening in Assen", position: "50% 25%" },
  },
  {
    label: "Op de set",
    caption: "Draaidag voor de tv-spot",
    main: { src: IN + "bts-draaidag-4.jpg", alt: "Een cameraman filmt in een badkamer in de winkel", position: "40% 35%" },
    arch: { src: IN + "bts-draaidag-3.jpg", alt: "Close-up van een camera met monitor op de set", position: "35% 40%" },
  },
  {
    label: "In de kookstudio",
    caption: "Receptenshoot op kantoor",
    main: { src: IN + "recept-kookstudio.jpg", alt: "Een collega snijdt wortels in de kookstudio", position: "42% 40%" },
    arch: { src: IN + "recept-opmaken.jpg", alt: "Borden met bietencarpaccio worden opgemaakt", position: "50% 30%" },
  },
  {
    label: "Bij een livegang",
    caption: "Livegang nieuwe website",
    main: { src: IN + "livegang-team.jpg", alt: "Collega's lachen achter een fotolijst 'Livegang nieuwe website'", position: "50% 35%" },
    arch: { src: IN + "livegang-ballonnen.jpg", alt: "Twee collega's met een fotolijst tussen de ballonnen", position: "45% 35%" },
  },
];

const cijfers = [
  { to: 2, suffix: "", label: "formules: Kitchen4All en Sani4All" },
  { to: 49, suffix: "", label: "winkels door heel Nederland" },
  { to: employees.length, suffix: "", label: "collega's, één club" },
  { to: 9000, suffix: "+", label: "keukens en badkamers per jaar" },
];

const fmt = (n: number) => n.toLocaleString("nl-NL");

/** Telt op van 0 naar het eindgetal zodra de cijfers in beeld komen. */
function useCountUp(ref: React.RefObject<HTMLElement | null>) {
  const [t, setT] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setT(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setT(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return t;
}

export function About() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const cijferRef = useRef<HTMLDListElement>(null);
  const t = useCountUp(cijferRef);

  const go = useCallback(
    (i: number) => {
      if (i === active) return;
      setPrev(active);
      setActive(i);
    },
    [active],
  );

  // Wisselt vanzelf van moment tot iemand zelf kiest.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go((active + 1) % moments.length), 4800);
    return () => window.clearTimeout(id);
  }, [active, auto, go]);

  const pick = (i: number) => {
    setAuto(false);
    go(i);
  };

  // Lichte diepte: de lagen bewegen mee met de muis.
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--mx", "0");
    stageRef.current?.style.setProperty("--my", "0");
  };

  const m = moments[active];

  return (
    <section className="wie" id="about">
      <div className="container">
        <div className="wie-grid">
          <div className="wie-text">
            <span className="hand" data-reveal>
              Wie wij zijn
            </span>
            <h2 data-reveal="1">
              Geen klassiek bureau.
              <br />
              Eén <em>club</em>.
            </h2>
            <p className="lede" data-reveal="2">
              Het team achter Kitchen4All en Sani4All. Vanuit Doetinchem, elke dag dichtbij de
              winkels.
            </p>

            <div className="moments" role="group" aria-label="Kies een moment" data-reveal="3">
              {moments.map((mo, i) => (
                <button
                  key={mo.label}
                  type="button"
                  className={i === active ? "on" : undefined}
                  aria-pressed={i === active}
                  onClick={() => pick(i)}
                  onMouseEnter={() => pick(i)}
                >
                  <span className="dot" aria-hidden="true" />
                  {mo.label}
                  {i === active && auto && <span className="timer" aria-hidden="true" key={active} />}
                </button>
              ))}
            </div>
          </div>

          <div
            className="wie-stage"
            ref={stageRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            data-reveal="2"
          >
            <div className="disc" aria-hidden="true" />
            <svg className="waarden" viewBox="0 0 500 500" aria-hidden="true">
              <defs>
                <path id="wie-ring" d="M250,250 m-226,0 a226,226 0 1,1 452,0 a226,226 0 1,1 -452,0" />
              </defs>
              <text>
                <textPath href="#wie-ring" textLength="1410">
                  Echt ontzorgen · Samen dichtbij · Steeds slimmer · Echt ontzorgen · Samen dichtbij · Steeds slimmer ·
                </textPath>
              </text>
            </svg>

            <div className="lens">
              {moments.map((mo, i) => (
                <div
                  key={mo.main.src}
                  className={`slide${i === active ? " on" : ""}${i === prev ? " prev" : ""}`}
                  aria-hidden={i !== active}
                >
                  <Image
                    src={mo.main.src}
                    alt={i === active ? mo.main.alt : ""}
                    fill
                    sizes="(max-width: 960px) 80vw, 480px"
                    style={{ objectPosition: mo.main.position ?? "50% 50%" }}
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>

            <div className="arch">
              {moments.map((mo, i) => (
                <div
                  key={mo.arch.src}
                  className={`slide${i === active ? " on" : ""}${i === prev ? " prev" : ""}`}
                  aria-hidden={i !== active}
                >
                  <Image
                    src={mo.arch.src}
                    alt={i === active ? mo.arch.alt : ""}
                    fill
                    sizes="220px"
                    style={{ objectPosition: mo.arch.position ?? "50% 50%" }}
                  />
                </div>
              ))}
            </div>

            <span className="blok" aria-hidden="true" />
            <span className="caption" aria-live={auto ? "off" : "polite"}>
              {m.caption}
            </span>
          </div>
        </div>

        <dl className="cijfers" ref={cijferRef}>
          {cijfers.map((c, i) => (
            <div key={c.label} data-reveal={i}>
              <dt>
                {fmt(Math.round(c.to * t))}
                {c.suffix}
              </dt>
              <dd>{c.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
