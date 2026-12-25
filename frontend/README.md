# Harness del portfolio (GitHub Copilot)

## Requisitos
Node 22.22+, git y Copilot CLI (`npm install -g @github/copilot`, luego ejecuta `copilot` dentro de esta carpeta, acepta confiar en ella y usa `/login`).

## Arranque
    npm install
    npm run check
    git init && git add -A && git commit -m "base"

## Uso
| Quiero | Terminal | VS Code Copilot Chat |
|---|---|---|
| Ciclo completo | `npm run paso -- 01` | `/paso 01` |
| Solo programar | `copilot --agent=portfolio-ejecutor` y pedir "Paso 01" | `/paso.ejecutor 01` |
| Solo auditar | `copilot --agent=portfolio-auditor` y pedir "Audita el paso 01" | `/paso.auditor 01` |

Los `/...` son prompt files: funcionan en VS Code, no en Copilot CLI.

## Pasos
01 UI compartida · 02 layout y rutas · 03 perfil · 04 proyecto destacado · 05 proyectos · 06 stack y contacto · 07 títulos · 08 pulido

Cada paso aprobado queda en un commit. Informes en `harness/audits/paso-NN.audit.md`; si no aprueba, `paso-NN.bloqueo.md`.

## Variables opcionales
- `PASO_MAX`: intentos por paso (3).
- `PASO_MODEL_EJECUTOR`, `PASO_MODEL_AUDITOR`: modelo de cada agente (ver `/model` en el CLI).
  PowerShell: `$env:PASO_MODEL_AUDITOR="claude-haiku-4.5"`

## Personalizar
- Imágenes: copia a `public/images/` y cambia la ruta en `src/shared/config/images.ts`.
- Certificados: `src/features/titles/data/titles.data.ts`.
- Proyectos: `src/features/projects/data/projects.data.ts`.

Haz commit de tus cambios antes de ejecutar el siguiente paso.

## Cómo ahorra tokens
- Lo que puede revisar una máquina (tipos, lint, tests, capas, tamaño de archivos, build) no lo revisa un modelo.
- Si un check falla no se llama al auditor, y el ejecutor recibe solo las últimas 40 líneas.
- Cada invocación es una sesión nueva: no se acumula historial.
- Specs cortas con lista cerrada de archivos; skills cargadas bajo demanda.
- Diseño en fragmentos pequeños, contenido ya tipado, sin MCPs integrados ni shell.
- El ciclo se corta si dos intentos dejan el mismo diff.
