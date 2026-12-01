import { useState } from 'react';
import { BACKGROUND, CERTIFICATES, PROFILE, PROJECTS } from '../data/portfolioData';
import { CodeArt, Star, Underline, WireStudy } from './Home';
import { ProjectCover } from './ProjectCover';

function PageIntro({ id, label, title, description }: { id: string; label: string; title: string; description: string }) {
  return <div className="page-intro" id={id}>
    <p>{label}</p>
    <div><h1>{title}</h1><Star /><Underline /></div>
    <p>{description}</p>
  </div>;
}

function ProjectGrid() {
  return <div className="project-grid page-gutter">
    {PROJECTS.map(project => <a className="archive-card" key={project.id} href={`#case/${project.id}`} id={`archive-${project.id}`} data-project-link>
      <ProjectCover project={project} />
      <div className="archive-caption">
        <div><span className="archive-category">{project.category}</span><h2>{project.title}</h2></div>
        <span className="project-arrow" aria-hidden="true">↗</span>
      </div>
    </a>)}
  </div>;
}

export function WorkPage() {
  return <><PageIntro id="work/all" label="All case studies" title="My work." description="Explore my web applications, interactive sites, dashboard experiments, and backend projects." /><ProjectGrid /></>;
}

const labItems = [
  { project: PROJECTS[3], title: 'Public API dashboard' },
  { project: PROJECTS[2], title: 'Interactive reading room' },
  { project: PROJECTS[4], title: 'Local password utility' },
  { project: PROJECTS[1], title: 'Offline browser editing' },
];

export function LabPage() {
  const [activeCert, setActiveCert] = useState(0);
  const total = CERTIFICATES.length;
  const currentCert = CERTIFICATES[activeCert];

  const stepCert = (delta: number) => setActiveCert(prev => (prev + delta + total) % total);

  return <>
    <PageIntro id="lab" label="Experiments / R&D" title="Lab." description="Explore my browser experiments and coursework in AI, cloud fundamentals, cybersecurity, and web development." />
    <section className="lab-section page-gutter" aria-labelledby="lab-experiments-title">
      <div className="mono section-tag"><span id="lab-experiments-title">01 / Experiments</span><span>Interactive projects</span></div>
      <div className="lab-experiments">
        {labItems.map(({ project, title }) => <a className="lab-card lab-project" key={project.id} href={`#case/${project.id}`} id={`lab-${project.id}`} data-project-link>
          <ProjectCover project={project} /><span>{project.year}</span><div className="lab-caption"><h2>{title}</h2><p>{project.summary}</p></div>
        </a>)}
      </div>
    </section>
    <section className="lab-section page-gutter" id="credentials" aria-labelledby="lab-credentials-title">
      <div className="mono section-tag"><span id="lab-credentials-title">02 / Credentials</span><span>{String(activeCert + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
      <div className="cert-stack-layout" onKeyDown={event => {
        if (event.key === 'ArrowRight') stepCert(1);
        else if (event.key === 'ArrowLeft') stepCert(-1);
      }}>
        <div className="cert-meta">
          <span className="mono cert-issuer">{currentCert.issuer} · {currentCert.date}</span>
          <h2>{currentCert.title}</h2>
          <div className="cert-actions">
            <a className="pill" href={currentCert.image} target="_blank" rel="noreferrer">View certificate <span aria-hidden="true">↗</span></a>
            <div className="cert-arrows">
              <button type="button" aria-label="Previous certificate" onClick={() => stepCert(-1)}>←</button>
              <button type="button" aria-label="Next certificate" onClick={() => stepCert(1)}>→</button>
            </div>
          </div>
          <div className="cert-dots" role="tablist" aria-label="Select certificate">
            {CERTIFICATES.map((cert, i) => (
              <button key={cert.id} type="button" role="tab" aria-selected={i === activeCert} aria-label={cert.title} className={i === activeCert ? 'is-active' : undefined} onClick={() => setActiveCert(i)} />
            ))}
          </div>
        </div>
        <div className="cert-deck">
          {CERTIFICATES.map((cert, i) => {
            const depth = (i - activeCert + total) % total;
            const visible = depth < 5;
            return (
              <button
                key={cert.id}
                type="button"
                className="cert-deck-card"
                data-depth={depth}
                aria-hidden={!visible || depth !== 0}
                tabIndex={depth === 0 ? 0 : -1}
                style={{
                  '--depth': depth,
                  zIndex: total - depth,
                  opacity: visible ? 1 - depth * 0.14 : 0,
                  pointerEvents: depth === 0 ? 'auto' : 'none',
                } as React.CSSProperties}
                onClick={() => stepCert(1)}
              >
                <img src={cert.image} alt={cert.title} loading="lazy" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  </>;
}

const capabilities = [
  ['Web interfaces', 'Responsive interfaces with semantic HTML, CSS, React, and TypeScript.'],
  ['Interactive sites', 'Motion and browser interactions for interactive reading rooms and dashboards.'],
  ['Browser tools', 'Local editing, offline use, JSON backups, and exports.'],
  ['Java services', 'Spring Boot APIs, scheduling logic, role-based access, and approvals.'],
  ['Data and reporting', 'SQL, public APIs, and views that make application data easier to read.'],
  ['Testing', 'Unit tests for business logic, including booking conflicts and approval limits.'],
];

export function CodePage() {
  return <div className="code-page" id="code">
    <section className="code-hero page-gutter dark">
      <div className="mono code-hero-label">[ C / 01 ] <span>Digital experiences / Engineering</span></div>
      <div className="code-frame">
        <h1 className="sr-only">Full-stack development and software engineering</h1>
        <span className="mono code-frame-label">Form / 01</span><CodeArt />
      </div>
      <div className="code-hero-bottom">
        <div><p>Responsive websites, interactive browser tools, and Java services.</p><small className="mono">Interfaces / Web apps / Backend services</small></div>
        <a className="mono" href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <section className="code-section page-gutter" id="about">
      <div className="mono section-tag"><span>01 / Code</span><span>Design × Engineering</span></div>
      <div className="code-about">
        <h2 data-reveal>Design and<br />build,<br /> together.</h2>
        <figure><div><span aria-hidden="true">{'{'}</span><WireStudy /><span aria-hidden="true">{'}'}</span></div><figcaption className="mono"><span>Fig. 01</span><span>Form ↔ Function</span><span>∞</span></figcaption></figure>
        <p>I build accessible web interfaces and Java services with clear business rules. I studied Information Technology at Panimalar Engineering College in Chennai.</p>
        <div><p>On a team ERP project, I built features for tracking assignments and parent-teacher communication. I also placed second in the IEEE Error Detection contest.</p><a className="under-link" href={PROFILE.resume} download>Download résumé <span aria-hidden="true">↓</span></a></div>
      </div>
    </section>
    <section className="code-section page-gutter">
      <span className="mono section-tag">02 / Capabilities</span>
      <p className="mono">[ Full stack ]</p>
      <h2 data-reveal>Sites. Services. Tools.</h2>
      <div className="capability-grid">
        {capabilities.map(([title, copy], i) => <article key={title}><span className="mono">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </section>
    <section className="code-section page-gutter">
      <span className="mono section-tag">03 / Selected work</span><h2 data-reveal>Selected Work</h2>
      <a href="#case/campus" className="code-featured" id="code-campus" data-project-link><ProjectCover project={PROJECTS[0]} /><span>{PROJECTS[0].title} <span className="project-arrow" aria-hidden="true">↗</span></span></a>
    </section>
    <section className="code-section page-gutter">
      <span className="mono section-tag">04 / Background</span><h2 data-reveal>Education and experience.</h2>
      <div className="background-list">{BACKGROUND.map(entry => <article key={entry.title}><p className="mono">{entry.period}</p><h3>{entry.title}</h3><p>{entry.place}. {entry.note}</p></article>)}</div>
    </section>
  </div>;
}

const contactTopics = [
  ['Full-stack project', 'Discuss a web app, frontend interface, or backend service.', 'Project%20Inquiry'],
  ['Role or internship', 'Software engineering roles, internships, or team collaborations.', 'Opportunity%20%2F%20Role'],
  ['General question', 'Anything about my work, lab experiments, or technical stack.', 'Hello%20Darwin'],
];

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return <section className="contact-page page-gutter" id="contact">
    <div className="contact-intro">
      <div><svg className="contact-loop" viewBox="0 0 65 150" aria-hidden="true"><path d="M57 52C83-21 23-2 10 70-9 168 35 149 54 121" /></svg><h1>Got an idea?<br />Let’s talk.</h1><Star /><Underline /></div>
      <p>Have a project, a role, or a question? Reach out directly via email.</p>
      <p className="contact-actions">
        <a className="pill" href={`mailto:${PROFILE.email}?subject=Hello%20Darwin`}>{PROFILE.email} <span aria-hidden="true">↗</span></a>
        <button type="button" className="copy-email" onClick={copyEmail}>{copied ? 'Copied ✓' : 'Copy email'}</button>
      </p>
    </div>
    <div className="contact-direct">
      {contactTopics.map(([title, description, subject], i) => (
        <a key={title} className="contact-topic" href={`mailto:${PROFILE.email}?subject=${subject}`}>
          <span className="mono">0{i + 1}</span>
          <h2>{title}</h2>
          <p>{description}</p>
          <span className="under-link">Send email <span aria-hidden="true">↗</span></span>
        </a>
      ))}
    </div>
  </section>;
}

