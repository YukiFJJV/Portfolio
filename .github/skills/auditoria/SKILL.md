---
name: auditoria
description: Checklist y formato de informe del auditor del portfolio.
---
Revisa en este orden:
1. Cada criterio de "Aceptación" de la spec, uno por uno.
2. Fidelidad visual contra el fragmento de diseño citado.
3. Límites del slice, responsabilidades mezcladas, componentes que hacen de todo.
4. Re-renders: estado derivado en efectos, estado demasiado alto, keys inestables.
5. Accesibilidad básica y contenido inventado.
6. Archivos fuera de "Tocar".

Solo bloquean defectos verificables. Preferencias de estilo no bloquean.
Máximo 8 hallazgos. Formato EXACTO, sin texto antes:

STATUS: APPROVED | CHANGES_REQUIRED
## Hallazgos
- [archivo:línea] problema → corrección concreta
(si no hay: "Ninguno")
