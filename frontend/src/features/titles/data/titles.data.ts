import type { TitleCategory } from '../model/title';

// EDITA: reemplaza los nombres de curso y agrega `url` con el enlace de cada certificado.
export const titleCategories: readonly TitleCategory[] = [
  {
    id: 'dotnet',
    name: '.NET',
    certificates: [
      { id: 'metalcode', provider: 'MetalCode', title: 'Nombre del curso (pendiente)' },
      { id: 'udemy', provider: 'Udemy', title: 'Nombre del curso (pendiente)' },
    ],
  },
];
