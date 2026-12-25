import type { SkillCategory } from '../model/skill';

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend',
    skills: [
      { name: 'C#', level: 'core' },
      { name: '.NET 10', level: 'core' },
      { name: 'REST APIs', level: 'core' },
      { name: 'Clean Architecture', level: 'core' },
      { name: 'Vertical Slicing', level: 'core' },
      { name: 'CQRS', level: 'core' },
      { name: 'SOLID', level: 'core' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      { name: 'React', level: 'core' },
      { name: 'TypeScript', level: 'core' },
      { name: 'HTML', level: 'core' },
      { name: 'CSS', level: 'core' },
    ],
  },
  {
    id: 'databases',
    name: 'Bases de datos',
    skills: [
      { name: 'PostgreSQL', level: 'core' },
      { name: 'Oracle y PL/SQL', level: 'core' },
      { name: 'Modelado relacional', level: 'core' },
      { name: 'Diseño de bases de datos', level: 'core' },
    ],
  },
  {
    id: 'data',
    name: 'Ingeniería de datos',
    skills: [
      { name: 'Data Warehousing', level: 'core' },
      { name: 'Modelado de datos', level: 'core' },
      { name: 'ETL/ELT', level: 'core' },
    ],
  },
  {
    id: 'infra',
    name: 'Infraestructura y despliegue',
    skills: [
      { name: 'Docker', level: 'complementary' },
      { name: 'Netlify', level: 'complementary' },
      { name: 'Render', level: 'complementary' },
      { name: 'Neon DB', level: 'complementary' },
    ],
  },
  {
    id: 'other',
    name: 'Programación adicional',
    skills: [{ name: 'Java', level: 'complementary' }],
  },
  {
    id: 'tools',
    name: 'Herramientas',
    skills: [
      { name: 'Git', level: 'complementary' },
      { name: 'GitHub', level: 'complementary' },
    ],
  },
];
