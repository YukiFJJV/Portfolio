import type { Certificate } from '../model/title';
import { Icon } from '@/shared/ui/Icon';
import { BentoCard } from '@/shared/ui/BentoCard';

type CertificateCardProps = {
  readonly certificate: Certificate;
};

export function CertificateCard({ certificate }: CertificateCardProps) {
  const content = (
    <>
      <div className="flex flex-col gap-gutter-xs">
        <span className="text-body-sm text-dark-on-surface-variant">
          {certificate.provider}
        </span>
        <h2 className="font-display text-headline-md text-dark-on-surface">
          {certificate.title}
        </h2>
      </div>
      {certificate.url && (
        <span className="text-dark-primary">
          <Icon name="arrowOut" />
        </span>
      )}
    </>
  );

  return (
    <BentoCard variant="dark" className="hover:border-dark-primary transition-colors">
      {certificate.url ? (
        <a
          href={certificate.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-gutter-md"
        >
          {content}
        </a>
      ) : (
        <div className="flex items-center justify-between gap-gutter-md">
          {content}
        </div>
      )}
    </BentoCard>
  );
}
