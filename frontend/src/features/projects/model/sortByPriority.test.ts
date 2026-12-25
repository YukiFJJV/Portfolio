import { describe, expect, it } from 'vitest';
import { sortByPriority } from './sortByPriority';
import type { Project } from './project';

const project = (id: string, priority?: number): Project => ({
  id,
  name: id,
  status: 'completed',
  kind: 'personal',
  summary: '',
  details: [],
  tech: [],
  ...(priority === undefined ? {} : { priority }),
});

describe('sortByPriority', () => {
  it('sorts lower priorities first without mutating the input', () => {
    const projects = [project('unprioritized'), project('later', 2), project('featured', 1)];

    expect(sortByPriority(projects).map(({ id }) => id)).toEqual([
      'featured',
      'later',
      'unprioritized',
    ]);
    expect(projects.map(({ id }) => id)).toEqual(['unprioritized', 'later', 'featured']);
  });
});
