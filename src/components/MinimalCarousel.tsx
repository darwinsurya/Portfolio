import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { CASE_STUDIES } from './ProjectCaseStudy';
import { Reveal } from './Reveal';

export function MinimalCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState<ProjectItem | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const active = PROJECTS[activeIndex];
  const hovered = hoverIndex === null ? null : PROJECTS[hoverIndex];

  const signalSculpture = (index: number) => {
    if (reduce) return;
    window.dispatchEvent(
      new CustomEvent('sculpture:intent', { detail: { kind: 'project', index } }),
    );
  };

  const go = (direction: 1 | -1) => {
    setActiveIndex((index) => (index + direction + PROJECTS.length) % PROJECTS.length);
  };

  useEffect(() => {
    if (!expanded) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(null);
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [expanded]);

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="work__head">
          <Reveal className="work__heading">
            <h2 className="work__title" id="work-title">
              <span className="section-index" aria-hidden="true">
                01
              </span>
              Selected <span className="outline">work</span>
            </h2>
            <p className="work__sub">A few things I have designed, built, and shipped.</p>
          </Reveal>

          <Reveal className="work__aside" delay={0.12}>
            <span className="mono-label">2024 – 2025</span>
            <span className="mono-label">{String(PROJECTS.length).padStart(2, '0')} projects</span>
          </Reveal>
        </div>

        <div className="work__grid">
          <div className="work__index">
            <div className="work__rows">
              {PROJECTS.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`work-row ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveIndex(index);
                      signalSculpture(index);
                    }}
                    onPointerEnter={() => {
                      setHoverIndex(index);
                      signalSculpture(index);
                    }}
                    onPointerLeave={() => setHoverIndex(null)}
                    onFocus={() => {
                      setHoverIndex(index);
                      signalSculpture(index);
                    }}
                    onBlur={() => setHoverIndex(null)}
                    aria-pressed={isActive}
                    aria-controls="work-preview"
                  >
                    <span className="work-row__num">{project.index}</span>
                    <span className="work-row__body">
                      <span className="work-row__title">{project.title}</span>
                      <span className="work-row__cat">{project.category}</span>
                    </span>
                    <span className="work-row__year">{project.year}</span>
                    <span className="work-row__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="work__index-foot">
              <a
                className="text-link"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                All repositories <span aria-hidden="true">↗</span>
              </a>

              <div className="work__controls" aria-label="Project controls">
                <span className="work__counter mono-label">
                  {active.index} <span>/</span> {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => go(-1)}
                  aria-label="Previous project"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => go(1)}
                  aria-label="Next project"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="work__stage" id="work-preview">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active.id}
                layoutId={`work-panel-${active.id}`}
                className="work-preview"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="work-preview__media"
                  onClick={() => setExpanded(active)}
                  aria-label={`View case study: ${active.title}`}
                >
                  {active.image && (
                    <img src={active.image} alt={`Screenshot of ${active.title}`} loading="lazy" />
                  )}
                  <span className="work-preview__watermark" aria-hidden="true">
                    {active.index}
                  </span>
                  <span className="work-preview__open">
                    View case <span aria-hidden="true">↗</span>
                  </span>
                </button>

                <div className="work-preview__body">
                  <div className="work-preview__meta">
                    <span>{active.category}</span>
                    <span>{active.year}</span>
                  </div>
                  <h3 className="work-preview__title">{active.title}</h3>
                  <p className="work-preview__summary">{active.summary}</p>
                  <div className="case-links">
                    {CASE_STUDIES[active.id] && (
                      <a className="text-link" href={`#case/${active.id}`}>Read case study</a>
                    )}
                    <a className="text-link" href={active.repoUrl} target="_blank" rel="noreferrer">Source</a>
                    {active.liveUrl && (
                      <a className="text-link" href={active.liveUrl} target="_blank" rel="noreferrer">Live demo</a>
                    )}
                  </div>
                  <div className="work-preview__foot">
                    <p className="work-preview__stack">{active.stack.join(' / ')}</p>
                    <span className="mono-label">Case {active.index}</span>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            <AnimatePresence>
              {hovered && hovered.id !== active.id && hovered.image && (
                <motion.div
                  key={hovered.id}
                  className="work-hover-peek"
                  initial={
                    reduce ? false : { clipPath: 'inset(0 100% 0 0)', opacity: 0.65 }
                  }
                  animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                  exit={reduce ? undefined : { clipPath: 'inset(0 0 0 100%)', opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                >
                  <img src={hovered.image} alt="" />
                  <span className="work-hover-peek__label mono-label">
                    {hovered.index} / preview
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="sr-only" aria-live="polite">
              {active.title} selected.
            </p>
          </div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {expanded && (
            <motion.div
            className="case-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setExpanded(null);
            }}
          >
            <motion.div
              ref={panelRef}
              layoutId={`work-panel-${expanded.id}`}
              className="case-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                ref={closeRef}
                type="button"
                className="case-panel__close"
                onClick={() => setExpanded(null)}
                aria-label="Close case study"
              >
                <span>Close</span>
                <span aria-hidden="true">×</span>
              </button>

              <div className="case-panel__media">
                {expanded.image && (
                  <img src={expanded.image} alt={`Screenshot of ${expanded.title}`} />
                )}
              </div>

              <div className="case-panel__body">
                <div className="case-panel__meta">
                  <span>
                    Case {expanded.index} / {expanded.category}
                  </span>
                  <span>{expanded.year}</span>
                </div>
                <h2 className="case-panel__title" id="case-title">
                  {expanded.title}
                </h2>
                <p className="case-panel__summary">{expanded.summary}</p>

                <div className="case-panel__details">
                  <p>{expanded.description}</p>
                  <dl className="case-panel__facts">
                    <div>
                      <dt>Role</dt>
                      <dd>Design and development</dd>
                    </div>
                    <div>
                      <dt>Stack</dt>
                      <dd>{expanded.stack.join(', ')}</dd>
                    </div>
                  </dl>
                </div>

                <div className="case-panel__actions">
                  {expanded.liveUrl && (
                    <a
                      className="button button--solid"
                      href={expanded.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit live site <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a
                    className="button button--ghost"
                    href={expanded.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
