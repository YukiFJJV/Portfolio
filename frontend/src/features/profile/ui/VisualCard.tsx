import { images } from '@/shared/config/images';

export function VisualCard() {
  return (
    <article className="relative min-h-[280px] overflow-hidden rounded-xl border border-card-border bg-gold-backdrop lg:col-span-4 lg:min-h-[300px]">
      <img
        className="h-full w-full object-cover object-center"
        src={images.brand.src}
        alt={images.brand.alt}
      />
    </article>
  );
}
