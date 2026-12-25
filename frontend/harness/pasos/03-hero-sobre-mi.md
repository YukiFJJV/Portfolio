# 03 · Hero y Sobre mí
Rama: feature/hero-section
Commit: feat: agregar hero y seccion sobre mi
Cierra: #9
Skills: vertical-slice, react-ts, diseno-bento
Leer: harness/diseno/hero.html, src/features/profile/data/profile.data.ts, src/shared/config/images.ts, src/pages/HomePage.tsx
Tocar: src/features/profile/{ui/{HeroCard,VisualCard,FocusCard,AboutCard}.tsx,index.ts}, src/pages/HomePage.tsx
Aceptación:
- Fila 1: hero (8) + visual dorada (4). Fila 2 izquierda: enfoque violeta (5).
- Hero: nombre, título, introducción, GitHub, LinkedIn, acción de contacto.
- Botón de CV solo si cv.url no es null.
- AboutCard con id="sobre-mi" (12 col, después de la fila 3): profile.about. Sin afirmar empleo.
