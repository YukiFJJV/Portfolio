import { Link } from 'react-router';

export function RouteErrorPage() {
  return (
    <main className="min-h-screen bg-canvas-deep px-gutter-lg py-gutter-xl flex items-center justify-center">
      <title>Error · YukiDev</title>
      <section className="w-full max-w-[1140px] rounded-xl border border-card-border bg-card-dark p-card-pad text-center">
        <h1 className="font-display text-headline-lg text-dark-on-surface">
          Algo salió mal
        </h1>
        <Link
          to="/"
          className="mt-gutter-md inline-block text-label-lg text-dark-primary hover:text-dark-on-surface"
        >
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}
