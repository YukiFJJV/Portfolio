import type { Project, ProjectKind, ProjectStatus } from '../model/project';

interface ProjectDetailPageProps {
  readonly project: Project;
}

const statusLabels = {
  completed: 'Completado',
  'in-progress': 'En desarrollo',
  planned: 'Planeado',
} satisfies Record<ProjectStatus, string>;

const kindLabels = {
  personal: 'Personal',
  academic: 'Académico',
  collaborative: 'Colaborativo',
} satisfies Record<ProjectKind, string>;

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  return (
    <article className="space-y-6">
      <header className="rounded-xl bg-card-dark border border-card-border p-card-pad">
        <p className="text-sm text-foreground-muted">
          {kindLabels[project.kind]} · {statusLabels[project.status]}
        </p>
        <h1 className="mt-2 font-display text-headline-md">{project.name}</h1>
        <p className="mt-3 text-foreground-muted">{project.summary}</p>
        {project.details.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
        {project.tech.length > 0 && (
          <section className="mt-5" aria-label="Tecnologías">
            <h2 className="font-display text-headline-sm">Stack</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <li
                  className="rounded-full border border-card-border px-3 py-1 text-sm"
                  key={technology}
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        )}
        {(project.demoUrl || project.repoUrl) && (
          <nav className="mt-5 flex flex-wrap gap-4" aria-label="Enlaces del proyecto">
            {project.demoUrl && (
              <a
                className="underline underline-offset-4"
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver demo
              </a>
            )}
            {project.repoUrl && (
              <a
                className="underline underline-offset-4"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver repositorio
              </a>
            )}
          </nav>
        )}
      </header>
    </article>
  );
}
