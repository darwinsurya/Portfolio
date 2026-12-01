import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { MaskedLine } from './Reveal';

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell hero__shell">
        <div className="hero__meta">
          <p>
            <span className="mono-label">Darwin K</span>
            <span className="hero__meta-sep" aria-hidden="true">
              /
            </span>
            {PROFILE.role && (
              <span className="mono-label">{PROFILE.role}</span>
            )}
          </p>
          <p className="hero__meta-right">
            <span className="mono-label">Portfolio</span>
            <span className="hero__meta-sep" aria-hidden="true">
              /
            </span>
            <span className="mono-label">2026</span>
          </p>
        </div>

        <h1 className="hero__title" id="hero-title" aria-label="Darwin K, Full-stack developer">
          <MaskedLine animateOnLoad delay={0} className="hero__line">
            <span aria-hidden="true">Darwin K</span>
          </MaskedLine>
          <MaskedLine animateOnLoad delay={0.06} className="hero__line">
            <span aria-hidden="true">Full-stack</span>
          </MaskedLine>
          <MaskedLine animateOnLoad delay={0.12} className="hero__line hero__line--outline">
            <span aria-hidden="true">developer</span>
          </MaskedLine>
        </h1>

        <div className="hero__foot">
          <motion.div
            className="hero__intro"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="hero__lede">{PROFILE.intro}</p>
            <div className="hero__actions">
              <MagneticButton href="#work" className="hero-cta hero-cta--primary">
                <span>View selected work</span>
                <span className="hero-cta__icon" aria-hidden="true">
                  ↗
                </span>
              </MagneticButton>
              <a className="text-link" href={PROFILE.resume} download>
                Download résumé
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero__facts"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <dl>
              <div>
                <dt>Based in</dt>
                <dd>{PROFILE.shortLocation}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Full-stack web development</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span className="status-dot" aria-hidden="true" />
                  {PROFILE.availability}
                </dd>
              </div>
            </dl>
            <a className="scroll-cue" href="#work" aria-label="Scroll to selected work">
              <span className="scroll-cue__line" aria-hidden="true" />
              <span className="mono-label">Scroll to explore</span>
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
