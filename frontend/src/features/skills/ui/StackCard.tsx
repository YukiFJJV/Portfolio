import { skillCategories } from '../data/skills.data';

const stackNames = ['C#', '.NET 10', 'React', 'TypeScript', 'PostgreSQL', 'Clean Architecture'];
const rotations = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3', '-rotate-2', 'rotate-2'];

export function StackCard() {
  const stack = skillCategories
    .flatMap((category) => category.skills)
    .filter((skill) => skill.level === 'core' && stackNames.includes(skill.name));

  return (
    <article className="lg:col-span-9 relative overflow-hidden rounded-xl bg-card-dark border border-card-border p-card-pad grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center min-h-[210px]">
      <div className="pointer-events-none absolute -bottom-16 right-10 w-64 h-64 rounded-full bg-amber-end/10 blur-3xl" />
      <div className="relative z-10 md:col-span-6 flex flex-col gap-gutter-sm">
        <span className="text-body-sm text-dark-on-surface-variant">Stack principal</span>
        <h2 className="font-display text-headline-md text-dark-on-surface text-balance">
          Tecnologías que uso
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant text-pretty">
          Backend, frontend y datos orientados a soluciones mantenibles.
        </p>
        <a
          href="#habilidades"
          className="text-label-sm text-dark-primary w-fit underline underline-offset-4 hover:text-dark-on-surface"
        >
          Ver todas las habilidades
        </a>
      </div>
      <ul className="relative z-10 md:col-span-6 flex flex-wrap items-center justify-start md:justify-end gap-gutter-md">
        {stack.map((skill, index) => (
          <li
            key={skill.name}
            className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-dark-primary-container/25 border border-dark-primary/40 text-dark-primary ${rotations[index]}`}
          >
            <span className="text-label-sm">{skill.name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
