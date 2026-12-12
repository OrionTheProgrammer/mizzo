# 0002. MapLibre GL JS con datos de OpenStreetMap

- Estado: aceptada
- Fecha: 2026-12-12

## Contexto

El mapa es el centro de la app y necesita estilos totalmente personalizados (moderno y mapa antiguo) sin costos por uso que crezcan con los usuarios.

## Decisión

MapLibre GL JS (WebGL) con teselas vectoriales de OpenStreetMap. Cada estilo de mapa es un archivo JSON de estilo más sus texturas y tipografías.

## Alternativas descartadas

- **Google Maps / Mapbox**: cobro por uso, licencias restrictivas y menos control sobre el estilo.
- **Leaflet**: teselas raster, difícil lograr un estilo propio fluido.

## Consecuencias

- Hay que elegir proveedor de teselas (propio con PMTiles o un servicio gratuito/pagado). Se decide en otro ADR.
- Hay que respetar la atribución de OpenStreetMap.
