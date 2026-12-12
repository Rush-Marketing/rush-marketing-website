"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type SpotItem = {
  title: string;
  body: string;
  img: { src: string; alt: string; position?: string };
};

type Props = {
  items: SpotItem[];
  /** Vorm van het beeld: boog of cirkel, zoals in het brandbook. */
  shape: "arch" | "circle";
  /** Beeld links of rechts van de lijst. */
  stage?: "left" | "right";
  label: string;
  /** Kop boven de lijst, in dezelfde kolom. */
  head?: React.ReactNode;
};

/**
 * Lijst met onderwerpen naast een beeld in boog- of cirkelvorm. Wie over een onderwerp
 * beweegt of erop klikt, ziet de uitleg en de bijbehorende foto. Zelfde vormentaal als
 * "Wie wij zijn": groen vlak, crème rand, goudblok.
 */
export function Spotlight({
  items,
  shape,
  stage = "right",
  label,
  head,
}: Props) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const srcs = [...new Set(items.map((it) => it.img.src))];
  const current = items[active].img.src;
  const prevSrc = prev === null ? null : items[prev].img.src;

  const go = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    el.style.setProperty(
      "--my",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--mx", "0");
    stageRef.current?.style.setProperty("--my", "0");
  };

  return (
    <div className={`spot spot-${shape} stage-${stage}`}>
      <div className="spot-text">
        {head}
        <ol className="spot-list" aria-label={label}>
          {items.map((it, i) => (
            <li
              key={it.title}
              data-on={i === active ? "" : undefined}
              data-reveal={i % 4}
            >
              <button
                type="button"
                aria-expanded={i === active}
                onClick={() => go(i)}
                onMouseEnter={() => go(i)}
                onFocus={() => go(i)}
              >
                <span className="n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="t">{it.title}</span>
              </button>
              <div className="b">
                <p>{it.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="spot-stage"
        ref={stageRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        data-reveal="1"
      >
        <div className="disc" aria-hidden="true" />
        <div className="frame">
          {srcs.map((src) => {
            const it = items.find((x) => x.img.src === src)!;
            const on = src === current;
            return (
              <div
                key={src}
                className={`slide${on ? " on" : ""}${src === prevSrc && !on ? " prev" : ""}`}
                aria-hidden={!on}
              >
                <Image
                  src={src}
                  alt={on ? items[active].img.alt : ""}
                  fill
                  sizes="(max-width: 960px) 90vw, 520px"
                  style={{
                    objectPosition:
                      (on ? items[active] : it).img.position ?? "50% 40%",
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="blok" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
      </div>
    </div>
  );
}
