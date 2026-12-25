import type { ReactNode } from 'react';

interface CaseStudySectionProps {
  readonly title: string;
  readonly children: ReactNode;
}

export function CaseStudySection({ title, children }: CaseStudySectionProps) {
  return (
    <section className="rounded-xl bg-card-dark border border-card-border p-card-pad">
      <h2 className="font-display text-headline-sm">{title}</h2>
      <div className="mt-3 text-foreground-muted">{children}</div>
    </section>
  );
}
