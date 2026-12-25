# 11 · SEO y rendimiento
Rama: feature/seo-performance
Commit: feat: agregar metadatos seo y carga diferida
Refs: #19
Requiere: docs/despliegue.md ~ ^URL: https://
Skills: react-ts
Leer: docs/despliegue.md, index.html, src/app/router.tsx, src/pages
Tocar: index.html, public/{favicon.svg,robots.txt,sitemap.xml,og.svg}, src/app, src/pages, src/features/*/ui
Aceptación:
- <title> por página, meta description, canonical y Open Graph con la URL de docs/despliegue.md.
- favicon, robots.txt y sitemap.xml con las rutas reales.
- Rutas secundarias con `lazy`; imágenes bajo el pliegue con loading="lazy" y dimensiones.
- errorElement con enlace al inicio; ScrollRestoration y anclas funcionando.
