import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { MaskedLine, Reveal } from './Reveal';

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }).format(new Date());

    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  return time;
}

export function FooterSection() {
  const time = useLocalTime(PROFILE.timeZone);

  return (
    <footer className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal className="contact__top">
          <p className="contact__status">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <p className="contact__note">
            Have a project, a role, or a question? My inbox is open.
          </p>
        </Reveal>

        <h2 className="contact__title" id="contact-title" aria-label="Let's make something considered.">
          <MaskedLine>
            <span aria-hidden="true">Let&rsquo;s make</span>
          </MaskedLine>
          <MaskedLine delay={0.08} className="outline">
            <span aria-hidden="true">something</span>
          </MaskedLine>
          <MaskedLine delay={0.16}>
            <span aria-hidden="true">considered.</span>
          </MaskedLine>
        </h2>

        <div className="contact__actions">
          <MagneticButton
            className="contact__email"
            href={`mailto:${PROFILE.email}`}
            ariaLabel={`Email Darwin K at ${PROFILE.email}`}
            strength={0.1}
          >
            <span>{PROFILE.email}</span>
            <span className="contact__email-arrow" aria-hidden="true">
              ↗
            </span>
          </MagneticButton>

          <div className="contact__links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={PROFILE.resume} download>
              Résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="contact__base">
          <span>© 2026 {PROFILE.name}</span>
          <span>{PROFILE.shortLocation}</span>
          <span>{time} IST</span>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
