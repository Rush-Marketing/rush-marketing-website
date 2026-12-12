"use client";

import Image from "next/image";
import { useState } from "react";

import { employees, teams, type TeamSlug } from "@/data/employees";
import { openJobs } from "@/data/jobs";

/** Eerste letter van voor- en achternaam, zonder tussenvoegsels. */
function initials(name: string): string {
  const parts = name.split(" ").filter((w) => /^[A-ZÀ-Ý]/.test(w));
  return `${parts[0]?.[0] ?? ""}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`;
}

export function People() {
  const [team, setTeam] = useState<TeamSlug | "alle">("alle");
  const [all, setAll] = useState(false);

  const current = teams.find((t) => t.slug === team);
  const people = team === "alle" ? employees : employees.filter((e) => e.teamSlug === team);
  const openRoles = current ? openJobs.filter((j) => j.team === current.name).length : 0;

  return (
    <section className="people" id="team">
      <div className="container">
        <div className="section-intro">
          <span className="hand" data-reveal>
            Wie doet wat
          </span>
          <h2 data-reveal="1">
            {employees.length} mensen.
            <br />
            Bij naam <em>en toenaam</em>.
          </h2>
          <p data-reveal="2">Geen stockfoto&apos;s. Dit zijn je collega&apos;s, en waarvoor je ze belt.</p>
        </div>

        <div className="team-filters" role="group" aria-label="Kies een team" data-reveal="2">
          <button type="button" aria-pressed={team === "alle"} onClick={() => setTeam("alle")}>
            Iedereen <span>{employees.length}</span>
          </button>
          {teams.map((t) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={team === t.slug}
              onClick={() => setTeam(t.slug)}
            >
              {t.name} <span>{employees.filter((e) => e.teamSlug === t.slug).length}</span>
            </button>
          ))}
        </div>

        <div className="team-note" aria-live="polite">
          {current ? (
            <p>
              {current.description}
              {openRoles > 0 ? (
                <>
                  {" "}
                  <a href="#jobs">
                    {openRoles} open {openRoles === 1 ? "rol" : "rollen"} →
                  </a>
                </>
              ) : null}
            </p>
          ) : (
            <p>Kies een team, of bekijk iedereen. Op elke foto staat waarvoor je iemand belt.</p>
          )}
        </div>

        <ul className={`team-grid${team !== "alle" || all ? " open" : ""}`} key={team}>
          {people.map((p, i) => (
            <li key={p.name} className="card" tabIndex={0} style={{ "--i": i } as React.CSSProperties}>
              <div className="photo">
                {p.avatarUrl ? (
                  <Image src={p.avatarUrl} alt={p.name} fill sizes="(max-width: 560px) 45vw, 220px" quality={90} />
                ) : (
                  <span className="initials" aria-hidden="true">
                    {initials(p.name)}
                  </span>
                )}
                <div className="overlay">
                  <p className="bio">{p.bio}</p>
                  <p className="call">
                    <b>Bel voor:</b> {p.callFor}
                  </p>
                </div>
              </div>
              <div className="meta">
                <b>{p.name}</b>
                <span>{p.role}</span>
              </div>
            </li>
          ))}
        </ul>
        {team === "alle" && !all ? (
          <button type="button" className="btn btn-primary team-more" onClick={() => setAll(true)}>
            Toon alle {employees.length} collega&apos;s
          </button>
        ) : null}
      </div>
    </section>
  );
}
