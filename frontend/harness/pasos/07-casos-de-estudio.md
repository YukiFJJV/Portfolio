# 07 · Casos de estudio
Rama: feature/case-studies
Commit: feat: agregar paginas de caso de estudio
Refs: #12
Skills: vertical-slice, react-ts, diseno-bento
Leer: src/features/case-studies/{model/caseStudy.ts,data/caseStudies.data.ts}, src/features/projects/{index.ts,model/project.ts}, src/pages/ProjectDetailPage.tsx
Tocar: src/features/case-studies/{ui/{CaseStudyView,CaseStudySection}.tsx,index.ts}, src/features/projects/index.ts, src/pages/ProjectDetailPage.tsx
Aceptación:
- /proyectos/:projectId: resumen, clasificación, stack, enlaces y las secciones con datos.
- Sección sin datos no se renderiza. Nada inventado.
- case-studies no importa projects: la página compone ambos.
- caseStudy 'soon' muestra "Case study: próximamente". Id desconocido → NotFoundPage.
