export function HomePage() {
  return (
    <>
      <h1 id="sobre-mi" className="mb-6 font-display text-headline-md">
        Sobre mí
      </h1>
      <div
        id="habilidades"
        className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12"
        role="region"
        aria-label="Contenido principal"
      />
      <div id="contacto" />
    </>
  );
}
