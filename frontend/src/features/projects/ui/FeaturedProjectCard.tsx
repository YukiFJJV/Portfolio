import { projects } from '../data/projects.data';
import { sortByPriority } from '../model/sortByPriority';
import { images } from '@/shared/config/images';
import { Icon } from '@/shared/ui/Icon';

export function FeaturedProjectCard() {
  const project = sortByPriority(projects)[0];

  if (!project) return null;

  const image = project.image ? images[project.image] : undefined;
  const demoHost = project.demoUrl ? new URL(project.demoUrl).hostname : project.name;

  return (
    <article className="group relative flex min-h-[290px] flex-col justify-between gap-gutter-lg overflow-hidden rounded-xl border border-card-border bg-card-dark p-card-pad pb-0 transition-colors hover:border-dark-primary lg:col-start-6 lg:col-span-7">
      <div className="pointer-events-none absolute top-10 right-8 h-60 w-80 rounded-full bg-violet-start/30 blur-3xl" />
      <a className="relative z-10 flex flex-col gap-gutter-lg" href="/proyectos">
        <header className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <h2 className="font-display text-headline-md text-dark-on-surface">{project.name}</h2>
            <Icon name="arrowOut" />
          </div>
          <p className="text-body-sm text-dark-on-surface-variant">{project.summary}</p>
        </header>
        <div className="flex w-full flex-col overflow-hidden rounded-t-md border border-b-0 border-card-border bg-dark-surface-dim">
          <div className="flex items-center justify-between border-b border-card-border bg-dark-surface-container-low px-gutter-md py-gutter-sm">
            <div className="flex items-center gap-gutter-xs" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-dark-surface-container-highest" />
              <span className="size-2.5 rounded-full bg-dark-surface-container-highest" />
              <span className="size-2.5 rounded-full bg-dark-surface-container-highest" />
            </div>
            <span className="text-label-sm text-dark-on-surface-variant">{demoHost}</span>
            <span className="text-label-sm text-dark-primary">MVP</span>
          </div>
          {image && (
            <img className="h-40 w-full object-cover object-top" src={image.src} alt={image.alt} />
          )}
        </div>
      </a>
      {project.demoUrl && (
        <a
          className="relative z-10 mb-gutter-md self-end text-label-sm text-dark-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
        >
          Ver demo
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
    </article>
  );
}
