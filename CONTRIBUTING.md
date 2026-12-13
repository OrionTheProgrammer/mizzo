# Reglas del proyecto

## 1. Todo se registra

- Todo trabajo parte de un **issue**: funciones, bugs, ideas, tareas, deuda técnica y seguridad. Nada se hace "por fuera".
- Cada issue usa su plantilla y lleva etiquetas de tipo, prioridad y (si aplica) plataforma.
- Todo issue está en el **tablero del proyecto** (GitHub Projects) con su estado:

  | Columna | Significado |
  |---|---|
  | Ideas | Ocurrencias sin evaluar |
  | Backlog | Aceptado, sin fecha |
  | Por hacer | Entra en el sprint actual |
  | En progreso | Alguien lo está trabajando |
  | En revisión | Hay un PR abierto |
  | Hecho | Mergeado o resuelto |

- Cada sprint o versión es un **milestone** (`v0.1 MVP`, `v0.2`, …).
- Las decisiones técnicas importantes se anotan como ADR en [`docs/decisiones`](docs/decisiones) usando la [plantilla](docs/decisiones/0000-plantilla.md): qué se decidió, por qué y qué se descartó.
- Los cambios visibles para el usuario se anotan en [CHANGELOG.md](CHANGELOG.md).

## 2. Etiquetas

| Grupo | Etiquetas |
|---|---|
| Tipo | `bug`, `funcion`, `idea`, `tarea`, `seguridad`, `deuda`, `ux`, `docs` |
| Prioridad | `p0` (urgente), `p1` (alta), `p2` (media), `p3` (baja) |
| Plataforma | `android`, `ios`, `escritorio`, `servidor` |
| Área | `mapa`, `misiones`, `colaboracion`, `cuentas`, `sincronizacion` |

## 3. Ramas (gitflow)

- `main`: solo versiones publicadas. Cada merge lleva su tag `vX.Y.Z`.
- `develop`: integración. Todo PR va hacia aquí.
- `feature/<issue>-<descripcion>`, `fix/<issue>-<descripcion>`, `docs/…`, `security/…`.
- `release/X.Y.Z` y `hotfix/X.Y.Z` según gitflow.

## 4. Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/es/):

```
feat(mapa): marcador con inicial del responsable
fix(misiones): fecha límite se guardaba en UTC
security(cuentas): limitar intentos de inicio de sesión
docs: ADR 0004 sincronización
```

Tipos: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `security`.

## 5. Pull requests

- Todo PR enlaza su issue (`Closes #N`).
- No se mergea con la CI en rojo.
- Si toca ubicación, cuentas, colaboración o permisos, se revisa contra el [modelo de amenazas](docs/seguridad/modelo-amenazas.md) y se actualiza si cambia algo.

## 6. Seguridad y privacidad

Ver [SECURITY.md](SECURITY.md). Lo mínimo:

- La ubicación de la base no sale del dispositivo sin cifrar.
- Al compartir una misión solo viaja el punto de esa misión.
- Nunca subir secretos (claves, tokens, `.env`) al repositorio.

## Licencia de las contribuciones

Mizzo usa la licencia [AGPL-3.0-or-later](LICENSE). Al enviar un PR aceptas que tu aporte se publique bajo esa misma licencia.
