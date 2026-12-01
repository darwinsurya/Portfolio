import { asset } from '../data/asset';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectCover } from './ProjectCover';

const stories: Record<string, { problem: string; decision: string; result: string; demo: string }> = {
  campus: {
    problem: 'Labs, classrooms, and halls are shared. Two people can request the same room for overlapping times, and staff need a clear way to review those requests.',
    decision: 'The Spring Boot service checks the booking window for overlaps and applies role-based permissions before a request moves through the approval flow.',
    result: 'The service reports how rooms are used. Thirty unit tests cover scheduling rules, including overlaps and approval limits.',
    demo: 'Explore the resource catalogue and the booking interface.',
  },
  resume: {
    problem: 'Reformatting a résumé often means moving the same experience, education, and skills into a new layout by hand.',
    decision: 'The editor keeps the résumé data separate from the template. Its live preview renders the same information in each layout.',
    result: 'Users can edit offline, switch A4 templates, export a JSON backup, and print or save a PDF from the browser.',
    demo: 'Preview a résumé and switch its layout while keeping the content.',
  },
  alice: {
    problem: 'An illustrated Victorian text needs a reading layout that works on small screens and helps readers pick up where they left off.',
    decision: 'I paired the public-domain text with John Tenniel’s engravings and added adjustable type, chapter navigation, and reading bookmarks.',
    result: 'Readers can move through the story at their own pace and explore the characters and riddles alongside the text.',
    demo: 'Open the reading room and explore its chapter navigation.',
  },
  rick: {
    problem: 'A dashboard with characters, a map, and real-time visual effects can make it difficult to tell which view to explore next.',
    decision: 'I gave the portal controls and character dossiers separate views and cached data from the public Rick and Morty API between them.',
    result: 'The dashboard lets visitors explore characters, the multiverse map, and portal telemetry through distinct controls.',
    demo: 'Navigate the portal dashboard and explore one of its views.',
  },
  password: {
    problem: 'Generating a password should take a few choices and give the user a result they can copy immediately.',
    decision: 'I kept generation in the browser and exposed controls for password length and character sets.',
    result: 'Users can generate another password or copy the current result without creating an account.',
    demo: 'Change the generator settings and create a password.',
  },
};

export function ProjectCaseStudy({ study, backHref }: { study: ProjectItem; backHref?: string }) {
  const index = PROJECTS.indexOf(study);
  const previous = PROJECTS[(index + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const story = stories[study.id];

  return (
    <div className="page-gutter case-study-page">
      <article>
        <div className="case-intro">
          <a className="case-back mono" href={backHref ?? '#work/all'} data-project-back={backHref !== undefined ? '' : undefined}><span aria-hidden="true">←</span> Back to projects</a>
          <h1 id="case-study-title" tabIndex={-1}>{study.title}</h1>
          <p className="case-summary">{study.summary}</p>
        </div>
        <ProjectCover project={study} eager />
        <dl className="case-meta">
          <div><dt className="mono">Category</dt><dd>{study.category}</dd></div>
          <div><dt className="mono">Technology</dt><dd>{study.stack.join(' · ')}</dd></div>
          <div><dt className="mono">Year</dt><dd>{study.year}</dd></div>
          <div><dt className="mono">Links</dt><dd>
            <a href={study.repoUrl} target="_blank" rel="noreferrer">Source <span className="project-arrow" aria-hidden="true">↗</span></a>
            {study.liveUrl && <a href={study.liveUrl} target="_blank" rel="noreferrer">Live demo <span className="project-arrow" aria-hidden="true">↗</span></a>}
          </dd></div>
        </dl>
        <div className="case-body">
          {story ? [['Problem', story.problem], ['Decision', story.decision], ['Result', story.result]].map(([title, text]) => (
            <section key={title}><h2>{title}</h2><p>{text}</p></section>
          )) : <p>{study.description}</p>}
        </div>
        {story && study.image && <figure className="case-demo">
          <figcaption><div><h2>Workflow preview</h2><p>{story.demo}</p></div><a href={study.image} target="_blank" rel="noreferrer">Full screenshot <span className="project-arrow" aria-hidden="true">↗</span></a></figcaption>
          <video controls playsInline preload="none" poster={study.image} aria-label={`${study.title} workflow preview`}>
            <source src={asset(`portfolio/demos/${study.id}.mp4`)} type="video/mp4" />
          </video>
        </figure>}
      </article>
      <nav className="case-navigation" aria-label="More projects">
        <a href={`#case/${previous.id}`}><span className="mono">← Previous</span>{previous.title}</a>
        <a href="#work/all"><span className="mono">Selected Work</span>Explore All Work <span className="project-arrow" aria-hidden="true">↗</span></a>
        <a href={`#case/${next.id}`}><span className="mono">Next →</span>{next.title}</a>
      </nav>
    </div>
  );
}
