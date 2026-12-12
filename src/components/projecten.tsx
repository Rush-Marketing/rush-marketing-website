"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useMemo } from "react";

import { projectCategories, projecten, type Project } from "@/data/projecten";

import { LoopVideo } from "./loop-video";

type Open = { project: Project; photo: number } | null;

/**
 * Projectenmuur: filterbare tegels met mensen in actie. Een tegel met
 * meerdere foto's wisselt bij hover; klikken opent een lightbox met
 * pijlen, toetsenbord (Esc, links, rechts) en swipe.
 */
export function Projecten() {
  const [filter, setFilter] = useState<string>("Alles");
  const [open, setOpen] = useState<Open>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const visible = useMemo(
    () => (filter === "Alles" ? projecten : projecten.filter((p) => p.category === filter)),
    [filter],
  );

  /** Bladert door de foto's van een project en loopt daarna door naar het
   * volgende project binnen het actieve filter. */
  const step = useCallback(
    (dir: 1 | -1) => {
      setOpen((o) => {
        if (!o) return o;
        const photo = o.photo + dir;
        if (photo >= 0 && photo < o.project.photos.length) return { ...o, photo };
        const i = visible.indexOf(o.project);
        const next = visible[(i + dir + visible.length) % visible.length];
        return { project: next, photo: dir === 1 ? 0 : next.photos.length - 1 };
      });
    },
    [visible],
  );

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  const photo = open ? open.project.photos[open.photo] : null;

  return (
    <section className="projecten" id="projecten">
      <div className="container">
        <div className="section-intro">
          <span className="hand" data-reveal>
            Wat we maken
          </span>
          <h2 data-reveal="1">
            Geen dag hetzelfde, wel altijd <em>samen</em>.
          </h2>
          <p data-reveal="2">Klik op een project en blader door de foto&apos;s.</p>
        </div>

        <div className="filters" role="toolbar" aria-label="Filter projecten" data-reveal="2">
          {["Alles", ...projectCategories].map((c) => (
            <button
              key={c}
              type="button"
              className={c === filter ? "on" : undefined}
              aria-pressed={c === filter}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="wall">
          {visible.map((p) => (
            <li
              key={p.slug}
              className={`card${p.wide ? " wide" : ""}${p.tall ? " tall" : ""}`}
            >
              <button
                type="button"
                className="hit"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpen({ project: p, photo: 0 });
                }}
                aria-label={`${p.title}: bekijk ${p.photos.length === 1 ? "de foto" : `${p.photos.length} foto's`}`}
              >
                {p.video && <LoopVideo src={p.video.src} poster={p.video.poster} className="loop" />}
                {(p.video ? p.photos.slice(0, 1) : p.photos.slice(0, 2)).map((ph, i) => (
                  <Image
                    key={ph.src}
                    src={ph.src}
                    alt={i === 0 ? ph.alt : ""}
                    fill
                    sizes={
                      p.wide
                        ? "(max-width: 960px) 100vw, 66vw"
                        : "(max-width: 960px) 100vw, 33vw"
                    }
                    style={{ objectPosition: ph.position ?? "50% 50%" }}
                    className={p.video ? "under" : i === 0 ? "first" : "second"}
                  />
                ))}
                <span className="shade" />
                <span className="tag">{p.category}</span>
                {p.video && <span className="live" aria-hidden="true">● Video</span>}
                {p.photos.length > 1 && <span className="count">{p.photos.length} foto&apos;s</span>}
                <span className="copy">
                  <b>{p.title}</b>
                  <span>{p.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && photo && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={open.project.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} type="button" className="lb-close" onClick={close} aria-label="Sluiten">
            <span aria-hidden="true">×</span>
          </button>
          <button type="button" className="lb-nav prev" onClick={() => step(-1)} aria-label="Vorige foto">
            <span aria-hidden="true">‹</span>
          </button>
          <figure key={photo.src} className="lb-figure">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="90vw"
            />
            <figcaption>
              <span className="tag">{open.project.category}</span>
              <b>{open.project.title}</b>
              <span>{open.project.text}</span>
              {open.project.photos.length > 1 && (
                <span className="lb-count">
                  {open.photo + 1} / {open.project.photos.length}
                </span>
              )}
            </figcaption>
          </figure>
          <button type="button" className="lb-nav next" onClick={() => step(1)} aria-label="Volgende foto">
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </section>
  );
}
