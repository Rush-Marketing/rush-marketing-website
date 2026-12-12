import { sollicitatieStappen as steps } from "@/data/sollicitatie";

export function Proces() {
  return (
    <section className="proces" id="proces">
      <div className="container">
        <div className="section-intro">
          <span className="hand" data-reveal>
            Solliciteren bij Rush
          </span>
          <h2 data-reveal="1">
            Zo werkt <em>solliciteren</em>.
          </h2>
          <p data-reveal="2">
            Twee gesprekken, een kijkje bij het team en binnen een week duidelijkheid. We reageren
            altijd binnen een paar werkdagen, ook als het een keer niet matcht.
          </p>
        </div>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.n} className="step" data-reveal={i % 4}>
              <span className="n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
