import { describe, expect, it } from 'vitest';
import type { Project } from './project';
import { filterProjects, isProjectFilter } from './filterProjects';

const projects: readonly Project[] = [
  { id: 'one', name: 'Uno', status: 'completed', kind: 'personal', summary: '', details: [], tech: [] },
  { id: 'two', name: 'Dos', status: 'in-progress', kind: 'personal', summary: '', details: [], tech: [] },
  { id: 'three', name: 'Tres', status: 'planned', kind: 'organization', summary: '', details: [], tech: [] },
];

describe('isProjectFilter', () => {
  it('accepts the supported filters', () => {
    expect(isProjectFilter('completed')).toBe(true);
  });

  it('rejects unknown filters', () => {
    expect(isProjectFilter('unknown')).toBe(false);
  });
});

describe('filterProjects', () => {
  it('returns every project for all', () => {
    expect(filterProjects(projects, 'all')).toHaveLength(3);
  });

  it('filters completed projects', () => {
    expect(filterProjects(projects, 'completed').map((project) => project.id)).toEqual(['one']);
  });

  it('filters in-progress projects', () => {
    expect(filterProjects(projects, 'in-progress').map((project) => project.id)).toEqual(['two']);
  });

  it('filters planned projects', () => {
    expect(filterProjects(projects, 'planned').map((project) => project.id)).toEqual(['three']);
  });

  it('filters personal projects', () => {
    expect(filterProjects(projects, 'personal').map((project) => project.id)).toEqual(['one', 'two']);
  });
});
