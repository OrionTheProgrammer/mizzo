<div align="center">

# Mizzo

**Tus tareas del día a día, convertidas en misiones sobre el mapa de tu barrio.**

[Prototipos](https://oriontheprogrammer.github.io/mizzo/prototipos/) ·
[Hoja de ruta](docs/hoja-de-ruta.md) ·
[Tablero](https://github.com/users/OrionTheProgrammer/projects/6) ·
[Cómo contribuir](CONTRIBUTING.md) ·
[Seguridad](SECURITY.md)

![Estado: diseño](https://img.shields.io/badge/estado-dise%C3%B1o-ff5a4e)
![Plataformas](https://img.shields.io/badge/plataformas-Android%20%C2%B7%20iOS%20%C2%B7%20Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-2f343c)
![Tauri 2](https://img.shields.io/badge/Tauri-2-24c8db)
![Svelte 5](https://img.shields.io/badge/Svelte-5-ff3e00)
![Licencia AGPL-3.0](https://img.shields.io/badge/licencia-AGPL--3.0-2f343c)

![Portada de los prototipos de Mizzo](docs/capturas/portada.png)

</div>

## Qué es Mizzo

Mizzo es una app de tareas que se ve y se siente como el mapa de misiones de un juego de mundo abierto. Marcas tu casa como base, anotas lo que tienes que hacer como misiones con su punto en el mapa y las vas cumpliendo para ganar experiencia.

También es colaborativa: te conectas con familia o amigos, les encargas misiones y ellos te las encargan a ti. Cada misión aparece en el mapa con la inicial y el color de la persona involucrada, y al pasar el mouse (o tocarla en el celular) ves de qué se trata.

> **Estado actual:** fase de diseño. Los [prototipos navegables](https://oriontheprogrammer.github.io/mizzo/prototipos/) muestran la dirección visual; la app todavía no tiene código. El avance se sigue en el [tablero](https://github.com/users/OrionTheProgrammer/projects/6).

## Prototipos

| | |
|---|---|
| [![Mapa en estilo moderno](docs/capturas/mapa-moderno.png)](https://oriontheprogrammer.github.io/mizzo/prototipos/mapa.html) | [![Mapa en estilo antiguo](docs/capturas/mapa-antiguo.png)](https://oriontheprogrammer.github.io/mizzo/prototipos/mapa.html#antiguo) |
| **[Mapa de misiones](https://oriontheprogrammer.github.io/mizzo/prototipos/mapa.html)**: lista, filtros por persona, vista previa al pasar el mouse, tarjeta, ruta, cumplir y subir de nivel. | **Estilo antiguo**: el mismo barrio como plano dibujado a mano: casas en tinta, acuarela, cerro a plumilla y sellos de cera como marcadores. |

- **[Marcadores](https://oriontheprogrammer.github.io/mizzo/prototipos/marcadores.html)**: anatomía del pin, sus seis estados y las animaciones.
- **[Pantallas móviles](https://oriontheprogrammer.github.io/mizzo/prototipos/movil.html)**: el mapa dentro de un teléfono, crear una misión y recibir un encargo.

![Pantallas móviles](docs/capturas/movil.png)

El código de los prototipos está en [`docs/prototipos`](docs/prototipos). Son HTML, CSS y JavaScript sin dependencias: se abren directo en el navegador.

## Cómo funciona

| Concepto | Qué es |
|---|---|
| **Base** | Tu casa u otro punto fijo. Es privada: nadie más la ve. |
| **Misión** | Una tarea con título, descripción, punto en el mapa, pasos, fecha límite y recompensa en XP. |
| **Marcador** | El pin de la misión, con la inicial y el color de la otra persona, el ícono del tipo y señales de atraso o de encargo nuevo. |
| **Encargo** | Una misión que le asignas a un contacto. La acepta o la rechaza, y te avisa cuando la cumple. |
| **Contacto** | Alguien con quien te conectaste por código o enlace de invitación. |
| **Grupo** | Un conjunto de contactos con misiones compartidas, por ejemplo "Casa". |
| **Estilo de mapa** | Moderno (mapa urbano de noche, sobrio) o antiguo (mapa dibujado a mano, tinta y acuarela). Cambia toda la interfaz. |

## Funciones

**Primera versión (v0.1)**
- Cuenta, mapa de tu zona y tu base marcada.
- Crear, editar y completar misiones con punto en el mapa y pasos.
- Marcador con inicial y tarjeta de detalle (mouse encima en PC, toque en móvil).
- Experiencia, niveles y la pantalla de misión cumplida.
- Contactos por invitación y encargos con aceptar o rechazar.
- Sincronización entre tus dispositivos.

**Después (v0.2 en adelante)**
- Estilo de mapa antiguo.
- Aviso al pasar cerca de una misión y completado automático al llegar.
- Grupos con misiones compartidas.
- Notificaciones push de encargos.
- Rachas y estadísticas.

El detalle de cada fase está en la [hoja de ruta](docs/hoja-de-ruta.md).

## Privacidad

Mizzo maneja ubicaciones de personas, así que la privacidad es parte del diseño desde el principio:

- **Tu base no sale del dispositivo sin cifrar.** Si se sincroniza, va cifrada de extremo a extremo y el servidor no puede leerla.
- **Un encargo comparte solo lo necesario:** el título, la descripción y el punto de esa misión. Nunca tu base ni tu ubicación actual.
- **No hay ubicación en tiempo real en el servidor**, a menos que la actives de forma explícita.

Las decisiones y amenazas analizadas están en [ADR 0003](docs/decisiones/0003-privacidad-base.md) y en el [modelo de amenazas](docs/seguridad/modelo-amenazas.md).

## Plataformas y tecnología

Android, iOS, Windows, macOS y Linux con un solo código. ChromeOS se cubre con la versión Android.

| Parte | Tecnología | Decisión |
|---|---|---|
| App de escritorio y móvil | [Tauri 2](https://tauri.app) + Rust | [ADR 0001](docs/decisiones/0001-tauri-svelte.md) |
| Interfaz | Svelte 5 + TypeScript | [ADR 0001](docs/decisiones/0001-tauri-svelte.md) |
| Mapa | MapLibre GL JS con datos de OpenStreetMap | [ADR 0002](docs/decisiones/0002-maplibre-osm.md) |
| Datos locales | SQLite | Pendiente (#7) |
| Servidor | Rust (Axum) + PostgreSQL/PostGIS | Pendiente |

```mermaid
flowchart LR
  subgraph Dispositivo
    UI[Interfaz Svelte] --> Core[Núcleo en Rust]
    Core --> DB[(SQLite local)]
    Core --> Cripto[Cifrado de la base]
  end
  Core <-->|misiones y encargos| API[Servidor Axum]
  API --> PG[(PostgreSQL + PostGIS)]
  API --> Push[Notificaciones]
  UI --> Teselas[Teselas del mapa]
```

## Estructura del repositorio

```
.
├── docs/
│   ├── prototipos/      Prototipos navegables (se publican en GitHub Pages)
│   ├── capturas/        Imágenes del README
│   ├── decisiones/      Registro de decisiones técnicas (ADR)
│   ├── seguridad/       Modelo de amenazas
│   ├── vision.md        Conceptos y alcance del producto
│   └── hoja-de-ruta.md  Fases, entregables y criterios de salida
├── .github/             Plantillas de issues y PR, Dependabot
├── CONTRIBUTING.md      Reglas del proyecto
├── SECURITY.md          Política de seguridad
└── CHANGELOG.md
```

El código de la app llegará en la fase de fundaciones ([#1](https://github.com/OrionTheProgrammer/mizzo/issues/1)).

## Cómo se trabaja

Todo queda registrado: cada función, bug, idea o tarea de seguridad parte de un issue y pasa por el [tablero](https://github.com/users/OrionTheProgrammer/projects/6). Las ramas siguen gitflow y los commits usan Conventional Commits. Las reglas completas están en [CONTRIBUTING.md](CONTRIBUTING.md).

Si encuentras una vulnerabilidad, no abras un issue público: repórtala en privado como explica [SECURITY.md](SECURITY.md).

## Licencia

Mizzo es software libre bajo la [GNU Affero General Public License v3.0 o posterior](LICENSE) (AGPL-3.0-or-later).

Puedes usar, estudiar, modificar y compartir el código. Si distribuyes una versión modificada, o la ofreces a otras personas a través de una red (por ejemplo, como servidor), debes publicar su código fuente bajo la misma licencia.
