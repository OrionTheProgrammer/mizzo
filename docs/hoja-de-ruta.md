# Hoja de ruta

Cada fase es un milestone en GitHub y cada entregable es un issue en el [tablero](https://github.com/users/OrionTheProgrammer/projects/6). Una fase termina cuando se cumplen sus criterios de salida, no por fecha.

```mermaid
flowchart LR
  F0[v0.0 Fundaciones] --> F1[v0.1 MVP] --> F2[v0.2 Mundo vivo] --> F3[v1.0 Lanzamiento]
```

## v0.0 Fundaciones

Dejar listo el terreno y despejar los riesgos técnicos antes de construir funciones.

| Entregable | Issue |
|---|---|
| README, hoja de ruta y prototipos visuales | #26, #27 |
| Identidad visual: colores, tipografía e ícono | #25 |
| App base con Tauri 2 + Svelte 5 en escritorio y Android | #1 |
| CI: compilación, lint y pruebas en cada PR | #2 |
| Auditoría de dependencias en la CI | #3 |
| Prueba de concepto: MapLibre en Android | #4 |
| Prueba de concepto: push y ubicación en segundo plano | #5 |
| Proveedor de teselas del mapa | #6 |
| Esquema de datos compartido | #7 |
| Diseño del cifrado de la base | #8 |
| Licencia | #24 |

**Criterios de salida**
- La app vacía compila e instala en Linux, Windows y Android desde la CI.
- El mapa corre fluido en un celular de gama baja (medido y anotado).
- Hay un ADR para teselas, push/ubicación y cifrado.
- La licencia está elegida.

## v0.1 MVP

Lo mínimo para usar Mizzo de verdad con la familia.

| Entregable | Issue |
|---|---|
| Cuentas y sesión segura | #9 |
| Mapa de la zona del usuario | #10 |
| Marcar y editar la base | #11 |
| Crear, editar y completar misiones | #12 |
| Marcador con inicial y tarjeta de detalle | #13 |
| Misión cumplida, XP y niveles | #14 |
| Contactos por invitación | #15 |
| Encargos | #16 |
| Sincronización entre dispositivos | #17 |
| Sin coordenadas en logs | #23 |

**Criterios de salida**
- Dos personas pueden conectarse, encargarse misiones y cumplirlas desde el celular y el PC.
- La base nunca viaja sin cifrar (verificado con una prueba).
- Funciona sin conexión y sincroniza al volver.
- Las amenazas A1, A3, A4, A5, A8 y A9 del modelo de amenazas están mitigadas.

## v0.2 Mundo vivo

Lo que hace que Mizzo se sienta como un juego y no solo como una lista.

| Entregable | Issue |
|---|---|
| Estilo de mapa antiguo | #18 |
| Geocercas: aviso al pasar cerca y completar al llegar | #19 |
| Grupos con misiones compartidas | #20 |
| Notificaciones push de encargos | #21 |
| Rachas y estadísticas | #22 |

**Criterios de salida**
- Se puede cambiar de estilo sin reiniciar la app.
- Las geocercas funcionan con la app cerrada en Android, sin gastar más batería de la medida en la prueba de concepto.

## v1.0 Lanzamiento

Publicar en las tiendas.

- Beta cerrada con familia y amigos, con un canal para reportar bugs.
- Revisión de seguridad completa contra el modelo de amenazas.
- Accesibilidad: lectores de pantalla, contraste y tamaños de texto.
- Política de privacidad y ficha en Google Play; luego App Store.
- Instaladores firmados para Windows, macOS y Linux.

## Ideas para después

Se anotan como issues con la etiqueta `idea` y se evalúan al cerrar cada fase.

- Misiones recurrentes (sacar la basura cada martes).
- Cadenas de misiones: una se desbloquea al cumplir otra.
- Recompensas acordadas en familia (por ejemplo, 500 XP valen una salida).
- Widgets para la pantalla de inicio del celular.
- Más estilos de mapa.
