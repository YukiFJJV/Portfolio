---
name: react-ts
description: Reglas de React 19 y TypeScript estricto. Usar al escribir componentes o hooks.
---
- React Compiler activo: NO escribas useMemo, useCallback ni memo por costumbre.
- Estado derivado se calcula en render; nunca useEffect + setState para derivar.
- useEffect solo para sincronizar con sistemas externos. useEffectEvent si aplica.
- Filtros y vistas compartibles viven en la URL (useSearchParams), no en estado.
- Estado local, lo más abajo posible. Context solo si es imprescindible.
- No definas componentes dentro de componentes. `key` estable por id, nunca índice.
- Valida strings externos (params) con type guards, no con casts.
- Variantes con uniones discriminadas; mapas con `as const` + `satisfies`.
- Switch de uniones exhaustivo con `never`. Props readonly.
- React 19: `ref` es prop normal (sin forwardRef); <title> se renderiza en la página.
- Accesibilidad: HTML semántico, un h1 por página, foco visible, alt útil.
