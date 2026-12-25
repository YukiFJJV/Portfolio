import type { ReactNode } from 'react';

type TagProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

export function Tag({ children, className }: TagProps) {
  const classes = [
    'inline-flex w-fit items-center rounded-full bg-white/15 px-gutter-sm py-gutter-xs',
    'text-label-sm text-white',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
