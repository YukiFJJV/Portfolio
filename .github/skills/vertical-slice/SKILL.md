---
name: vertical-slice
description: Estructura vertical slicing del portfolio. Usar al crear o mover archivos en src/.
---
src/app       router, layout, estilos globales
src/pages     componen slices; sin lógica
src/features/<slice>/{model,data,ui,index.ts}
  model: tipos y funciones puras (con test)   data: datos tipados   ui: componentes
src/shared    UI e utilidades sin conocimiento del dominio

- Dependencias: app → pages → features → shared. Una feature nunca importa otra.
- Desde fuera: `@/features/x` (solo index.ts). Dentro del slice: rutas relativas.
- index.ts exporta lo mínimo. Un componente por archivo, máximo 150 líneas.
- God object prohibido: nada de `utils.ts`, `helpers.ts` ni `types.ts` globales.
Las convenciones de este archivo reemplazan la estructura components/sections del Issue #5.
