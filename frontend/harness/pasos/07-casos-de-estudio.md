# 07 · Casos de estudio
Rama: feature/case-studies
Commit: feat: agregar paginas de caso de estudio
Refs: #12
Skills: vertical-slice, react-ts, diseno-bento
Leer: frontend/src/features/case-studies/{model/caseStudy.ts,data/caseStudies.data.ts}, frontend/src/features/projects/{index.ts,model/project.ts,data/projects.data.ts,ui/ProjectDetailPage.tsx}, frontend/src/features/not-found/{index.ts,ui/NotFoundPage.tsx}, frontend/src/app/router.tsx
Tocar: frontend/src/features/case-studies/{ui/{CaseStudyView,CaseStudySection}.tsx,index.ts}, frontend/src/features/projects/{index.ts,ui/ProjectDetailPage.tsx}, frontend/src/pages/ProjectDetailPage.tsx, frontend/src/app/router.tsx
Aceptación:
- /proyectos/:projectId: resumen, clasificación, stack, enlaces y las secciones con datos.
- Sección sin datos no se renderiza. Nada inventado.
- case-studies no importa projects: la página compone ambos.
- caseStudy 'soon' muestra "Case study: próximamente". Id desconocido → NotFoundPage.
