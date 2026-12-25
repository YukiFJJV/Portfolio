import { describe, expect, it } from 'vitest';
import { filterProjects, isProjectFilter } from './filterProjects';
import type { Project } from './project';

const projects: readonly Project[] = [
  {
    id: 'completed-personal',
    name: 'Completed personal',
    status: 'completed',
    kind: 'personal',
    summary: '',
    details: [],
    tech: [],
  },
  {
    id: 'planned-academic',
    name: 'Planned academic',
    status: 'planned',
    kind: 'academic',
    summary: '',
    details: [],
    tech: [],
  },
  {
    id: 'in-progress-personal',
    name: 'In-progress personal',
    status: 'in-progress',
    kind: 'personal',
    summary: '',
    details: [],
    tech: [],
  },
];

describe('isProjectFilter', () => {
  it('accepts each supported filter and rejects unknown values', () => {
    expect(['all', 'completed', 'in-progress', 'planned', 'personal'].every(isProjectFilter)).toBe(
      true,
    );
    expect(isProjectFilter('academic')).toBe(false);
  });
});

describe('filterProjects', () => {
  it('returns every project for all and filters by status or personal kind', () => {
    expect(filterProjects(projects, 'all')).toEqual(projects);
    expect(filterProjects(projects, 'completed').map(({ id }) => id)).toEqual([
      'completed-personal',
    ]);
    expect(filterProjects(projects, 'in-progress').map(({ id }) => id)).toEqual([
      'in-progress-personal',
    ]);
    expect(filterProjects(projects, 'planned').map(({ id }) => id)).toEqual(['planned-academic']);
    expect(filterProjects(projects, 'personal').map(({ id }) => id)).toEqual([
      'completed-personal',
      'in-progress-personal',
    ]);
    expect(projects).toHaveLength(3);
  });
});
