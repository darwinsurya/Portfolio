import { RadialCarousel } from './components/RadialCarousel';
import { ProjectCaseStudy, readCaseStudy } from './components/ProjectCaseStudy';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { MinimalCarousel } from './components/MinimalCarousel';
import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';

const DigitalSculpture = lazy(() => import('./components/DigitalSculpture'));

export default function App() {
  const [study, setStudy] = useState(readCaseStudy);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const sync = () => setStudy(readCaseStudy());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    document.title = study ? `${study.title} | Darwin K` : 'Darwin K | Full-stack developer';
    if (study) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('case-study-title')?.focus({ preventScroll: true });
    } else if (window.location.hash === '#work') {
      document.getElementById('work')?.scrollIntoView();
    }
  }, [study]);

  if (study) return <ProjectCaseStudy study={study} />;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Suspense fallback={<div className="scene" aria-hidden="true" />}>
        {reducedMotion ? <div className="scene" aria-hidden="true" /> : <DigitalSculpture />}
      </Suspense>

      <div className="scene-vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Navigation />

      <main id="main" tabIndex={-1}>
        <Hero />
        <MinimalCarousel />
        <AboutSection />
        <RadialCarousel />
      </main>

      <FooterSection />
    </>
  );
}
