# Seguridad

Mizzo maneja ubicaciones de personas, así que la seguridad y la privacidad son requisitos, no extras.

## Reportar una vulnerabilidad

No abras un issue público. Usa el **reporte privado de vulnerabilidades** de GitHub: pestaña *Security* → *Report a vulnerability*.

Se responde dentro de 7 días. Cuando haya corrección, se publica un aviso de seguridad con crédito para quien lo reportó (si lo desea).

## Versiones con soporte

| Versión | Soporte |
|---|---|
| Aún no hay versiones publicadas | — |

## Principios

1. **Privacidad desde el diseño.** La ubicación de la base y el historial de ubicaciones se guardan en el dispositivo. Si se sincronizan, van cifrados de extremo a extremo.
2. **Mínimo dato compartido.** Al asignar una misión a otra persona solo se envía lo que la misión necesita: título, descripción y su punto. Nunca la base ni la ubicación actual.
3. **Ubicación en tiempo real desactivada por defecto.** Solo se activa con permiso explícito y se puede revocar.
4. **Sin secretos en el repositorio.** Claves y tokens van en variables de entorno o en el gestor de secretos de la CI.
5. **Dependencias auditadas.** Dependabot, `cargo audit` y `pnpm audit` en la CI.

El análisis completo está en [docs/seguridad/modelo-amenazas.md](docs/seguridad/modelo-amenazas.md).
