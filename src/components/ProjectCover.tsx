import type { ProjectItem } from '../data/portfolioData';

export function ProjectCover({ project, eager = false }: { project: ProjectItem; eager?: boolean }) {
  return (
    <div className={`project-cover project-cover--${project.id}`} data-project-media aria-hidden="true">
      {project.image && <img src={project.image} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />}
    </div>
  );
}
