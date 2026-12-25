import { IconLink } from '@/shared/ui/IconLink';
import { BentoCard } from '@/shared/ui/BentoCard';

type ContactLinks = {
  readonly github: string;
  readonly linkedin: string;
  readonly mail: string;
};

type ContactCardProps = {
  readonly links: ContactLinks;
};

export function ContactCard({ links }: ContactCardProps) {
  return (
    <BentoCard
      variant="amber"
      id="contacto"
      className="lg:col-span-3 relative overflow-hidden flex flex-col justify-between gap-gutter-lg min-h-[210px]"
    >
      <header className="flex flex-col gap-gutter-xs">
        <h2 className="font-display text-headline-md text-canvas-deep">
          Contacto
        </h2>
        <p className="text-body-sm text-canvas-deep/90 text-pretty">
          ¿Construimos algo juntos? Escríbeme por correo o redes.
        </p>
      </header>

      <footer className="flex items-center gap-gutter-sm">
        <IconLink
          href={links.mail}
          label="Enviar correo"
          icon="mail"
          className="size-10 bg-canvas-deep text-dark-on-surface border-0 hover:bg-canvas-deep/90"
        />
        <IconLink
          href={links.github}
          label="GitHub"
          icon="github"
          className="size-10 bg-canvas-deep/15 text-canvas-deep border-0 hover:bg-canvas-deep/25"
        />
        <IconLink
          href={links.linkedin}
          label="LinkedIn"
          icon="linkedin"
          className="size-10 bg-canvas-deep/15 text-canvas-deep border-0 hover:bg-canvas-deep/25"
        />
      </footer>
    </BentoCard>
  );
}
