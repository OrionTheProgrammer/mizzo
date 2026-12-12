# 0003. La base y la ubicación del usuario no salen del dispositivo sin cifrar

- Estado: aceptada
- Fecha: 2026-12-12

## Contexto

Marcar la casa en un mapa es información sensible. Una filtración permitiría saber dónde vive alguien.

## Decisión

- La base y el historial de ubicaciones se guardan localmente.
- Si se sincronizan entre dispositivos del mismo usuario, viajan cifrados de extremo a extremo; el servidor no puede leerlos.
- Un encargo solo comparte el punto de esa misión.
- No se guarda ubicación en tiempo real en el servidor.

## Consecuencias

- Hay que diseñar el manejo de claves por usuario y la recuperación si pierde todos sus dispositivos.
- Funciones como "misiones cerca de mi base" se calculan en el dispositivo.
