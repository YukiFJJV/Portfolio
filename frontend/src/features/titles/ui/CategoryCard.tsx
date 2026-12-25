import { Link } from 'react-router';
import type { TitleCategory } from '../model/title';
import { categoryTarget } from '../model/categoryTarget';
import { Icon } from '@/shared/ui/Icon';
import { BentoCard } from '@/shared/ui/BentoCard';

type CategoryCardProps = {
  readonly category: TitleCategory;
};

export function CategoryCard({ category }: CategoryCardProps) {
  const target = categoryTarget(category);
  const content = (
    <>
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-display text-headline-md text-dark-on-surface">
          {category.name}
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant">
          {category.certificates.length}{' '}
          {category.certificates.length === 1 ? 'certificado' : 'certificados'}
        </p>
      </div>
      <span className="text-dark-primary">
        <Icon name="arrowOut" />
      </span>
    </>
  );

  return (
    <BentoCard variant="dark" className="hover:border-dark-primary transition-colors">
      {target.kind === 'external' ? (
        <a
          href={target.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-gutter-md"
        >
          {content}
        </a>
      ) : (
        <Link
          to={target.href}
          className="flex items-center justify-between gap-gutter-md"
        >
          {content}
        </Link>
      )}
    </BentoCard>
  );
}
