import { FocusCard, HeroCard, profile, VisualCard } from '@/features/profile';
import { FeaturedProjectCard } from '@/features/projects';
import { StackCard } from '@/features/stack';
import { ContactCard } from '@/features/contact';
import { TitlesEntryCard } from '@/features/titles';

export function HomePage() {
  return (
    <>
      <title>Jafet Jimenez · YukiDev</title>
      <div className="col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <HeroCard />
        <VisualCard />
        <FocusCard />
        <FeaturedProjectCard />
        <StackCard />
        <ContactCard links={profile.links} />
        <TitlesEntryCard />
      </div>
    </>
  );
}
