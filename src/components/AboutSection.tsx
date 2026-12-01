import { BACKGROUND, PROFILE, SKILLS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about__grid">
          <div className="about__aside">
            <Reveal>
              <span className="section-index" aria-hidden="true">
                02
              </span>
              <div className="about__monogram" aria-hidden="true">
                DK
              </div>
            </Reveal>

            <Reveal delay={0.12} className="about__aside-meta">
              <dl className="about__facts">
                <div>
                  <dt>Base</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>B.Tech IT, class of 2026</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className="status-dot" aria-hidden="true" />
                    {PROFILE.availability}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="about__copy">
            <Reveal>
              <h2 className="about__statement" id="about-title">
                About me
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="about__prose">
                <p>
                  I build accessible, responsive interfaces and Java services with clear business rules.
                </p>
                <p>
                  On a team ERP project, I built and debugged assignment tracking and parent-teacher communication. I also placed second in the IEEE Error Detection contest.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="skills" aria-label="Skills">
                {SKILLS.map((group) => (
                  <div className="skill-row" key={group.label}>
                    <span className="skill-row__label mono-label">{group.label}</span>
                    <ul className="skill-row__items">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="about__ledger">
          <div className="about__ledger-head mono-label">
            <span>Background</span>
            <span>Selected records</span>
          </div>
          {BACKGROUND.slice(0, 1).map((entry, index) => (
            <Reveal key={entry.title} delay={index * 0.05}>
              <article className="ledger-row">
                <span className="ledger-row__period mono-label">{entry.period}</span>
                <div className="ledger-row__main">
                  <h3>{entry.title}</h3>
                  <p className="ledger-row__place">{entry.place}</p>
                </div>
                <p className="ledger-row__note">{entry.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
