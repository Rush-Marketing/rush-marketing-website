import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";

import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { employees } from "@/data/employees";
import { jobBySlug, jobs } from "@/data/jobs";
import { sollicitatieStappen } from "@/data/sollicitatie";

const werkwijze = [
  {
    title: "Echt ontzorgen",
    body: "We doen wat we beloven en denken vooruit. Een plan is een afspraak.",
  },
  {
    title: "Samen dichtbij",
    body: "We kennen de ondernemers bij naam en helpen elkaar, ook tussen teams.",
  },
  {
    title: "Steeds slimmer",
    body: "Start before you're ready: gewoon doen, kijken wat werkt en beter maken.",
  },
];

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = jobBySlug(slug);
  if (!job) return { title: "Vacature niet gevonden · Rush Marketing" };
  return {
    title: `${job.title} · Rush Marketing`,
    description: job.summary,
  };
}

export default async function JobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = jobBySlug(slug);
  if (!job) notFound();

  const filled = job.status === "Vervuld";
  const mailSubject = encodeURIComponent(`Sollicitatie: ${job.title}`);
  const mailBody = encodeURIComponent(
    `Hoi Rush Marketing,\n\nIk reageer graag op de vacature "${job.title}".\n\n`,
  );
  const contactEmail = job.contactEmail ?? "info@rushmarketing.nl";
  const mailHref = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;
  const collegas = job.teamSlug
    ? employees.filter((e) => e.teamSlug === job.teamSlug && e.isLead)
    : [];
  const stef = employees.find((e) => e.name === "Stef Bosgoed");

  return (
    <>
      <SmoothScroll />
      <Nav />

      <header className="job-hero">
        <div className="container">
          <Link href="/#jobs" className="back">
            ← Alle vacatures
          </Link>
          <h1 style={{ viewTransitionName: `job-${job.slug}` }}>{job.title}</h1>
          <div className="meta">
            <span
              className={`pill status${job.status === "Open" ? " open" : ""}${filled ? " filled" : ""}`}
            >
              {job.status}
            </span>
            <span className="pill">{job.team}</span>
            <span className="pill">Doetinchem</span>
          </div>
        </div>
      </header>

      {job.image && (
        <figure className="job-photo">
          <div className="container">
            <Image
              src={job.image.src}
              alt={job.image.alt}
              width={1800}
              height={1200}
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
            <figcaption>{job.image.caption}</figcaption>
          </div>
        </figure>
      )}

      <section className="job-body">
        <div className="container">
          <div className="layout">
            <div className="content">
              {filled && (
                <p className="filled-note">
                  Deze rol is vervuld. We laten de vacature staan, zodat je ziet wat voor mensen
                  we zoeken. Past dit bij jou? Een{" "}
                  <a href="mailto:info@rushmarketing.nl?subject=Open%20sollicitatie">
                    open sollicitatie
                  </a>{" "}
                  is
                  altijd welkom.
                </p>
              )}
              <p className="lede">{job.summary}</p>

              <h2>Wat ga je doen?</h2>
              <ul>
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>

              <h2>Wat breng je mee?</h2>
              <ul>
                {job.requirements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>

              <h2>Waar je terechtkomt</h2>
              <p className="how">
                Rush Marketing is het servicekantoor achter Kitchen4All en Sani4All: 49 winkels van
                zelfstandige ondernemers, en we willen er elk jaar zo&apos;n tien bij. Met ruim twintig
                collega&apos;s in Doetinchem doen we marketing, tech, data en franchise voor al die
                winkels. Alles wat we doen moet je terugzien op de winkelvloer. We werken AI-first:
                AI hoort bij ieders dagelijkse werk, en we leren het elkaar.
              </p>

              <h2>Zo werken we</h2>
              <div className="werkwijze">
                {werkwijze.map((w) => (
                  <div key={w.title}>
                    <b>{w.title}</b>
                    <p>{w.body}</p>
                  </div>
                ))}
              </div>
              <p className="how">
                Samen op kantoor in Doetinchem, op woensdag vanuit huis. Maandag kookt er iemand uit
                het team en lunchen we samen. Elke week een uur sporten met een personal trainer in
                werktijd, opleidingsbudget en vier teamdagen per jaar.{" "}
                <Link href="/#projecten">Kijk wat we maken →</Link>
              </p>

              {collegas.length > 0 && (
                <>
                  <h2>Met wie je werkt</h2>
                  <ul className="collegas">
                    {collegas.map((c) => (
                      <li key={c.name}>
                        {c.avatarUrl ? (
                          <Image src={c.avatarUrl} alt={c.name} width={120} height={120} />
                        ) : (
                          <span className="initials" aria-hidden="true">
                            {c.name
                              .split(" ")
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join("")}
                          </span>
                        )}
                        <span>
                          <b>{c.name}</b>
                          <span>{c.role}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="how">
                    <Link href="/#team">Bekijk het hele team →</Link>
                  </p>
                </>
              )}

              {!filled && job.eersteGesprek && (
                <>
                  <h2>Zo verloopt het</h2>
                  <ol className="route">
                    {sollicitatieStappen.map((st) => (
                      <li key={st.n}>
                        <span className="n">{st.n}</span>
                        <b>{st.title}</b>
                        <p>{st.body}</p>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            <aside className="aside">
              <b>In het kort</b>
              <dl>
                <div>
                  <dt>Team</dt>
                  <dd>{job.team}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{job.status}</dd>
                </div>
                <div>
                  <dt>Locatie</dt>
                  <dd>Doetinchem</dd>
                </div>
                {job.facts?.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              {filled ? (
                <Link href="/#jobs" className="btn btn-primary">
                  Bekijk open rollen
                </Link>
              ) : (
                <a href={mailHref} className="btn btn-primary">
                  Solliciteer
                </a>
              )}
              {!filled && job.eersteGesprek && stef && (
                <div className="contact-card">
                  {stef.avatarUrl && (
                    <Image src={stef.avatarUrl} alt={stef.name} width={112} height={112} />
                  )}
                  <span>
                    <small>Je eerste gesprek is met</small>
                    <b>{stef.name}</b>
                    <span>Directeur Finance & Strategie</span>
                  </span>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {!filled && (
      <section className="job-apply">
        <div className="container">
          <h2>
            Kom een keer <em>langs</em>.
          </h2>
          <p>
            Stuur je bericht met CV of LinkedIn. We reageren binnen een paar werkdagen en nodigen
            je, als het klikt, graag uit voor een goed gesprek op kantoor.
          </p>
          <div className="ctas">
            <a href={mailHref} className="btn btn-light">
              {contactEmail}
            </a>
          </div>
          <Image
            src="/logos/zo-fijn-script.png"
            alt="Zo fijn kan 't zijn"
            width={2417}
            height={542}
            className="slogan"
          />
        </div>
      </section>
      )}

      <Footer />
    </>
  );
}
