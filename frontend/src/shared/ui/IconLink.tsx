import { Icon, type IconName } from './Icon';

type IconLinkProps = {
  readonly href: string;
  readonly label: string;
  readonly icon: IconName;
  readonly className?: string;
};

export function IconLink({
  href,
  label,
  icon,
  className,
}: IconLinkProps) {
  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={[
        'inline-flex size-9 items-center justify-center rounded-full',
        'border border-card-border bg-dark-surface-container-high',
        'text-dark-on-surface transition-colors hover:bg-dark-surface-bright',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon name={icon} />
    </a>
  );
}
