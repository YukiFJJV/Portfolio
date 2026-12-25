import type { TitleCategory } from '../model/title';

// Completa título exacto, fecha (AAAA-MM) y url de verificación.
// Para otro emisor (p. ej. Udemy) agrega un objeto al arreglo.
export const titleCategories: readonly TitleCategory[] = [
  {
    id: 'dotnet',
    name: '.NET',
    certificates: [
      {
        id: 'metalcode',
        provider: 'MetalCode',
        title: 'PENDIENTE: título exacto',
        completedOn: 'PENDIENTE',
      },
    ],
  },
];
