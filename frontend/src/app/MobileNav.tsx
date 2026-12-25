import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Icon } from '@/shared/ui/Icon';

const links = [
  { label: 'Sobre mí', to: '/#sobre-mi' },
  { label: 'Habilidades', to: '/#habilidades' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Títulos', to: '/titulos' },
  { label: 'Contacto', to: '/#contacto' },
] as const;

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="flex flex-wrap items-center justify-end gap-4">
      <button
        ref={buttonRef}
        type="button"
        className="rounded-lg p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 md:hidden"
        aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-controls="primary-navigation"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((open) => !open);
        }}
      >
        <Icon name="menu" />
      </button>
      <nav
        id="primary-navigation"
        aria-label="Navegación principal"
        className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}
      >
        <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          {links.map(({ label, to }) => (
            <li key={label}>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                to={to}
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
