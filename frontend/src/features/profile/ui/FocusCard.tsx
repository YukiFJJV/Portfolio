import { profile } from '../data/profile.data';
import { BentoCard } from '@/shared/ui/BentoCard';
import { Tag } from '@/shared/ui/Tag';

export function FocusCard() {
  return (
    <BentoCard
      variant="violet"
      className="lg:col-span-5 relative overflow-hidden flex flex-col justify-between gap-gutter-lg min-h-[290px]"
    >
      <div className="pointer-events-none absolute -bottom-10 -right-10 w-44 h-44 rounded-xl rotate-45 bg-white/15" />
      <div className="pointer-events-none absolute -bottom-4 right-12 w-28 h-28 rounded-lg rotate-45 bg-white/20" />

      <div className="relative z-10 flex flex-col gap-gutter-md">
        <h2 className="font-display text-headline-lg text-white text-balance">
          {profile.focusTitle}
        </h2>
        <p className="text-body-md text-white text-pretty max-w-prose">
          {profile.focusText}
        </p>
      </div>

      <div className="relative z-10 flex items-center gap-gutter-sm">
        <Tag className="bg-white/15 text-white">
          {profile.focusBadge}
        </Tag>
      </div>
    </BentoCard>
  );
}
