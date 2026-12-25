import { stack } from '../data/stack.data';
import { BentoCard } from '@/shared/ui/BentoCard';

const rotations = [
  '-rotate-3',
  'rotate-2',
  '-rotate-2',
  'rotate-3',
] as const;

export function StackCard() {
  return (
    <BentoCard
      variant="dark"
      className="lg:col-span-9 relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center min-h-[210px]"
    >
      <div className="pointer-events-none absolute -bottom-16 right-10 w-64 h-64 rounded-full bg-amber-end/10 blur-3xl" />

      <div className="relative z-10 md:col-span-6 flex flex-col gap-gutter-sm">
        <span className="text-body-sm text-dark-on-surface-variant">
          {stack.eyebrow}
        </span>
        <h2 className="font-display text-headline-md text-dark-on-surface text-balance">
          {stack.title}
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant text-pretty">
          {stack.text}
        </p>
      </div>

      <ul className="relative z-10 md:col-span-6 flex flex-wrap items-center justify-start md:justify-end gap-gutter-md">
        {stack.items.map((item, index) => (
          <li
            key={item.code}
            className={[
              'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md border',
              rotations[index % rotations.length],
              item.highlight
                ? 'bg-dark-primary-container/25 border-dark-primary/40 text-dark-primary'
                : 'bg-dark-surface-container-high border-card-border text-dark-on-surface',
            ].join(' ')}
          >
            <span className="text-label-sm">{item.code}</span>
            <span className="text-body-sm text-dark-on-surface-variant">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
