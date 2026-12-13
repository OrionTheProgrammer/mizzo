# 0004. Licencia AGPL-3.0-or-later

- Estado: aceptada
- Fecha: 2026-12-12

## Contexto

El repositorio es público y Mizzo tendrá una app y un servidor de sincronización. Hacía falta elegir una licencia antes de recibir contribuciones, porque cambiarla después requiere el permiso de cada persona que haya aportado código.

Opciones consideradas:

- **MIT + Apache-2.0**: muy permisiva; cualquiera puede cerrar una copia y venderla sin devolver cambios.
- **GPL-3.0**: protege la app distribuida, pero no obliga a publicar cambios de un servidor que solo se ofrece por red.
- **PolyForm Noncommercial**: código visible sin uso comercial ajeno, pero no es software libre y aleja contribuciones.
- **AGPL-3.0**: libre, y también cubre el uso por red.

## Decisión

Mizzo se publica bajo la GNU Affero General Public License v3.0 o posterior (`AGPL-3.0-or-later`). El texto completo está en `LICENSE`. Las contribuciones entran bajo la misma licencia (indicado en `CONTRIBUTING.md`).

## Consecuencias

- Quien modifique Mizzo y lo distribuya, o lo ofrezca como servicio, debe publicar su código bajo AGPL.
- Las dependencias deben ser compatibles con AGPL; la auditoría de dependencias (#3) revisará también las licencias.
- Si en el futuro se quiere ofrecer otra licencia (por ejemplo, comercial) a terceros, hará falta un acuerdo con quienes hayan contribuido. Se puede evaluar un acuerdo de contribución (CLA) antes de aceptar aportes externos.
- Los archivos de código llevarán la etiqueta `SPDX-License-Identifier: AGPL-3.0-or-later` cuando exista la app base (#1).
