# 01 · UI compartida
Rama: feature/ui-base
Commit: feat: agregar componentes base de interfaz
Refs: #5 #7
Skills: vertical-slice, react-ts, diseno-bento
Leer: harness/diseno/hero.html, src/shared/ui/Icon.tsx
Tocar: src/shared/ui/{BentoCard,IconLink,Tag}.tsx
Aceptación:
- BentoCard: variantes `dark | violet | amber | gold` (unión + mapa satisfies), className y children.
- IconLink: `label` obligatorio; externos con rel="noopener noreferrer"; foco visible.
- Tag: píldora reutilizable. Sin abstracciones que nadie use.
