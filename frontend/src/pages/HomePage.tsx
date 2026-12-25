import { AboutCard, FocusCard, HeroCard, VisualCard } from '@/features/profile';
import { SkillsSection, StackCard } from '@/features/skills';

export function HomePage() {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
      <HeroCard />
      <VisualCard />
      <FocusCard />
      <AboutCard />
      <StackCard />
      <SkillsSection />
    </div>
  );
}
