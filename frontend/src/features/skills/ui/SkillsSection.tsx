import { skillCategories } from '../data/skills.data';
import { SkillGroup } from './SkillGroup';

export function SkillsSection() {
  return (
    <section
      id="habilidades"
      className="lg:col-span-12 rounded-xl border border-card-border bg-card-dark p-card-pad"
    >
      <header className="mb-gutter-lg">
        <p className="text-body-sm text-dark-on-surface-variant">Competencias</p>
        <h2 className="font-display text-headline-md text-dark-on-surface">Habilidades</h2>
        <p className="mt-gutter-xs text-body-sm text-dark-on-surface-variant">
          Principales en violeta y complementarias en superficie neutra.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => (
          <SkillGroup key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
