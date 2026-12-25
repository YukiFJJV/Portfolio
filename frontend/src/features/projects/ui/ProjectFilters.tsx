import type { ProjectFilter } from '../model/filterProjects';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'completed', label: 'Realizados' },
  { value: 'in-progress', label: 'En progreso' },
  { value: 'planned', label: 'Planeados' },
  { value: 'personal', label: 'Personales' },
] as const satisfies readonly { readonly value: ProjectFilter; readonly label: string }[];

interface ProjectFiltersProps {
  readonly activeFilter: ProjectFilter;
}

export function ProjectFilters({ activeFilter }: ProjectFiltersProps) {
  return (
    <nav className="mb-8" aria-label="Filtrar proyectos">
      <ul className="flex flex-wrap gap-3">
        {filters.map(({ value, label }) => (
          <li key={value}>
            <a
              className="rounded-full border border-card-border px-4 py-2 text-sm transition-colors hover:border-violet-300 focus-visible:outline-2 focus-visible:outline-violet-300"
              href={`?filtro=${value}`}
              aria-current={activeFilter === value ? 'page' : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
