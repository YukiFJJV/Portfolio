import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';

const navLinks = [
  { to: '/#sobre-mi', label: 'Sobre mí' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/titulos', label: 'Títulos' },
  { to: '/#contacto', label: 'Contacto' },
] as const;

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [location.hash, location.pathname]);

  return (
    <div className="min-h-screen w-full bg-canvas-deep flex flex-col justify-between">
      <a
        href="#contenido"
        className="fixed left-gutter-md top-gutter-md z-50 -translate-y-20 rounded-md bg-dark-primary px-gutter-md py-gutter-sm text-canvas-deep transition-transform focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <div className="w-full max-w-[1140px] mx-auto px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xs">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="font-display text-title-md text-dark-on-surface tracking-tight">
              YukiDev
            </span>
            <span className="text-body-sm text-dark-on-surface-variant">
              Desarrollador
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="flex items-center gap-gutter-lg">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main
          id="contenido"
          tabIndex={-1}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
        >
          <Outlet />
        </main>

        <footer className="pt-gutter-sm pb-gutter-md flex flex-col items-center text-center">
          <p className="text-body-sm text-dark-on-surface-variant">
            © 2026 Jafet Jimenez · YukiDev
          </p>
        </footer>
      </div>
    </div>
  );
}
