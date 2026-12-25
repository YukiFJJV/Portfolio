import type { Project } from './project';

export type ProjectFilter =
  | 'all'
  | 'completed'
  | 'in-progress'
  | 'planned'
  | 'personal';

export function isProjectFilter(value: string): value is ProjectFilter {
  return (
    value === 'all' ||
    value === 'completed' ||
    value === 'in-progress' ||
    value === 'planned' ||
    value === 'personal'
  );
}

export function filterProjects(
  projects: readonly Project[],
  filter: ProjectFilter,
): readonly Project[] {
  if (filter === 'all') return projects;
  if (filter === 'personal') {
    return projects.filter((project) => project.kind === 'personal');
  }
  return projects.filter((project) => project.status === filter);
}
