// Cambia tus imágenes aquí: copia el archivo a public/images/ y actualiza `src`.
export const images = {
  avatar: { src: '/images/avatar.jpeg', alt: 'Retrato de Jafet Jimenez' },
  brand: { src: '/images/marca.svg', alt: 'Ilustración de la marca YukiDev' },
  psylink: { src: '/images/psylink.svg', alt: 'Captura de la aplicación PsyLink' },
} as const;

export type ImageKey = keyof typeof images;
