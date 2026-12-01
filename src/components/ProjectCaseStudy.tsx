import { PROJECTS } from '../data/portfolioData';

export const CASE_STUDIES: Record<string, { title: string; text: string }[]> = {
  campus: [
    { title: 'The problem', text: 'Labs, classrooms, and halls are shared resources. A booking service needs to keep schedules consistent while giving authorised staff control over approvals.' },
    { title: 'How a booking works', text: 'Consider two requests for the same room from 10:00–11:00 and 10:30–11:30. The overlap is a scheduling conflict. The service checks those conflicts and applies role-based access and approval rules to booking requests.' },
    { title: 'How I checked the rules', text: 'I wrote 30 unit tests, including cases for overlapping requests and approval limits. The service also produces utilisation reports so staff can see how rooms are used.' },
  ],
  resume: [
    { title: 'The problem', text: 'Changing a résumé layout should take seconds, even after you have entered all your experience, education, and skills.' },
    { title: 'How template switching works', text: 'The editor keeps your content as you switch between 18 A4 templates. The live preview lets you compare layouts using the same content before choosing one.' },
    { title: 'Saving and exporting', text: 'The app saves résumés locally for offline editing. Export a JSON backup to carry the editable data elsewhere, or export a PDF from the browser when you are ready to share the document.' },
  ],
};

export function readCaseStudy() {
  const id = window.location.hash.split('#case/')[1];
  return PROJECTS.find((project) => project.id === id && CASE_STUDIES[project.id]);
}

export function ProjectCaseStudy({ study }: { study: NonNullable<ReturnType<typeof readCaseStudy>> }) {
  return (
    <main className="shell case-study-page">
      <a className="text-link" href="#work">← Selected work</a>
      <article>
        <p className="mono-label">{study.category} · {study.year}</p>
        <h1 id="case-study-title" tabIndex={-1}>{study.title}</h1>
        <p>{study.summary}</p>
        <div className="case-links">
          <a className="text-link" href={study.repoUrl} target="_blank" rel="noreferrer">View source</a>
          {study.liveUrl && <a className="text-link" href={study.liveUrl} target="_blank" rel="noreferrer">Live demo</a>}
        </div>
        {study.image && <img src={study.image} alt={`Screenshot of ${study.title}`} />}
        {CASE_STUDIES[study.id].map(({ title, text }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p className="mono-label">{study.stack.join(' / ')}</p>
      </article>
    </main>
  );
}
