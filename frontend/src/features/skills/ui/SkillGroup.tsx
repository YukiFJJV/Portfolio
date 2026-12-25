import type { SkillCategory } from '../model/skill';

interface SkillGroupProps {
  readonly category: SkillCategory;
}

export function SkillGroup({ category }: SkillGroupProps) {
  return (
    <section className="rounded-lg border border-card-border bg-dark-surface-container-high p-gutter-md">
      <h3 className="font-display text-title-md text-dark-on-surface mb-gutter-md">
        {category.name}
      </h3>
      <ul className="flex flex-wrap gap-gutter-sm">
        {category.skills.map((skill) => (
          <li
            key={skill.name}
            className={
              skill.level === 'core'
                ? 'rounded-md border border-dark-primary/40 bg-dark-primary-container/25 px-gutter-md py-gutter-sm text-label-sm text-dark-primary'
                : 'rounded-md border border-card-border bg-card-dark px-gutter-md py-gutter-sm text-label-sm text-dark-on-surface-variant'
            }
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
