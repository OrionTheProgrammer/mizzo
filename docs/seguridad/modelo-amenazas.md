# Modelo de amenazas

Documento vivo. Se actualiza en cada PR que toque ubicación, cuentas, colaboración o permisos.

## Datos que protegemos

| Dato | Sensibilidad | Dónde vive |
|---|---|---|
| Ubicación de la base | Alta | Dispositivo; servidor solo cifrado E2E |
| Ubicación actual | Alta | Solo dispositivo |
| Puntos de misiones | Media | Servidor, visible solo para participantes |
| Contactos y grupos | Media | Servidor |
| Credenciales | Alta | Servidor (hash), dispositivo (almacén seguro del SO) |

## Amenazas y mitigaciones

| # | Amenaza | Mitigación | Estado |
|---|---|---|---|
| A1 | Filtración de la base de datos del servidor revela dónde vive la gente | Base cifrada E2E (ADR 0003) | Diseñado |
| A2 | Un contacto deduce la base de otro a partir de los puntos de misiones | Advertir al crear misiones cerca de la base; no mostrar historial ajeno | Pendiente |
| A3 | Alguien agrega a una persona sin su permiso y le envía encargos | Contactos solo por invitación aceptada; bloquear y reportar | Pendiente |
| A4 | Robo de sesión o token | Tokens de corta duración, refresh rotativo, almacén seguro del SO | Pendiente |
| A5 | Fuerza bruta en el inicio de sesión | Límite de intentos y retardo progresivo | Pendiente |
| A6 | Dependencia comprometida | Dependabot, `cargo audit`, `pnpm audit`, lockfiles | Pendiente |
| A7 | Secretos subidos al repo | Escaneo de secretos de GitHub con protección al hacer push | Pendiente |
| A8 | Acceso a misiones ajenas cambiando un ID en la API | Autorización por recurso en cada endpoint, pruebas específicas | Pendiente |
| A9 | Ubicación expuesta en logs o reportes de error | Prohibido registrar coordenadas en logs | Pendiente |
