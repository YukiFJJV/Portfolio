# 02 · Layout y navegación
Rama: feature/responsive-navigation
Commit: feat: agregar layout, rutas y navegacion responsive
Cierra: #8
Refs: #2
Skills: vertical-slice, react-ts, diseno-bento
Leer: harness/diseno/layout.html, src/app/App.tsx, src/shared/ui/Icon.tsx
Tocar: src/app/{App,router,Layout,MobileNav}.tsx, src/pages/{Home,Projects,ProjectDetail,Titles,TitleCategory,NotFound}Page.tsx
Aceptación:
- react-router 8: createBrowserRouter de `react-router`, RouterProvider de `react-router/dom`.
- Rutas: /, /proyectos, /proyectos/:projectId, /titulos, /titulos/:categoryId, 404.
- Nav: Sobre mí (/#sobre-mi), Habilidades (/#habilidades), Proyectos, Títulos, Contacto (/#contacto).
- Bajo md: botón de menú con aria-expanded; cierra con Escape y al navegar.
- Ancho máximo del fragmento; 1 columna móvil, tablet sin desbordes, 12 columnas en lg.
- Páginas provisionales con un h1; HomePage expone la grilla vacía.
