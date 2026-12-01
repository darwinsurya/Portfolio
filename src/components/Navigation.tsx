import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { id: 'work', index: '01', label: 'Work' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'credentials', index: '03', label: 'Credentials' },
  { id: 'contact', index: '04', label: 'Contact' },
];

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

export function Navigation() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const time = useLocalTime(PROFILE.timeZone);
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections = [
      document.getElementById('top'),
      ...NAV_ITEMS.map((item) => document.getElementById(item.id)),
    ].filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActive(id === 'top' ? null : id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel');
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`;
      },
    });
    ScrollTrigger.refresh();

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const menu = menuRef.current;
    const focusable = menu?.querySelectorAll<HTMLElement>('a, button');
    window.requestAnimationFrame(() => focusable?.[0]?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !menu) return;
      const focusables = Array.from(menu.querySelectorAll<HTMLElement>('a, button'));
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
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div id="nav-sentinel" className="nav-sentinel" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
        <div className="nav-bar">
          <a className="wordmark" href="#top" aria-label="Darwin K, back to top">
            <span className="wordmark__mark" aria-hidden="true">
              ✳
            </span>
            <span className="wordmark__name">Darwin K</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                <span className="nav-link__index">{item.index}</span>
                <span>{item.label}</span>
                {active === item.id && (
                  <motion.span
                    className="nav-link__line"
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="nav-meta">
            <span className="nav-status">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="nav-time" aria-label={`Local time in Chennai: ${time}`}>
              {time} <span>IST</span>
            </span>
            <a className="nav-resume" href={PROFILE.resume} download>
              Résumé <span aria-hidden="true">↓</span>
            </a>
            <button
              ref={toggleRef}
              className="nav-toggle"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="nav-toggle__glyph" aria-hidden="true">
                {open ? '×' : '≡'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="mobile-menu"
            initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? undefined : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu__inner">
              <p className="mobile-menu__label">Index</p>
              <nav aria-label="Mobile">
                {NAV_ITEMS.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className="mobile-link"
                    onClick={close}
                    initial={reduce ? false : { y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.12 + index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span className="mobile-link__index">{item.index}</span>
                    <span>{item.label}</span>
                    <span className="mobile-link__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-menu__footer">
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                <a href={PROFILE.resume} download>
                  Download résumé ↓
                </a>
                <div className="mobile-menu__socials">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                </div>
                <span className="mobile-menu__time">{time} IST</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
