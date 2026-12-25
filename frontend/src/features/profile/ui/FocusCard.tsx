import { profile } from '../data/profile.data';

export function FocusCard() {
  return (
    <article className="relative flex min-h-[290px] flex-col justify-between gap-gutter-lg overflow-hidden rounded-xl bg-gradient-to-br from-violet-start to-violet-end p-card-pad lg:col-span-5">
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rotate-45 rounded-xl bg-white/15" />
      <div className="pointer-events-none absolute -bottom-4 right-12 h-28 w-28 rotate-45 rounded-lg bg-white/20" />
      <div className="relative z-10 flex flex-col gap-gutter-md">
        <h2 className="font-display text-headline-lg text-balance text-white">
          {profile.focusTitle}
        </h2>
        <p className="max-w-prose text-body-md text-pretty text-white">{profile.focusText}</p>
      </div>
      <div className="relative z-10 flex items-center gap-gutter-sm">
        <span className="rounded-full bg-white/15 px-gutter-sm py-gutter-xs text-label-sm text-white">
          {profile.focusBadge}
        </span>
      </div>
    </article>
  );
}
