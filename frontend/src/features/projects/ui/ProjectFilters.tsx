import { Link } from 'react-router';
import type { ProjectFilter } from '../model/filterProjects';

const filters = [
  { value: 'all', label: 'Todos' },
  { value: 'completed', label: 'Realizados' },
  { value: 'in-progress', label: 'En progreso' },
  { value: 'planned', label: 'Planeados' },
  { value: 'personal', label: 'Personales' },
] as const satisfies readonly {
  readonly value: ProjectFilter;
  readonly label: string;
}[];

type ProjectFiltersProps = {
  readonly currentFilter: ProjectFilter;
};

export function ProjectFilters({ currentFilter }: ProjectFiltersProps) {
  return (
    <nav aria-label="Filtros de proyectos" className="flex flex-wrap items-center gap-gutter-sm">
      {filters.map((filter) => {
        const isCurrent = filter.value === currentFilter;
        const to = filter.value === 'all'
          ? '/proyectos'
          : `/proyectos?filtro=${filter.value}`;

        return (
          <Link
            key={filter.value}
            to={to}
            aria-current={isCurrent ? 'page' : undefined}
            className={[
              'rounded-full border px-gutter-md py-gutter-sm text-label-lg transition-colors',
              isCurrent
                ? 'border-dark-primary bg-dark-primary-container text-dark-on-primary-container'
                : 'border-card-border bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface',
            ].join(' ')}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}
