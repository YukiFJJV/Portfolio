import type { TitleCategory } from './title';

export type CategoryTarget =
  | { readonly kind: 'external'; readonly href: string }
  | { readonly kind: 'internal'; readonly href: string };

export function categoryTarget(category: TitleCategory): CategoryTarget {
  if (category.certificates.length === 1) {
    const certificate = category.certificates[0];
    if (certificate?.url) {
      return { kind: 'external', href: certificate.url };
    }
  }

  return { kind: 'internal', href: `/titulos/${category.id}` };
}
