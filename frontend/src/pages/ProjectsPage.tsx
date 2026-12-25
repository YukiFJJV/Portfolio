import { useSearchParams } from 'react-router';
import {
  filterProjects,
  isProjectFilter,
  ProjectFilters,
  ProjectList,
  projects,
  type ProjectFilter,
} from '@/features/projects';

export function ProjectsPage() {
  const [searchParams] = useSearchParams();
  const requestedFilter = searchParams.get('filtro');
  const currentFilter: ProjectFilter =
    requestedFilter && isProjectFilter(requestedFilter)
      ? requestedFilter
      : 'all';
  const visibleProjects = filterProjects(projects, currentFilter);

  return (
    <section className="col-span-12">
      <title>Proyectos · YukiDev</title>
      <div className="flex flex-col gap-gutter-xl">
        <h1 className="font-display text-headline-lg text-dark-on-surface">
          Proyectos
        </h1>
        <ProjectFilters currentFilter={currentFilter} />
        <ProjectList projects={visibleProjects} />
      </div>
    </section>
  );
}
