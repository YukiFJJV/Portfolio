import { titleCategories } from '@/features/titles/data/titles.data';
import { CategoryCard } from '@/features/titles';

export function TitlesPage() {
  return (
    <section className="col-span-12">
      <title>Títulos · YukiDev</title>
      <div className="flex flex-col gap-gutter-xl">
        <h1 className="font-display text-headline-lg text-dark-on-surface">
          Títulos
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {titleCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
