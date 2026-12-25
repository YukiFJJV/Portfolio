import type { CaseStudy } from '../model/caseStudy';

// Solo lo realmente implementado. Una sección sin datos no se muestra.
export const caseStudies: readonly CaseStudy[] = [
  { projectId: 'psylink' },
  { projectId: 'stackbooks' },
  {
    projectId: 'data-warehouse',
    architecture:
      'Oracle local, PostgreSQL con Citus y MongoDB se conectan a un DWH en Oracle sobre una máquina virtual. MongoDB pasa antes por una conversión relacional en PostgreSQL.',
    features: ['2 dashboards y 5 reportes en Power BI.'],
  },
];
