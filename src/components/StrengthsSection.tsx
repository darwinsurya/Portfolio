import { STRENGTHS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function StrengthsSection() {
  return (
    <section className="section strengths" id="strengths" aria-labelledby="strengths-title">
      <div className="shell">
        <div className="strengths__head">
          <Reveal>
            <h2 className="strengths__title" id="strengths-title">
              <span className="section-index" aria-hidden="true">
                03
              </span>
              {STRENGTHS.title}
            </h2>
            <p className="strengths__sub">{STRENGTHS.subtitle}</p>
          </Reveal>
        </div>

        <div className="strengths__grid">
          {STRENGTHS.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <article className="strength-card">
                <div className="strength-card__head">
                  <span className="mono-label">{item.label}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="strength-card__body">
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
