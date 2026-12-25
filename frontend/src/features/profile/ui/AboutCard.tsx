import { profile } from '../data/profile.data';

export function AboutCard() {
  return (
    <section
      id="sobre-mi"
      className="rounded-xl border border-card-border bg-card-dark p-card-pad lg:col-span-12 lg:row-start-4"
      aria-labelledby="about-title"
    >
      <h2
        id="about-title"
        className="mb-gutter-md font-display text-headline-lg text-dark-on-surface"
      >
        Sobre mí
      </h2>
      <div className="flex max-w-prose flex-col gap-gutter-sm">
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="text-body-md text-pretty text-dark-on-surface-variant">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
