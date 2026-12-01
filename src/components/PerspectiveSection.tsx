import { PERSPECTIVE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function PerspectiveSection() {
  return (
    <section className="section perspective" id="approach" aria-labelledby="approach-title">
      <div className="shell">
        <div className="perspective__head">
          <Reveal>
            <h2 className="perspective__title" id="approach-title">
              <span className="section-index" aria-hidden="true">
                04
              </span>
              Ways of <span className="outline">working</span>
            </h2>
            <p className="perspective__sub">
              A short note on how I approach interface work, from first sketch to final pass.
            </p>
          </Reveal>

          <Reveal className="perspective__aside" delay={0.1}>
            <span className="mono-label">Approach</span>
            <span className="mono-label">Three principles</span>
          </Reveal>
        </div>

        <div className="perspective__grid">
          <Reveal className="perspective__quote" amount={0.15}>
            <blockquote>
              <p>{PERSPECTIVE.quote}</p>
              <footer>
                <cite>{PERSPECTIVE.attribution}</cite>
              </footer>
            </blockquote>

            <ul className="perspective__notes" aria-label="Working notes">
              {PERSPECTIVE.notes.map((note) => (
                <li key={note}>“{note}”</li>
              ))}
            </ul>
          </Reveal>

          <div className="perspective__principles">
            {PERSPECTIVE.principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.07}>
                <article className="principle">
                  <span className="principle__num mono-label">{principle.number}</span>
                  <div className="principle__body">
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="perspective__foot">
          <span className="mono-label">Continue</span>
          <nav aria-label="Continue exploring">
            <a className="text-link" href="#work">
              Selected work <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#credentials">
              Credentials <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#contact">
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
