import { describe, expect, it } from 'vitest';
import { categoryTarget } from './categoryTarget';

describe('categoryTarget', () => {
  it('uses an external target for a category with one linked certificate', () => {
    const category = {
      id: 'dotnet',
      name: '.NET',
      certificates: [
        { id: 'course', provider: 'MetalCode', title: 'Curso', url: 'https://example.com/course' },
      ],
    };

    expect(categoryTarget(category)).toEqual({
      kind: 'external',
      href: 'https://example.com/course',
    });
  });

  it('uses the category route for a category with multiple certificates', () => {
    const category = {
      id: 'dotnet',
      name: '.NET',
      certificates: [
        { id: 'one', provider: 'Uno', title: 'Curso uno' },
        { id: 'two', provider: 'Dos', title: 'Curso dos' },
      ],
    };

    expect(categoryTarget(category)).toEqual({
      kind: 'internal',
      href: '/titulos/dotnet',
    });
  });

  it('uses the category route for one certificate without a url', () => {
    const category = {
      id: 'dotnet',
      name: '.NET',
      certificates: [{ id: 'one', provider: 'Uno', title: 'Curso uno' }],
    };

    expect(categoryTarget(category)).toEqual({
      kind: 'internal',
      href: '/titulos/dotnet',
    });
  });
});
