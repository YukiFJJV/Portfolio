import type { Project } from './project';

export function sortByPriority(projects: readonly Project[]): Project[] {
  return [...projects].sort(
    (first, second) => (first.priority ?? Infinity) - (second.priority ?? Infinity),
  );
}
