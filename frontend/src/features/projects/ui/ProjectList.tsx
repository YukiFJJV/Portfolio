import type { Project } from '../model/project';
import { Link } from 'react-router';
import { ProjectCard } from './ProjectCard';

type ProjectListProps = {
  readonly projects: readonly Project[];
};

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="col-span-12 rounded-xl bg-card-dark border border-card-border p-card-pad text-center">
        <p className="text-body-md text-dark-on-surface-variant">
          No hay proyectos con este filtro.
        </p>
        <Link
          to="/proyectos"
          className="mt-gutter-sm inline-block text-label-lg text-dark-primary hover:text-dark-on-surface"
        >
          Ver todos
        </Link>
      </div>
    );
  }

  return (
    <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
