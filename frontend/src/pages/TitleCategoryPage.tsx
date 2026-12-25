import { useParams } from 'react-router';
import { titleCategories } from '@/features/titles/data/titles.data';
import { CertificateCard } from '@/features/titles';
import { NotFoundPage } from './NotFoundPage';

export function TitleCategoryPage() {
  const { categoryId } = useParams();
  if (typeof categoryId !== 'string') return <NotFoundPage />;

  const category = titleCategories.find((item) => item.id === categoryId);
  if (!category) return <NotFoundPage />;

  return (
    <section className="col-span-12">
      <title>{`Títulos · ${category.name} · YukiDev`}</title>
      <div className="flex flex-col gap-gutter-xl">
        <h1 className="font-display text-headline-lg text-dark-on-surface">
          Títulos · {category.name}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {category.certificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>
      </div>
    </section>
  );
}
