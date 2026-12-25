import { Icon } from './Icon';
import type { IconName } from './Icon';

type IconLinkProps = {
  readonly href: string;
  readonly label: string;
  readonly icon: IconName;
  readonly className?: string;
};

export function IconLink({ href, label, icon, className }: IconLinkProps) {
  const external = /^https?:\/\//.test(href);
  const classes = [
    'inline-flex size-9 items-center justify-center rounded-full',
    'bg-dark-surface-container-high border border-card-border text-dark-on-surface',
    'hover:bg-dark-surface-bright transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-start',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      <Icon name={icon} />
    </a>
  );
}
