# Banco de estímulos de FUNCAUDIO

Actualizado: 07/12/2026

El banco reúne en un solo archivo los estímulos de los juegos: etiqueta, emoji, imagen, audio, licencias y estado de revisión. Se introdujo con M-07 y las imágenes, con M-08 y M-08.1 (ver [`modificaciones-accesibles.md`](../modificaciones-accesibles.md)).

## Archivos

| Archivo | Función | ¿Se publica? |
|---|---|---|
| `datos/estimulos.json` | Fuente única y editable del banco | No |
| `public/estimulos-datos.js` | Generado; lo leen los juegos (`window.FUNCAUDIO_ESTIMULOS`) | Sí |
| `public/images/estimulos/` | Imágenes con revisión técnica apta (WebP, 480 px) | Sí |
| `public/creditos.html` | Generado; créditos de las imágenes publicadas | Sí |
| `recursos/estimulos-pendientes/` | Imágenes importadas pendientes de decisión | No |
| `recursos/revision-estimulos/index.html` | Generado; revisión visual de los 90 conceptos | No |
| `recursos/m08-trabajo/` | Consultas, candidatas, selección, decisiones y registro de importación | No |
| `docs/banco-estimulos/inventario-conceptos.csv` | Generado; inventario legible | No |
| `docs/licencias/imagenes-estimulos.csv` | Generado; autoría y licencias de todas las imágenes importadas | No |

`inventario-conceptos.json` es el inventario inicial de `tools/inventario-estimulos.mjs`, anterior al banco. Se conserva como referencia; la fuente vigente es `datos/estimulos.json`.

## Estados

- **Revisión técnica** (la decide quien importa la imagen, tras verla): `apta` (se muestra en los juegos), `pendiente` (hay imagen, pero no se muestra) o `sin-imagen`.
- **Validación clínica** (la decide el equipo de logopedia, CLI-04): `pendiente`, `validada` o `rechazada`. Ninguna herramienta la cambia.

Mientras un concepto no sea `apta`, el juego muestra el emoji de siempre. Si una imagen apta no carga, también vuelve el emoji.

## Añadir o cambiar una imagen

1. **Buscar candidatas** en Wikimedia Commons:
   ```powershell
   node tools/estimulos/commons-buscar.mjs recursos/m08-trabajo/conceptos-bN.json <carpeta-de-trabajo>
   ```
   Genera `candidates.json` y hojas de contactos numeradas. Conviene guardar `candidates.json` en `recursos/m08-trabajo/candidatas-bN.json`.
2. **Revisar las hojas a ojo** y añadir las elegidas a la selección:
   ```powershell
   node recursos/m08-trabajo/pick.mjs <carpeta-de-trabajo> '{"id":[indice,"observación"]}'
   ```
3. **Importar**, con nueva comprobación de la licencia:
   ```powershell
   node tools/estimulos/commons-importar.mjs <seleccion.json> <carpeta-de-importacion>
   ```
4. **Registrar la decisión** en `recursos/m08-trabajo/decisiones-m08.json` (`estado`, `motivo` y, si hace falta, `autor` corregido) e incorporar:
   ```powershell
   node tools/estimulos/incorporar-importacion.mjs <carpeta-de-importacion> recursos/m08-trabajo/decisiones-m08.json
   ```
5. **Validar y regenerar** los derivados y la página de revisión:
   ```powershell
   node tools/estimulos/generar-banco.mjs
   ```
   ```powershell
   node tools/estimulos/revision-html.mjs
   ```
6. **Volver a comprobar las licencias** cuando haga falta (no modifica nada):
   ```powershell
   node tools/estimulos/verificar-licencias.mjs
   ```
7. **Verificar los nueve juegos** con el servidor local en marcha (`npm run serve`):
   ```powershell
   node recursos/m08-trabajo/juegos.cjs (Get-Location).Path online
   ```
   Repetir con `offline` y `fallo`.

## Criterios

- Licencias admitidas: CC0, dominio público, CC BY y CC BY-SA. Se comprueban de nuevo en cada importación.
- Sin personas reconocibles ni marcas destacadas, y con el concepto claro a tamaño de juego.
- En un mismo ejercicio, dos opciones nunca se ven igual (BE-02): `generar-banco.mjs` da error si ocurre.
- La información sobre licencias es técnica y orientativa; la conformidad final corresponde a Funcasor.
