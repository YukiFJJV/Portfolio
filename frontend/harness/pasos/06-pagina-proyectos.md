# 06 · Página de proyectos
Rama: feature/projects-section
Commit: feat: agregar lista de proyectos con filtros
Refs: #11
Skills: vertical-slice, react-ts, diseno-bento
Leer: src/features/projects/{index.ts,model/project.ts,model/filterProjects.ts}, src/pages/ProjectsPage.tsx
Tocar: src/features/projects/{ui/{ProjectCard,ProjectFilters,ProjectList}.tsx,index.ts}, src/pages/ProjectsPage.tsx
Aceptación:
- Filtros Todos, Realizados, En progreso, Planeados, Personales en ?filtro= (inválido = Todos), con aria-current.
- Tarjeta: nombre, estado, clasificación (Académico/Personal/Colaborativo), resumen, tecnologías, captura si existe.
- Orden por priority. Enlaces de repo y demo solo si existen. Enlace al detalle.
- Estado vacío con enlace a Todos.
