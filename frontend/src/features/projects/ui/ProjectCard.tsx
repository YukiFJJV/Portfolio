import { images } from '@/shared/config/images';
import type { Project } from '../model/project';

const statusLabels = {
  completed: 'Realizado',
  'in-progress': 'En progreso',
  planned: 'Planeado',
} as const;

const kindLabels = {
  academic: 'Académico',
  personal: 'Personal',
  collaborative: 'Colaborativo',
} as const;

interface ProjectCardProps {
  readonly project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const image = project.image ? images[project.image].src : undefined;

  return (
    <article className="rounded-xl bg-card-dark border border-card-border p-card-pad">
      {image && (
        <img
          className="mb-5 aspect-video w-full rounded-lg object-cover"
          src={image}
          alt={`Captura de ${project.name}`}
        />
      )}
      <div className="mb-3 flex flex-wrap gap-2 text-sm">
        <span className="rounded-full border border-card-border px-3 py-1">
          {statusLabels[project.status]}
        </span>
        <span className="rounded-full border border-card-border px-3 py-1">
          {kindLabels[project.kind]}
        </span>
      </div>
      <h2 className="font-display text-xl">{project.name}</h2>
      <p className="mt-3 text-text-secondary">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Tecnologías de ${project.name}`}>
        {project.tech.map((technology) => (
          <li key={technology} className="rounded-full bg-card-border px-3 py-1 text-sm">
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-4">
        <a
          className="text-violet-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-violet-300"
          href={`/proyectos/${project.id}`}
        >
          Ver detalle
        </a>
        {project.repoUrl && (
          <a
            className="text-violet-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-violet-300"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Repositorio
          </a>
        )}
        {project.demoUrl && (
          <a
            className="text-violet-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-violet-300"
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Demo
          </a>
        )}
      </div>
    </article>
  );
}
