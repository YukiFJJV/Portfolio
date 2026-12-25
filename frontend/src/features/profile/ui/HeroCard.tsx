import { profile } from '../data/profile.data';
import { images } from '@/shared/config/images';
import { BentoCard } from '@/shared/ui/BentoCard';
import { IconLink } from '@/shared/ui/IconLink';

export function HeroCard() {
  return (
    <BentoCard
      variant="dark"
      id="sobre-mi"
      className="lg:col-span-8 relative overflow-hidden flex flex-col justify-between gap-gutter-xl min-h-[300px]"
    >
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-amber-end/15 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <img
            src={images.avatar.src}
            alt={images.avatar.alt}
            className="w-11 h-11 rounded-full object-cover border border-card-border shrink-0"
          />
          <div className="flex flex-col">
            <span className="text-label-lg text-dark-on-surface">
              {profile.greeting}
            </span>
            <span className="text-body-sm text-dark-on-surface-variant">
              {profile.role}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <IconLink href={profile.links.github} label="GitHub" icon="github" />
          <IconLink href={profile.links.linkedin} label="LinkedIn" icon="linkedin" />
          <IconLink href={profile.links.mail} label="Correo" icon="mail" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-gutter-md max-w-prose">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
          {profile.headline}
        </h1>
        <p className="text-body-md text-dark-on-surface-variant text-pretty">
          {profile.pitch}
        </p>
      </div>
    </BentoCard>
  );
}
