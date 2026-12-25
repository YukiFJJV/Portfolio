import { Outlet } from 'react-router';
import { MobileNav } from './MobileNav';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-canvas-deep text-white">
      <header className="border-b border-card-border">
        <div className="mx-auto flex w-full max-w-[1140px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a className="flex items-center gap-gutter-sm" href="/">
            <span className="font-display text-headline-md">YukiDev</span>
            <span className="text-body-sm text-dark-on-surface-variant">Desarrollador</span>
          </a>
          <MobileNav />
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-stretch gap-gutter-lg px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-12">
          <Outlet />
        </div>
      </main>
      <footer className="px-4 py-6 text-center text-sm text-white/70">
        © 2026 Jafet Jimenez · YukiDev
      </footer>
    </div>
  );
}
