import type { Project } from '../model/project';
import { Tag } from '@/shared/ui/Tag';

const statusLabels = {
  completed: 'Realizado',
  'in-progress': 'En progreso',
  planned: 'Planeado',
} as const satisfies Record<Project['status'], string>;

type ProjectCardProps = {
  readonly project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-xl bg-card-dark border border-card-border p-card-pad flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
        <h2 className="font-display text-headline-md text-dark-on-surface">
          {project.name}
        </h2>
        <Tag className="bg-dark-surface-container-high text-dark-on-surface">
          {statusLabels[project.status]}
        </Tag>
      </header>

      <p className="text-body-md text-dark-on-surface-variant">{project.summary}</p>

      <ul className="flex flex-col gap-gutter-xs text-body-sm text-dark-on-surface-variant">
        {project.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>

      {project.tech.length > 0 && (
        <div className="flex flex-wrap gap-gutter-sm" aria-label="Tecnologías">
          {project.tech.map((technology) => (
            <Tag key={technology} className="bg-dark-surface-container text-dark-on-surface-variant">
              {technology}
            </Tag>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-gutter-md text-label-lg">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-primary hover:text-dark-on-surface"
          >
            Ver demo
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-primary hover:text-dark-on-surface"
          >
            Ver repositorio
          </a>
        )}
        {project.caseStudy === 'soon' && (
          <span className="text-dark-on-surface-variant">
            Case study: próximamente
          </span>
        )}
      </div>
    </article>
  );
}
