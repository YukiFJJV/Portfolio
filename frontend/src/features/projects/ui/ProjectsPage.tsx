import { useSearchParams } from 'react-router-dom';
import { filterProjects, isProjectFilter } from '../model/filterProjects';
import { projects } from '../data/projects.data';
import { ProjectFilters } from './ProjectFilters';
import { ProjectList } from './ProjectList';

export function ProjectsPage() {
  const [searchParams] = useSearchParams();
  const requestedFilter = searchParams.get('filtro') ?? 'all';
  const filter = isProjectFilter(requestedFilter) ? requestedFilter : 'all';
  const orderedProjects = [...filterProjects(projects, filter)].sort(
    (first, second) =>
      (first.priority ?? Number.MAX_SAFE_INTEGER) - (second.priority ?? Number.MAX_SAFE_INTEGER),
  );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="font-display text-headline-md">Proyectos</h1>
        <p className="mt-3 max-w-2xl text-text-secondary">
          Una selección de proyectos académicos, personales y colaborativos.
        </p>
      </header>
      <ProjectFilters activeFilter={filter} />
      <ProjectList projects={orderedProjects} />
    </main>
  );
}
