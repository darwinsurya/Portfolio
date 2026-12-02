import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { ensureGlobalPointer, Home, pointerState, Star, Underline, Wordmark } from './components/Home';
import { CodePage, ContactPage, LabPage, WorkPage } from './components/Pages';
import { ProjectCaseStudy } from './components/ProjectCaseStudy';
import { asset } from './data/asset';
import { PROFILE, PROJECTS } from './data/portfolioData';

const navigation = [
  ['Home', '#top'],
  ['Code', '#code'],
  ['Lab', '#lab'],
  ['Work', '#work/all'],
  ['Contact', '#contact'],
];

function resolvePage(hash: string) {
  if (hash.startsWith('#case/') && PROJECTS.some(project => `#case/${project.id}` === hash)) return 'case';
  if (['#code', '#about'].includes(hash)) return 'code';
  if (['#lab', '#credentials'].includes(hash)) return 'lab';
  if (hash === '#work/all') return 'work';
  if (hash === '#contact') return 'contact';
  return 'home';
}

function Header({ page }: { page: ReturnType<typeof resolvePage> }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(page === 'code');

  useEffect(() => {
    let previous = window.scrollY;
    setHidden(false);
    const updateContrast = () => {
      setScrolled(window.scrollY > 16);
      if (page === 'code') {
        setOverDark(true);
        return;
      }
      const darkSections = document.querySelectorAll<HTMLElement>('.dark');
      const headerMid = 44;
      const isDark = Array.from(darkSections).some(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= headerMid && rect.bottom >= headerMid;
      });
      setOverDark(isDark);
    };
    const onScroll = () => {
      const current = Math.max(0, window.scrollY);
      if (current < 100 || Math.abs(current - previous) > 3) {
        setHidden(current > 100 && current > previous);
        previous = current;
      }
      updateContrast();
    };
    updateContrast();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateContrast);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateContrast);
    };
  }, [page]);

  return <header className={`site-header${hidden ? ' header-hidden' : ''}${scrolled ? ' header-scrolled' : ''}${overDark ? ' header-dark' : ''}`}>
    <a href="#top" className="brand" aria-label="Darwin K, home">
      <img src={asset('favicon.svg')} alt="" width={34} height={34} />
      <span><strong>{PROFILE.name}</strong><small>{PROFILE.role}</small></span>
    </a>
    <nav aria-label="Main navigation">
      {navigation.map(([label, href]) => <a key={href} href={href} aria-current={page === label.toLowerCase() || (page === 'case' && label === 'Work') ? 'page' : undefined} className={label === 'Contact' ? 'nav-contact' : label === 'Home' ? 'nav-home' : undefined}>
        {label}{label === 'Contact' && <span aria-hidden="true">↗</span>}
      </a>)}
    </nav>
  </header>;
}

function ContactCallout() {
  return <section className="contact-callout" aria-labelledby="contact-callout-title">
    <h2 id="contact-callout-title" data-reveal>Let’s work<br />together.</h2>
    <a className="pill" href="#contact">Contact me</a>
    <p>or reach out via email at</p>
    <a className="callout-email" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
  </section>;
}

function Footer() {
  const markRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    ensureGlobalPointer();
    let frame = 0;
    const syncMark = () => {
      frame = 0;
      const el = markRef.current;
      if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = el.getBoundingClientRect();
      if (pointerState.active && rect.width && rect.height && pointerState.x >= rect.left && pointerState.x <= rect.right && pointerState.y >= rect.top && pointerState.y <= rect.bottom) {
        const nx = (pointerState.x - rect.left) / rect.width - 0.5;
        const ny = (pointerState.y - rect.top) / rect.height - 0.5;
        el.style.setProperty('--fx', `${(nx * 100).toFixed(2)}%`);
        el.style.setProperty('--fy', `${(ny * 100).toFixed(2)}%`);
        el.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(2)}%`);
        el.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(2)}%`);
      } else {
        el.style.removeProperty('--fx');
        el.style.removeProperty('--fy');
        el.style.removeProperty('--gx');
        el.style.removeProperty('--gy');
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(syncMark); };
    window.addEventListener('pointermove', queue, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', queue);
      window.removeEventListener('scroll', queue);
    };
  }, []);

  return <footer className="site-footer page-gutter">
    <div className="footer-layout">
      <div><p className="mono">Menu</p><nav aria-label="Footer navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></div>
      <div><p className="mono">Portfolio</p><nav aria-label="Portfolio resources">
        <a href="#about">About me</a><a href="#work/all">Selected projects</a><a href="#credentials">Credentials</a><a href={PROFILE.resume} download>Download résumé</a>
      </nav></div>
      <address>{PROFILE.location}<br /><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></address>
      <div className="footer-socials"><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
    </div>
    <a
      ref={markRef}
      className="footer-mark"
      href="#top"
      aria-label="Darwin K, back to home"
    >
      <span className="footer-mark-star top" aria-hidden="true"><Star /></span>
      <span className="footer-mark-star bottom" aria-hidden="true"><Star /></span>
      <Wordmark reactive />
      <span className="footer-mark-line" aria-hidden="true"><Underline /></span>
    </a>
    <div className="footer-end"><a href="#top">Back to top ↑</a><p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p></div>
  </footer>;
}

interface ProjectOrigin {
  hash: string;
  scroll: number;
  linkId: string;
}

function getReturnPoint(hash: string): ProjectOrigin | undefined {
  const saved = history.state?.portfolioReturn as ProjectOrigin | undefined;
  return saved?.hash === hash ? saved : undefined;
}

function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone();
      return;
    }

    let frame = 0;
    let fontsReady = false;
    document.fonts.ready.then(() => { fontsReady = true; });
    const start = performance.now();
    const minDuration = 650;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const value = fontsReady ? Math.round(eased * 100) : Math.min(92, Math.round(eased * 92));
      setProgress(value);

      if (ratio >= 1 && fontsReady) {
        setProgress(100);
        setLeaving(true);
        window.setTimeout(onDone, 520);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div className={`preloader${leaving ? ' preloader-leaving' : ''}`} aria-hidden="true">
      <div className="preloader-top mono">
        <span>{PROFILE.name}</span>
        <span>{String(progress).padStart(2, '0')}%</span>
      </div>
      <div className="preloader-center">
        <div className="preloader-word"><Wordmark /></div>
        <div className="preloader-line"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
      </div>
      <div className="preloader-bottom mono">
        <span>Full-stack developer</span>
        <span>Loading experience</span>
      </div>
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_preloaded') === '1';
    } catch {
      return false;
    }
  });
  const [hash, setHash] = useState(() => window.location.hash);
  const nextHash = useRef(hash);
  const animation = useRef<ViewTransition | null>(null);
  const main = useRef<HTMLElement>(null);
  const page = resolvePage(hash);
  const study = page === 'case' ? PROJECTS.find(project => hash === `#case/${project.id}`) : undefined;
  const origin = study ? history.state?.portfolioOrigin as ProjectOrigin | undefined : undefined;

  useEffect(() => {
    const originalRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    function sync() {
      if (window.location.hash === nextHash.current) return;
      animation.current?.skipTransition();
      nextHash.current = window.location.hash;
      setHash(nextHash.current);
    }
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      history.scrollRestoration = originalRestoration;
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  useLayoutEffect(() => {
    const saved = getReturnPoint(hash);
    if (saved && !study) {
      window.scrollTo({ top: saved.scroll, behavior: 'instant' });
      document.getElementById(saved.linkId)?.focus({ preventScroll: true });
    } else {
      const section = document.getElementById(hash.slice(1));
      if (section) section.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (study) document.getElementById('case-study-title')?.focus({ preventScroll: true });
  }, [hash, study]);

  useLayoutEffect(() => {
    const headings = main.current?.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!headings?.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.reveal = 'visible';
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    headings.forEach(heading => {
      heading.dataset.reveal = 'pending';
      observer.observe(heading);
    });
    return () => observer.disconnect();
  }, [page]);

  useLayoutEffect(() => {
    const sections = main.current?.querySelectorAll<HTMLElement>('section:not(.home-hero):not(.gallery)');
    if (!sections?.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.sectionReveal = 'visible';
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });

    sections.forEach(section => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.94) {
        section.dataset.sectionReveal = 'visible';
      } else {
        section.dataset.sectionReveal = 'pending';
        observer.observe(section);
      }
    });
    return () => observer.disconnect();
  }, [page, study]);

  useEffect(() => {
    const label = study?.title ?? ({ code: 'Code', work: 'Work', lab: 'Lab', contact: 'Contact' } as Record<string, string>)[page];
    document.title = label ? `${label} | Darwin K` : 'Darwin K | Full-stack developer';
  }, [page, study]);

  function handleNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const to = link?.getAttribute('href');
    if (!link || !to || link.target || link.hasAttribute('download')) return;

    if (link.hasAttribute('data-project-back') && origin) {
      event.preventDefault();
      history.back();
      return;
    }

    const destination = resolvePage(to);
    if (destination === page && destination !== 'case') return;
    if (to === nextHash.current) return;
    event.preventDefault();

    const from = link.hasAttribute('data-project-link') && destination === 'case'
      ? { hash: window.location.hash, scroll: window.scrollY, linkId: link.id }
      : undefined;
    if (from) history.replaceState({ ...history.state, portfolioReturn: from }, '', window.location.href);
    history.pushState(from ? { portfolioOrigin: from } : null, '', to);
    nextHash.current = to;
    animation.current?.skipTransition();

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHash(to);
      return;
    }

    const thumbnail = from ? link.querySelector<HTMLElement>('[data-project-media]') : null;
    if (thumbnail) thumbnail.style.viewTransitionName = 'project-media';
    let cover: HTMLElement | null = null;
    const transition = document.startViewTransition(() => {
      if (nextHash.current !== to) return;
      flushSync(() => setHash(to));
      if (thumbnail) cover = main.current?.querySelector('.case-study-page [data-project-media]') ?? null;
      if (cover) cover.style.viewTransitionName = 'project-media';
    });
    animation.current = transition;
    const cleanup = () => {
      if (animation.current === transition) animation.current = null;
      thumbnail?.style.removeProperty('view-transition-name');
      cover?.style.removeProperty('view-transition-name');
    };
    void transition.finished.then(cleanup, cleanup);
  }

  useEffect(() => {
    ensureGlobalPointer();
    let frame = 0;
    const syncBg = () => {
      frame = 0;
      if (!pointerState.active || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      document.documentElement.style.setProperty('--mx', `${(pointerState.x / Math.max(1, window.innerWidth) * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty('--my', `${(pointerState.y / Math.max(1, window.innerHeight) * 100).toFixed(2)}%`);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(syncBg); };
    window.addEventListener('pointermove', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', queue);
    };
  }, []);

  return <div onClick={handleNavigation}>
    <div className="aurora-paper-bg" aria-hidden="true" />
    {!loaded && <Preloader onDone={() => {
      try { sessionStorage.setItem('portfolio_preloaded', '1'); } catch {}
      setLoaded(true);
    }} />}
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault();
      document.getElementById('main')?.focus();
    }}>Skip to content</a>
    <Header page={page} />
    <main id="main" ref={main} tabIndex={-1}>
      <div className="page-transition" key={study ? `case-${study.id}` : page}>
        {page === 'home' && <Home />}
        {page === 'code' && <CodePage />}
        {page === 'lab' && <LabPage />}
        {page === 'work' && <WorkPage />}
        {page === 'contact' && <ContactPage />}
        {study && <ProjectCaseStudy study={study} backHref={origin ? origin.hash || '#top' : undefined} />}
        {page !== 'contact' && <ContactCallout />}
      </div>
    </main>
    <Footer />
  </div>;
}
