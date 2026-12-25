import type { ReactNode } from 'react';

export type BentoVariant = 'dark' | 'violet' | 'amber' | 'gold';

const variantClasses = {
  dark: 'bg-card-dark',
  violet: 'bg-gradient-to-br from-violet-start to-violet-end',
  amber: 'bg-amber-end',
  gold: 'bg-gold-backdrop',
} as const satisfies Record<BentoVariant, string>;

type BentoCardProps = {
  readonly variant?: BentoVariant;
  readonly className?: string;
  readonly children: ReactNode;
};

export function BentoCard({ variant = 'dark', className, children }: BentoCardProps) {
  const classes = [
    'rounded-xl border border-card-border p-card-pad',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <article className={classes}>{children}</article>;
}
