import { images } from '@/shared/config/images';
import { BentoCard } from '@/shared/ui/BentoCard';

export function VisualCard() {
  return (
    <BentoCard
      variant="gold"
      className="lg:col-span-4 relative overflow-hidden p-0 min-h-[280px] lg:min-h-[300px]"
    >
      <img
        src={images.avatar.src}
        alt={images.avatar.alt}
        className="w-full h-full object-cover object-center"
      />
    </BentoCard>
  );
}
