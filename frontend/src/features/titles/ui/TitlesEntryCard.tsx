import { Link } from 'react-router';
import { Icon } from '@/shared/ui/Icon';
import { BentoCard } from '@/shared/ui/BentoCard';

export function TitlesEntryCard() {
  return (
    <BentoCard
      variant="dark"
      className="lg:col-span-12 relative overflow-hidden hover:border-dark-primary transition-colors"
    >
      <Link
        to="/titulos"
        className="flex items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="text-body-sm text-dark-on-surface-variant">
            Formación y certificaciones
          </span>
          <h2 className="font-display text-headline-md text-dark-on-surface">
            Títulos obtenidos
          </h2>
        </div>
        <span className="text-dark-primary">
          <Icon name="arrowOut" />
        </span>
      </Link>
    </BentoCard>
  );
}
