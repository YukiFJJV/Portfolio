# Harness (GitHub Copilot)
Requisitos: Node 22.22+, git, Copilot CLI con sesión iniciada (y la carpeta marcada como confiable).

## Primera vez
Copia todo dentro de tu clon de Portfolio y, en `main`:

    npm install
    npm run check
    git add -A
    git commit -m "chore: agregar base y harness" -m "Closes #4" -m "Refs #6"
    git push

## Cada paso
    git switch main && git pull
    npm run paso -- 01
    git push -u origin HEAD     # abre el PR y haz merge

El script crea la rama, hace el commit convencional y enlaza los Issues. Con `PASO_PR=1` hace push y abre el PR (requiere `gh`).
No empieza el paso siguiente hasta que el anterior esté en `main`.
En VS Code: `/paso NN`, `/paso.ejecutor NN`, `/paso.auditor NN`.

## Opciones
`PASO_MAX` (3), `PASO_MODEL_EJECUTOR`, `PASO_MODEL_AUDITOR`.

Ver `harness/ISSUES.md` para lo que depende de ti.
