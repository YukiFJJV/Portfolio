import { cv, profile } from '../data/profile.data';
import { images } from '@/shared/config/images';
import { Icon } from '@/shared/ui/Icon';

export function HeroCard() {
  return (
    <article className="relative flex min-h-[300px] flex-col justify-between gap-gutter-xl overflow-hidden rounded-xl border border-card-border bg-card-dark p-card-pad lg:col-span-8">
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-amber-end/15 blur-3xl" />
      <div className="relative z-10 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <img
            className="h-11 w-11 shrink-0 rounded-full border border-card-border object-cover"
            src={images.avatar.src}
            alt={images.avatar.alt}
          />
          <div className="flex flex-col">
            <span className="text-label-lg text-dark-on-surface">{profile.greeting}</span>
            <span className="text-body-sm text-dark-on-surface-variant">{profile.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <a
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border bg-dark-surface-container-high text-dark-on-surface transition-colors hover:bg-dark-surface-bright"
            href={profile.links.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" />
          </a>
          <a
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-card-border bg-dark-surface-container-high text-dark-on-surface transition-colors hover:bg-dark-surface-bright"
            href={profile.links.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="linkedin" />
          </a>
        </div>
      </div>
      <div className="relative z-10 flex max-w-prose flex-col gap-gutter-md">
        <h1 className="font-display text-display-lg-mobile text-balance text-dark-on-surface md:text-display-lg">
          {profile.headline}
        </h1>
        <p className="text-body-md text-pretty text-dark-on-surface-variant">{profile.pitch}</p>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <a
            className="inline-flex items-center gap-gutter-xs rounded-full bg-amber-end px-gutter-md py-gutter-sm text-label-sm text-dark-on-surface"
            href={profile.links.mail}
          >
            <Icon name="mail" />
            Contáctame
          </a>
          {cv.url !== null && (
            <a
              className="inline-flex items-center gap-gutter-xs rounded-full border border-card-border px-gutter-md py-gutter-sm text-label-sm text-dark-on-surface"
              href={cv.url}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="arrowOut" />
              Ver CV
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
