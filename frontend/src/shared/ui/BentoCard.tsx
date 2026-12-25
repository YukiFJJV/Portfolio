import type { ReactNode } from 'react';

export type BentoCardVariant = 'dark' | 'violet' | 'amber' | 'gold';

const variantClasses = {
  dark: 'bg-card-dark',
  violet: 'bg-gradient-to-br from-violet-start to-violet-end',
  amber: 'bg-gradient-to-br from-amber-start to-amber-end',
  gold: 'bg-gold-backdrop',
} as const satisfies Record<BentoCardVariant, string>;

type BentoCardProps = {
  readonly variant?: BentoCardVariant;
  readonly className?: string;
  readonly id?: string;
  readonly children: ReactNode;
};

export function BentoCard({
  variant = 'dark',
  className,
  id,
  children,
}: BentoCardProps) {
  return (
    <article
      id={id}
      className={[
        'rounded-xl border border-card-border p-card-pad',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </article>
  );
}
