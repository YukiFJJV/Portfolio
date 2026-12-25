# 08 · Formación y certificaciones
Rama: feature/education-section
Commit: feat: agregar formacion y certificaciones
Refs: #13
Skills: vertical-slice, react-ts, diseno-bento
Leer: src/features/education/data/education.data.ts, src/features/titles/{model/title.ts,data/titles.data.ts}, src/pages/{Home,Titles,TitleCategory}Page.tsx
Tocar: src/features/education/{ui/EducationCard.tsx,index.ts}, src/features/titles/{model/categoryTarget.ts,model/categoryTarget.test.ts,ui/{TitlesEntryCard,CategoryCard,CertificateCard}.tsx,index.ts}, esas 3 páginas
Aceptación:
- Home: EducationCard id="formacion" con estado "En curso" y tarjeta "Títulos obtenidos" hacia /titulos.
- /titulos: tarjeta por categoría. Un solo certificado con url → enlace directo; si no → /titulos/:id (con tests).
- Certificado: emisor, título, fecha, enlace de verificación solo si hay url.
- Categoría desconocida → NotFoundPage.
