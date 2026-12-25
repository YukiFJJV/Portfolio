import type { Project } from '../model/project';
import { ProjectCard } from './ProjectCard';

interface ProjectListProps {
  readonly projects: readonly Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl bg-card-dark border border-card-border p-card-pad">
        <p className="text-text-secondary">No hay proyectos que coincidan con este filtro.</p>
        <a
          className="mt-4 inline-block text-violet-300 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-violet-300"
          href="?filtro=all"
        >
          Ver todos los proyectos
        </a>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {projects.map((project) => (
        <li className="lg:col-span-6" key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
