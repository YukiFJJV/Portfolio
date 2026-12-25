# 05 · Modelo de proyectos y destacado
Rama: feature/featured-project
Commit: feat: agregar proyecto destacado
Refs: #11
Skills: vertical-slice, react-ts, diseno-bento
Leer: harness/diseno/proyecto.html, src/features/projects/{model/project.ts,data/projects.data.ts}, src/shared/config/images.ts, src/pages/HomePage.tsx
Tocar: src/features/projects/{model/{filterProjects,sortByPriority}.ts,model/*.test.ts,ui/FeaturedProjectCard.tsx,index.ts}, src/pages/HomePage.tsx
Aceptación:
- filterProjects puro: `all | completed | in-progress | planned | personal`, con type guard y tests.
- sortByPriority puro con test; destacado = menor priority. Fila 2 derecha (7).
- Tarjeta enlaza a /proyectos; "Ver demo" aparte, sin anidar <a>.
