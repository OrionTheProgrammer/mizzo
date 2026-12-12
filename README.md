# Mizzo

Tus tareas del día a día convertidas en misiones sobre un mapa.

Marcas tu base en el mapa, anotas lo que tienes que hacer como misiones con su punto (ir a comprar, un trámite, pasar a buscar algo) y las vas cumpliendo. También puedes conectarte con amigos o familia para asignarles misiones o recibirlas.

> Estado: fase de diseño. Todavía no hay código; el trabajo se organiza en el [tablero del proyecto](../../projects) y en los [issues](../../issues).

## Qué va a hacer

- Mapa de tu zona con tu base marcada. La ubicación de tu base es privada y no se comparte con nadie.
- Misiones con título, descripción, punto en el mapa, pasos, fecha límite y recompensa en XP.
- Marcadores con la inicial de quien creó o tiene asignada la misión. Al pasar el mouse (PC) o tocarlo (móvil) se ve el detalle.
- Colaboración: contactos, misiones asignadas a otras personas, grupos (por ejemplo "Casa").
- Dos estilos de mapa: moderno y "mapa antiguo" (pergamino dibujado a mano).
- Niveles, rachas y estadísticas.

## Plataformas

Android, iOS, Windows, macOS, Linux y ChromeOS (a través de la versión Android).

## Tecnología

| Parte | Elección |
|---|---|
| App (escritorio y móvil) | Tauri 2 + Rust |
| Interfaz | Svelte 5 + TypeScript |
| Mapa | MapLibre GL JS con datos de OpenStreetMap |
| Servidor | Rust (Axum) + PostgreSQL/PostGIS |

Los motivos de cada decisión están en [`docs/decisiones`](docs/decisiones).

## Cómo se trabaja

Todo se registra: funciones, bugs, ideas, deuda técnica y seguridad. Las reglas están en [CONTRIBUTING.md](CONTRIBUTING.md) y las de seguridad en [SECURITY.md](SECURITY.md).
