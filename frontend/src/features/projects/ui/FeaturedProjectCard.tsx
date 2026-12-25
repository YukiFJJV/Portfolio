import { Link } from 'react-router';
import { projects } from '../data/projects.data';
import { images } from '@/shared/config/images';
import { Icon } from '@/shared/ui/Icon';

export function FeaturedProjectCard() {
  const project = projects.find((item) => item.featured === true);

  if (!project) return null;

  const demoHost = project.demoUrl ? new URL(project.demoUrl).hostname : '';

  return (
    <article className="lg:col-span-7 relative overflow-hidden rounded-xl bg-card-dark border border-card-border p-card-pad pb-0 flex flex-col justify-between gap-gutter-lg hover:border-dark-primary transition-colors group min-h-[290px]">
      <div className="pointer-events-none absolute top-10 right-8 w-80 h-60 rounded-full bg-violet-start/30 blur-3xl" />

      <header className="relative z-10 flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <Link to="/proyectos" className="flex items-center gap-gutter-sm">
            <h2 className="font-display text-headline-md text-dark-on-surface">
              {project.name}
            </h2>
            <Icon name="arrowOut" />
          </Link>
          <p className="text-body-sm text-dark-on-surface-variant">
            {project.summary}
          </p>
        </div>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demo de ${project.name}`}
            className="shrink-0 text-label-sm text-dark-primary hover:text-dark-on-surface transition-colors"
          >
            Ver demo
          </a>
        )}
      </header>

      <Link
        to="/proyectos"
        aria-label={`Ver proyecto ${project.name}`}
        className="relative z-10 w-full rounded-t-md bg-dark-surface-dim border border-b-0 border-card-border overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-gutter-md py-gutter-sm border-b border-card-border bg-dark-surface-container-low">
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-dark-surface-container-highest" />
            <span className="w-2.5 h-2.5 rounded-full bg-dark-surface-container-highest" />
            <span className="w-2.5 h-2.5 rounded-full bg-dark-surface-container-highest" />
          </div>
          <span className="text-label-sm text-dark-on-surface-variant">{demoHost}</span>
          <span className="text-label-sm text-dark-primary">MVP</span>
        </div>
        <img
          src={images.psylink.src}
          alt={images.psylink.alt}
          className="w-full h-40 object-cover object-top"
        />
      </Link>
    </article>
  );
}
