---
name: diseno-bento
description: Sistema visual bento oscuro del portfolio. Usar al crear UI.
---
- Fuente de verdad: el fragmento de harness/diseno/ que indique la spec. Copia sus clases.
- Tokens ya definidos en src/app/styles.css. No agregues hex; valores arbitrarios solo los que ya trae el fragmento.
- Tarjeta base: `rounded-xl bg-card-dark border border-card-border p-card-pad`.
- Acentos: violeta (enfoque), ámbar (contacto), dorado (visual). No crear otros.
- Imágenes: solo desde `@/shared/config/images`. Nunca URLs remotas.
- Iconos: `@/shared/ui/Icon`. Vistas nuevas reutilizan la tarjeta base.
- Responsive: 1 columna en móvil, 12 columnas en lg. Sin scroll horizontal a 360px.
