import type { Project } from '../model/project';

export const projects: readonly Project[] = [
  {
    id: 'psylink',
    name: 'PsyLink',
    status: 'completed',
    kind: 'personal',
    priority: 1,
    image: 'psylink',
    summary: 'MVP de un SaaS B2B, primera etapa de un producto completo.',
    details: ['Mi proyecto más importante hasta ahora.', 'MVP desplegado en Netlify.'],
    tech: [],
    demoUrl: 'https://psylink-app.netlify.app/login',
  },
  {
    id: 'stackbooks',
    name: 'Stackbooks',
    status: 'in-progress',
    kind: 'personal',
    caseStudy: 'soon',
    priority: 2,
    summary: 'eBooks para escritores independientes, con propinas opcionales de sus lectores.',
    details: [
      'Cobrar es posible solo con publicaciones previas, un mínimo de visitas y un promedio de "Me gusta".',
      'En desarrollo: IA de traducción que conserva el sentimiento y los modismos del autor.',
    ],
    tech: [],
  },
  {
    id: 'data-warehouse',
    name: 'Data Warehouse multimotor',
    status: 'completed',
    kind: 'academic',
    priority: 3,
    summary: 'Simulación de un DWH que integra bases de datos distintas mediante DB links.',
    details: [
      'Fuentes: Oracle local, PostgreSQL con Citus y MongoDB (ambas en Docker).',
      'MongoDB se transforma a relacional con mongo-to-postgres en otro contenedor PostgreSQL.',
      'DWH en Oracle sobre una máquina virtual, con 2 dashboards y 5 reportes en Power BI.',
    ],
    tech: ['Oracle', 'PostgreSQL', 'Citus', 'MongoDB', 'Docker', 'Power BI'],
    repoUrl: 'https://github.com/YukiFJJV/Proyecto-ABD',
  },
  {
    id: 'aefi-finanzas',
    name: 'Control financiero AEFI',
    status: 'completed',
    kind: 'collaborative',
    summary: 'Control de ventas sencillas de la Asociación de Estudiantes de Ingeniería (UNAH).',
    details: ['Registra los movimientos en Excel.', 'Proyecto sin fines de lucro.'],
    tech: ['C#', 'XAML', 'Excel'],
    repoUrl: 'https://github.com/YukiFJJV/ProyectoAEFI',
  },
  {
    id: 'aefi-web',
    name: 'Plataforma web estudiantil AEFI',
    status: 'planned',
    kind: 'collaborative',
    summary:
      'Avisos, horarios, eventos, talleres, votaciones y administración para Ingeniería de la UNAH.',
    details: [
      'Sin fines de lucro, costo mensual cero y dominio opcional de 10 a 12 USD al año.',
      'Backend de borde con caché, índices y peticiones agrupadas para no superar cuotas gratuitas.',
      'Imágenes en Cloudinary; PDF y Excel se generan en el navegador.',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Cloudflare Pages', 'Workers', 'Hono', 'Drizzle', 'D1'],
  },
];
