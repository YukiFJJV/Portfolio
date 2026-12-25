import type { ReactNode } from 'react';

type TagProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={[
        'inline-flex rounded-full px-gutter-sm py-gutter-xs',
        'text-label-sm text-dark-on-surface',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}
