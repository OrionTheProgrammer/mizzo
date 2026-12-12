# 0001. Tauri 2 + Rust con interfaz en Svelte 5

- Estado: aceptada
- Fecha: 2026-12-12

## Contexto

Mizzo debe funcionar en Android, iOS, Windows, macOS, Linux y ChromeOS con un solo código. La interfaz es muy visual (mapa, animaciones, dos estilos de mapa) y debe andar bien en celulares de gama baja.

## Decisión

- **Tauri 2** como contenedor de la app en escritorio y móvil.
- **Rust** para la lógica, la base de datos local y la sincronización.
- **Svelte 5 + TypeScript** para la interfaz.

## Alternativas descartadas

- **Interfaz nativa en Rust** (egui, Slint, Iced): todavía inmadura para una interfaz tan visual y con mapas en móvil.
- **React**: mismo resultado visual y más ecosistema, pero genera apps más pesadas. En Tauri la interfaz corre en el WebView del sistema, donde el peso se nota más en el móvil. Svelte trae transiciones y animaciones incluidas.
- **Flutter**: buen soporte multiplataforma, pero obliga a Dart y no permite compartir tipos con un servidor en Rust.

## Consecuencias

- Tipos de datos compartidos entre app y servidor mediante un crate común.
- El soporte móvil de Tauri es más joven: notificaciones push y ubicación en segundo plano requieren plugins o código nativo (Kotlin/Swift). Hay que probarlo temprano.
