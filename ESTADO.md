# Estado del proyecto FUNCAUDIO

Actualizado: 21/12/2026
Fase: **versión experimental en desarrollo**. M-01 a M-10 se integraron mediante el PR 6. M-11 a M-16 y el favicon del [PR 7](https://github.com/Edgarsko16/FuncaLogopedia/pull/7), aprobados el 11/12/2026, se fusionaron en `main` el 21/12/2026 (commit `fb6e209`) y están **publicados y verificados en producción** (ver [Producción](#producción-verificado-el-21122026)). La auditoría WCAG 2.2 AA, la validación con NVDA, la validación clínica y la comprobación acústica en el equipo de la sesión siguen abiertas.

M-12 quedó registrada en `fcb4ff7`, base de la [segunda pasada local WCAG](docs/seguimiento-wcag22.md#segunda-pasada-local-11122026-fcb4ff7). Se confirmó el comportamiento de los temporizadores (FUN-A11Y-08) y se detectó desbordamiento al ampliar el espaciado a 320 px (FUN-A11Y-10). Pendientes la revisión visual completa, el contraste nativo de Windows y NVDA. Las propuestas requieren aprobación antes de implementarse.

M-13 (espaciado y foco) y M-14 (avance y ocultación configurables) recibieron aprobación técnica el 11/12/2026. El avance manual es el predeterminado. Memory conserva el tiempo original como opción inicial. El 11/12/2026 producción aún no mostraba los ajustes de M-14; el 21/12/2026 servía `7c8b169` (M-14) y, tras fusionar el PR 7, sirve `main` (`fb6e209`) con M-11 a M-16. Véanse la [verificación local](docs/seguimiento-wcag22.md#verificación-local-de-m-13-y-m-14) y el [protocolo de pruebas en Windows](docs/protocolo-nvda-alto-contraste.md).

M-15 incorpora precarga progresiva silenciosa, activación por gesto y reintentos sin puntuación. M-16 conserva las voces del dispositivo con preferencia por Helena, Laura y Pablo. Piper y Kokoro quedan como archivo del [piloto interno](recursos/m16-trabajo/README.md). El favicon usa la «F» de la cabecera. La causa del incidente del 10/12/2026 sigue abierta. El formulario continúa retirado y se mantiene el aviso experimental.

## Enfoque de desarrollo (decidido el 10/12/2026)

FUNCAUDIO es un proyecto experimental que el responsable desarrolla personalmente y usa como herramienta de apoyo en sus sesiones de logopedia. Cuando sea suficientemente maduro, se presentará oficialmente a Funcasor para su valoración.

- **Los requisitos de una publicación institucional definitiva no bloquean** el desarrollo ni la publicación de mejoras experimentales. Se mantienen documentados (legales, clínicos y de accesibilidad) y **no se dan por resueltos**.
- **La web se identifica como versión experimental en desarrollo**, de forma discreta (etiqueta junto al catálogo de juegos y nota en el bloque de autoría del pie), sin presentarse como una plataforma oficialmente aprobada por Funcasor.
- **No se recogen datos personales:** el formulario de cita está desactivado (M-10) y su código se conserva en `recursos/formulario-cita/`. Se mantienen los datos de contacto institucionales confirmados (`e8b7750`, 01/11/2026).
- **Ciclo ágil:** cada mejora es una modificación independiente (`M-XX`) con pruebas, documentación, commit propio y publicación de una versión estable. No se toca la lógica clínica sin decisión del equipo de logopedia.
- **Abordaje progresivo:** auditoría WCAG 2.2 AA completa (con NVDA), validación clínica (CLI-04) y requisitos de publicación institucional (LEG-01, LEG-02).

### Ciclo de cada versión

1. Rama `integracion-local-remoto` actualizada y sin cambios pendientes.
2. Cambio acotado, sin tocar la lógica clínica salvo decisión expresa.
3. Pruebas: `recursos/m08-trabajo/juegos.cjs` (tres modos), `recursos/m09-trabajo/imagenes.cjs`, `accesibilidad.cjs`, `cabecera.cjs` y capturas si cambia el diseño.
4. Documentación: registro `M-XX` en `docs/modificaciones-accesibles.md`, `ESTADO.md` y, si procede, `docs/seguimiento-wcag22.md`.
5. Commit propio y push; verificación de la preview con `recursos/m09-trabajo/verificar-preview.sh`.
6. Publicación en producción solo con la aprobación del responsable, y verificación del despliegue.

## Resumen

FUNCAUDIO es la web estática del Servicio de Logopedia de Funcasor, en versión experimental. Incluye información por islas, los datos de contacto y nueve ejercicios de entrenamiento auditivo. El formulario de solicitud de cita está desactivado temporalmente (M-10).

Ya están aplicadas las modificaciones M-01 a M-05:

- la corrección del error del formulario;
- el servidor local y la configuración de la vista previa;
- las herramientas de auditoría;
- la reorganización de la documentación;
- la publicación exclusiva de `public/`.

M-06 (independencia de conexión para los audios) está aplicada y verificada en local (commit `5563eb5`). El estudio inicial del banco unificado de estímulos está en [`docs/estudio-banco-estimulos.md`](docs/estudio-banco-estimulos.md), y la propuesta de implementación de M-07 y M-08 en [`docs/propuesta-m07-m08.md`](docs/propuesta-m07-m08.md).

La web funciona con la nueva estructura en local y en la preview de Netlify. Antes de publicar falta, sobre todo, la información de privacidad del formulario (LEG-01).

## Estructura del repositorio

| Ruta | Contenido | ¿Se publica? |
|---|---|---|
| `public/` | Web: `index.html`, `styles.css`, `script.js`, `nav.js` (cabecera, M-09.1), `images/`, `sounds/`, `robots.txt`, `sitemap.xml` | Sí, es lo único que publica Netlify |
| `docs/` | Seguimiento WCAG, registro de modificaciones, licencias y documentación histórica | No |
| `recursos/imagenes-sin-uso/` | `islas-canarias.png` e `islas-canarias-source.png`, conservadas sin publicar | No |
| `public/images/estimulos/`, `public/creditos.html` | 65 imágenes de estímulos (WebP) y su página de créditos (M-08 y M-08.1) | Sí |
| `public/fonts/` | Plus Jakarta Sans y Public Sans (WOFF2, OFL 1.1) con sus licencias (M-09) | Sí |
| `datos/estimulos.json` | Banco unificado de estímulos, fuente única (M-07) | No |
| `recursos/revision-estimulos/` | Página interna de revisión visual de los 90 conceptos (M-08) | No |
| `recursos/estimulos-pendientes/` | 4 imágenes importadas pendientes de decisión (bata, gasa, palo y pata) | No |
| `recursos/m08-trabajo/` | Consultas, candidatas, selección, decisiones y registro de importación de M-08 y M-08.1 | No |
| `recursos/formulario-cita/` | Formulario de cita desactivado (HTML, copia de la validación, instrucciones para recuperarlo) y pruebas de M-10 | No |
| `recursos/m09-trabajo/` | Scripts de pruebas, resultados y comparativa de M-09. Las capturas no se versionan (`.gitignore`) | No |
| `recursos/muestra-estimulos/` | Muestra inicial de 12 imágenes (02/12/2026), conservada como referencia | No |
| `tools/estimulos/` | Búsqueda e importación de imágenes de Wikimedia Commons, con verificación de licencia (metodología de EnLogopedia) | No |
| `tools/serve.mjs` | Servidor estático local | No |
| `netlify.toml` | Configuración de despliegue (`publish = "public"`) | No |
| `package.json`, `package-lock.json` | Herramientas de desarrollo y auditoría | No |
| `.claude/launch.json` | Vista previa en Claude Code | No |
| `ESTADO.md` | Este documento | No |

## Repositorio

| Elemento | Estado |
|---|---|
| Rama de trabajo | `integracion-local-remoto` |
| Pull requests | PR 6 integrado. PR 7 integrado el 21/12/2026 (fusión `fb6e209`, punta `657a35f`) y publicado en producción. LEG-01 sigue abierto para una eventual recuperación del formulario. |
| Producción | `main` en `fb6e209`, verificado el 21/12/2026 en https://funcasor-logopedia.netlify.app. |
| Cambios M-01 a M-05 | Commit `43cd87f`, subido a `origin/integracion-local-remoto` el 02/12/2026. |
| Resultados de la preview | Commit `a1441b1` (documentación), subido el 02/12/2026. Netlify: «Deploy Preview ready!» y tres comprobaciones neutrales. |
| M-06 y estudio de estímulos | Commit `5563eb5`, subido el 02/12/2026. |
| M-07 y trabajo de M-08 del 02/12/2026 | Commit `54fe943`, subido el 06/12/2026. |
| M-08 completa | Aprobada el 06/12/2026. Commit independiente `e7fd9d9`, subido a `origin/integracion-local-remoto`. Netlify: despliegue `6b15ee5eb739abbe7ec532fc`, «Deploy Preview ready!», verificado el 06/12/2026 (ver M-08). |
| M-10 | Versión experimental: formulario desactivado y avisos. Ver la sección M-10. |
| M-11 | FUN-A11Y-07 resuelta técnicamente: los nombres accesibles de Ling y «Borrar último» contienen el texto visible. Commit `b57a1b8`, subido el 11/12/2026; falta la validación final con NVDA. |
| M-12 | FUN-A11Y-09 resuelta: la página de créditos ya no declara como ingleses nombres de archivo de otros idiomas. Generador corregido y pruebas locales superadas. |
| M-09.1 | Aprobada y cerrada técnicamente el 10/12/2026. Commit `4507d36`, más la documentación, subidos a `origin/integracion-local-remoto`. Netlify: despliegue `6b1aac133b34779cbffa5adb`, «Deploy Preview ready!», verificado el 10/12/2026. |
| M-08.1 y M-09 | Aprobadas el 07/12/2026. Commits independientes `3652e3d` (M-08.1) y `aae6cf0` (M-09), más la documentación, subidos a `origin/integracion-local-remoto`. Netlify: despliegue `6b169ce35e357604fdc9df2c`, «Deploy Preview ready!», verificado el 07/12/2026. |
| `main` local | Desfasado respecto a `origin/main`. No se usa. |
| `Pruebas-Integracion` | Rama de respaldo de otro equipo; no existe en este. |

## Entorno local

Requisitos: Node 20 o superior. Se ha probado con Node 22.17.0 y npm 11.4.2.

```powershell
npm install
npm run serve
```

La web se sirve desde `public/` en `http://127.0.0.1:5173/`, igual que la publicará Netlify. El servidor, `tools/serve.mjs`, no tiene dependencias y solo escucha en `127.0.0.1`. Solo acepta GET y HEAD y no sirve archivos fuera de `public/`. La vista previa de Claude Code usa la misma configuración, `funcaudio-local`.

## Herramientas de auditoría

Instaladas como dependencias de desarrollo, con versión exacta:

| Paquete | Versión |
|---|---|
| `axe-core` | 4.14.1 |
| `@axe-core/playwright` | 4.14.1 |
| `playwright` | 1.65.2 |
| `html_codesniffer` | 2.5.1 |

Playwright usa el Chrome instalado (`channel: "chrome"`); no se han descargado navegadores propios.

## Funcionamiento verificado tras M-05 (02/12/2026)

| Juego | Audio | Respuestas | Feedback | Repetir | Reiniciar | Puntuación |
|---|---|---|---|---|---|---|
| Detección | Tono o silencio, según la ronda | Sí | Sí | Sí | Sí | No tiene |
| Discriminación | Dos tonos | Sí | Sí | Sí | Sí | No tiene |
| Identificación | Voz sintética | Sí | Sí | Sí | Sí | No tiene |
| Reconocimiento | Archivo local de `public/sounds/` | Sí | Sí | Sí | Sí | No tiene |
| Comprensión | Voz sintética | Sí | Sí | Sí | Sí | No tiene |
| Sonidos de Ling | Sonido sintetizado | Sí | Sí | Sí | Sí | Sí |
| Pares mínimos | Voz sintética | Sí | Sí | Sí | Sí | Sí |
| Memoria auditiva | Secuencia de archivos locales | Sí, con borrar último y confirmar | Sí | Sí | Sí | Sí, con racha y nivel |
| Memory | Voz al girar | Sí | Sí | No aplica | «Nueva partida» | Sí, parejas y movimientos |

Además:

- Los 12 sonidos se sirven y se decodifican correctamente.
- Al cambiar de juego, el audio en curso se detiene.
- La línea de tiempo y el selector de juegos se mantienen sincronizados.
- El ruido de fondo funciona.
- No hay errores en la consola.

**Recursos y metadatos.** Las 3 imágenes usadas se cargan y se pintan; el favicon responde 200. El título, `description`, Open Graph y Twitter están completos y `og:image` mantiene su URL absoluta. El JSON-LD es válido (3 entidades), los enlaces internos tienen destino y no hay peticiones fallidas.

**Formulario.** La validación bloquea el envío incompleto o no válido, lleva el foco al primer error y muestra el mensaje del campo de contacto (M-01). Los atributos de Netlify Forms (`data-netlify`, honeypot y `form-name`) se mantienen. No se ha hecho ningún envío real.

**Exposición.** Con el servidor local sirviendo `public/`, devuelven 404:

- `docs/`, `ESTADO.md` y `tools/`;
- `package.json` y `package-lock.json`;
- `netlify.toml`, `.claude/`, `.gitignore`, `.git/` y `node_modules/`;
- `recursos/` y las imágenes no usadas.

Los intentos de salir de la carpeta con `../` también fallan (404/403).

## Verificación en la preview de Netlify (02/12/2026)

Preview del PR 6, commit `43cd87f`: https://deploy-preview-6--funcasor-logopedia.netlify.app

- Juegos y recursos: los nueve juegos, las 3 imágenes y los 12 sonidos funcionan igual que en local.
- Formulario: la validación funciona; se interceptó el envío, así que no se hizo ningún envío real. Netlify sirve el formulario ya procesado por su detección (sin `data-netlify`, con `form-name` y `bot-field`); falta el envío de prueba (TEC-03).
- Exposición: todas las rutas internas devuelven 404 (TEC-01 resuelta).
- Consola y red: sin errores ni peticiones fallidas. La barra de Netlify inyectada en la preview es la única petición externa.
- PR 6: estado combinado correcto, tres comprobaciones neutrales de Netlify (sin reglas de redirección ni cabeceras) y sin conflictos.

El detalle está en M-05, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md).

## Producción (verificado el 21/12/2026)

**Commit publicado:** `fb6e209` (fusión del PR 7 en `main`; contenido de `public/` idéntico a `657a35f`). https://funcasor-logopedia.netlify.app

**Antes de fusionar.** Producción servía `7c8b169` (M-14): `script.js` de M-14, `styles.css` de M-13 e `index.html` idéntico salvo lo que añade Netlify. Tenía M-11 a M-14 y ningún formulario, pero no M-15, M-16 ni el favicon (seguía `images/funcasor.png`). Ese commit no estaba en `main`, así que llegó a producción por otra vía (despliegue de rama o publicado a mano); queda por confirmar en el panel (TEC-09).

**Pruebas previas a la fusión**, contra la preview del PR 7 (`657a35f`, https://deploy-preview-7--funcasor-logopedia.netlify.app): PR sin conflictos y «Deploy Preview ready!»; `juegos.cjs` en los modos `online`, `offline` y `fallo`, y `precarga-audio.cjs`, `audio-fiabilidad.cjs` y `temporizacion.cjs`, correctos.

**Despliegue.** El PR 7 se marcó como listo y se fusionó con commit de fusión el 21/12/2026. Netlify publicó `main` automáticamente en unos 20 s; no hizo falta tocar el panel.

**Verificación en producción:**

- **Archivos:** 93 de los 95 archivos de `public/` son idénticos byte a byte a `main`; `index.html` y `creditos.html` solo difieren por las URL limpias de Netlify (`/creditos`, `/#juegos`) y su comentario. `ESTADO.md`, `docs/`, `recursos/`, `datos/estimulos.json` y `sounds/README.md` devuelven 404.
- **Nueve juegos** (`juegos.cjs`): correctos en los modos `online`, `offline` y `fallo`, sin imágenes rotas ni peticiones externas. En `fallo`, los únicos 15 errores de consola son los sonidos forzados a fallar: los juegos afectados bloquean la respuesta con aviso, sin sustituir el sonido, y el audio se recupera al restaurarlo.
- **65 imágenes** (`imagenes.cjs` con la URL de producción): 65 de 65 cargadas, CLS 0 y emoji de respaldo si fallan.
- **M-14** (`temporizacion.cjs` y navegador): avance entre ejercicios (manual, 2,2, 5 y 10 s) y ocultación de cartas de Memory (tiempo original, 3, 5, 10 s y manual); temporizadores, puntuación, bloqueo de cartas, foco y espaciado correctos.
- **M-15** (`precarga-audio.cjs`, `audio-fiabilidad.cjs` y navegador): precarga lenta simulada, decodificación fallida y recuperación, uso sin red, recarga, suspensión y reintento de Memory correctos; 12 sonidos en caché. En el navegador, «Probar sonido» y «Probar voz» completan la prueba y el estado indica «Recursos de audio preparados».
- **M-16** (navegador): selector «Voz en español» con «Automática · priorizar voz local», Helena, Laura y Pablo (locales en el equipo de la sesión); velocidad de habla de 0,5 a 1,2 (0,82 por defecto); cambio de voz a Laura y prueba de voz correctos. La comprobación acústica real sigue pendiente.
- **Favicon:** `images/favicon-funcasor-f.svg`, 200, `image/svg+xml`.
- **Formulario de cita:** ausente. Ningún `<form>`, ningún atributo de Netlify Forms y ningún campo fuera de los juegos. No se hizo ningún envío.
- **Consola:** sin errores.

No se cambió la lógica clínica.

## Producción (comprobado el 10/12/2026; histórico)

Superado por la verificación del 21/12/2026. Se conserva el hallazgo original:

**Hallazgo.** La web de producción (https://funcasor-logopedia.netlify.app) **no sirve `main`**: su `styles.css` y su `script.js` coinciden con el commit `e7fd9d9` (M-08) de `integracion-local-remoto`. Por tanto, **producción tiene hoy el formulario «solicitud-cita» activo con Netlify Forms**, sin la información de privacidad de LEG-01. No se sabe cómo llegó ese despliegue a producción (por ejemplo, publicando a mano un despliegue de la preview en el panel de Netlify, o un cambio de la rama de producción); hay que revisarlo en el panel (TEC-09).

Además, GitHub Pages publica `main` (último despliegue, `1b9053e`, del 09/11/2026), que no tiene formulario.

**Qué hacer en el panel de Netlify** (lo hace el responsable; no se ha tocado nada):

1. *Deploys*: comprobar qué despliegue está publicado y la rama de producción (debe ser `main`), y si está activada la publicación automática.
2. *Forms*: comprobar si hay envíos de «solicitud-cita». Si los hay, contienen datos personales: decidir con Funcasor cómo atenderlos y si se exportan o eliminan (es una decisión con implicaciones de protección de datos).
3. *Forms*: desactivar la detección de formularios mientras el formulario siga retirado.

## Impacto de fusionar el PR 6 (comprobado el 02/12/2026; histórico)

Superado por M-10: el PR 6 ya no lleva el formulario activo. Se conserva el análisis original:

La web de producción (https://funcasor-logopedia.netlify.app) se publica desde `main` y hoy **no tiene formulario**: sus secciones son inicio, islas, rehabilitación y juegos, y `main` no contiene ningún `<form>`. El PR 6 añade el formulario «solicitud-cita», con Netlify Forms y una casilla que remite a un uso de datos sin información de privacidad.

Por tanto, fusionar el PR 6 desplegaría en público, por primera vez, un formulario activo que recoge datos personales sin la información de LEG-01. **No se fusiona** hasta que Funcasor aporte esa información, o hasta que se decida publicar sin el formulario.

Producción mantenía además un problema que el PR 6 corrige: `sounds/README.md` respondía 200. El 10/12/2026 ya devuelve 404, porque producción sirve `e7fd9d9`.

## M-06 · Audios sin depender de la conexión (02/12/2026)

Antes de aplicarla se comprobaron los nueve juegos en local con Playwright: todos funcionaban, sin errores. Después:

- Los sonidos cotidianos se cargan siempre de `sounds/`, con o sin conexión.
- Si un archivo falla, se avisa y la ronda no cuenta; ya no se sustituye en silencio por un sonido sintético.
- Los nueve juegos funcionan con conexión y sin ella, y el reintento recupera el audio.

El detalle está en M-06, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md). Queda abierta TEC-07: las voces sintéticas que funcionan en red podrían no oírse sin conexión.

**TEC-08 (resuelta el 02/12/2026).** El primer despliegue de `5563eb5` (6b0fff4b) servía el `script.js` anterior. Netlify indicó «All files already uploaded by a previous deploy with the same commits», y el registro mostraba una compilación con caché y la referencia `pull/6/head` sin actualizar. Con «Retry without cache with latest branch commit», el despliegue 6b1004d6 sirve el `script.js` de M-06: 114.354 bytes, idéntico al del commit, con `AudioLoadError` y sin `navigator.onLine`. Si se repite, reintentar sin caché y comparar el tamaño del archivo servido con `git cat-file -s <commit>:public/script.js`.

## Banco de estímulos: propuesta M-07 y M-08 (02/12/2026)

- **Inventario:** 90 conceptos (84 estímulos y 6 apoyos de Ling), con los juegos que usa cada uno, la imagen necesaria y los hallazgos BE-01 a BE-14. Está en `docs/banco-estimulos/`.
- **M-07:** banco único en `datos/estimulos.json`, que genera `public/estimulos-datos.js`, y un adaptador que devuelve los mismos datos que hoy. La primera entrega no cambia nada visible.
- **M-08:** imágenes de Wikimedia Commons con licencias CC0, dominio público, CC BY y CC BY-SA, que se vuelven a verificar al importar; WebP de 480 px, guardadas en local, con registro de autoría y validación clínica previa. Se pueden reutilizar 25 fotos ya verificadas en EnLogopedia.
- **Muestra:** 12 imágenes (288 KB) y una maqueta de integración en Identificación, Pares mínimos y Memory. Para verla: `node tools/serve.mjs . 5174` y abrir `http://127.0.0.1:5174/recursos/muestra-estimulos/`.

No se ha cambiado la lógica clínica, los niveles ni las puntuaciones, y la web publicada no usa todavía ninguna imagen nueva.

## M-08 · Imágenes en los juegos (cerrada técnicamente el 06/12/2026)

Se retomó desde el punto de parada del 02/12/2026. El material de `recursos/m08-trabajo/` llegó con el commit `54fe943`, y el registro de EnLogopedia se leyó de su repositorio privado en GitHub, porque la copia local no estaba en este equipo. El detalle está en M-07 y M-08, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md); el procedimiento, en [`docs/banco-estimulos/README.md`](docs/banco-estimulos/README.md).

- **Búsqueda terminada:** se completaron las tandas 3 y 4 y se añadió una tanda 5 con los conceptos sin candidata, incluido «pájaro» en singular, que no se había buscado.
- **Imágenes:** 69 importadas (25 de EnLogopedia), todas con la licencia comprobada de nuevo en Commons. Están en WebP de 480 px y la autoría se ha revisado; se corrigieron 11 autorías mal recogidas de Commons.
- **Revisión técnica:**
  - 60 aptas, que se muestran en los juegos (1.364 KB en total, 23 KB de media);
  - 9 pendientes, que siguen con el emoji y no se publican: manzana, agua, bata, carta, copa, palo, pata, pila y gasa;
  - 21 sin imagen: los 16 conceptos pendientes de revisión clínica y 5 sin candidata válida (cana, codo, lata, pelo y velo).
- **Validación clínica:** ninguna imagen está validada. La decide el equipo de logopedia (CLI-04).
- **Integración:** en los seis puntos de pintado. La imagen es decorativa (`alt` vacío) dentro del botón, se muestra entera sobre fondo blanco y, si no carga, vuelve el emoji. Los iconos decorativos se mantienen.
- **Créditos:** `public/creditos.html`, con 52 imágenes de atribución obligatoria y 8 de dominio público o CC0, enlazada desde el pie.
- **Revisión visual:** `recursos/revision-estimulos/`. Para verla: `node tools/serve.mjs . 5174` y abrir `http://127.0.0.1:5174/recursos/revision-estimulos/`.
- **Verificación de cierre:**
  - los nueve juegos funcionan con conexión, sin conexión y con fallo de audio, sin errores, sin peticiones externas y sin imágenes rotas;
  - las 60 imágenes se cargan sin conexión desde el servidor local;
  - si fallan todas, vuelve el emoji en cada juego;
  - no hay saltos de diseño (CLS 0);
  - las 69 licencias coinciden con Commons;
  - los créditos tienen las 60 filas con su autoría y licencia;
  - las 26 estructuras de datos de los juegos (ejercicios, niveles, respuestas y puntuaciones) son idénticas a las de `54fe943`;
  - las capturas antes y después, a 1280 y 390 px, no muestran regresiones; se corrigió la alineación de las etiquetas en Ling;
  - `recursos/`, `datos/`, `docs/` y `tools/` no se publican (404).
- **Preview de Netlify (commit `e7fd9d9`, despliegue `6b15ee5eb739abbe7ec532fc`):** https://deploy-preview-6--funcasor-logopedia.netlify.app
  - 65 de 66 archivos servidos son idénticos byte a byte a los del commit: `styles.css`, `script.js`, `estimulos-datos.js`, `robots.txt`, `sitemap.xml` y las 60 imágenes. No se repite TEC-08;
  - `creditos.html` solo cambia por las URL limpias de Netlify (`/#juegos`); el enlace del pie se sirve como `/creditos` y responde 200;
  - las rutas internas (`recursos/`, `datos/`, `docs/`, `tools/`, `ESTADO.md`, imágenes pendientes) devuelven 404;
  - la batería de los nueve juegos contra la preview pasa con conexión, sin conexión y con fallo de audio, sin imágenes rotas ni errores salvo los dos sonidos forzados a fallar. Las únicas peticiones externas son las de la barra que Netlify inyecta en las previews.
- **Corrección de herramientas:** `pick.mjs` fallaba con rutas con espacios y podía vaciar la selección. `commons-lib.mjs` recogía mal la autoría.

### Punto de partida para M-09

Histórico: M-09 se aplicó en local el 07/12/2026 (ver la sección siguiente). Se conserva este punto de partida como referencia.

- **Alcance:**
  - tarjetas de los juegos, tipografía, jerarquía visual, botones, espacios y presentación de las fotografías;
  - navegación, feedback y microinteracciones;
  - escritorio, tableta y móvil.
- **Referencias:** motionsites.ai, cta.gallery, fontshare.com, footer.design, studio.motionsites.ai y 60fps.design.
- **Condiciones:**
  - HTML, CSS y JavaScript nativos, sin frameworks;
  - WCAG 2.2 AA: foco visible, teclado, contraste y `prefers-reduced-motion`;
  - sin animaciones que distraigan durante los ejercicios auditivos;
  - sin cambios en la lógica, los niveles ni las puntuaciones.
- **Base técnica:**
  - Los estilos están en `public/styles.css`, con sus variables en `:root`.
  - Las imágenes de los estímulos usan `.stimulus-image` y la variable `--stimulus-size` en cada contenedor (`.target-symbol`, `.minimal-pair-symbol`, `.auditory-memory-symbol`, `.ling-symbol` y `.memory-card-symbol`).
  - El pintado está en las 7 funciones de `public/script.js` que llaman a `stimulusMedia`.
- **Verificación:**
  - la batería `recursos/m08-trabajo/juegos.cjs` en sus tres modos, después de cada cambio;
  - capturas comparativas antes y después, a 1280 y 390 px.
- **Pendiente heredado:** las 9 imágenes en espera y los 21 conceptos sin imagen siguen con emoji (CLI-04). El diseño debe funcionar con emoji y con imagen en un mismo ejercicio.

## M-08.1 y M-09 · Imágenes y diseño visual (cerradas técnicamente el 07/12/2026)

El responsable las aprobó el 07/12/2026. Están en dos commits independientes, `3652e3d` (M-08.1) y `aae6cf0` (M-09), más uno de documentación, todos subidos a `origin/integracion-local-remoto`. El PR 6 sigue sin fusionar y no se ha publicado nada en producción. El detalle está en M-08.1 y M-09, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md); las decisiones de diseño, en [`docs/diseno-m09.md`](docs/diseno-m09.md).

- **M-08.1:** cinco imágenes más (manzana, copa, pila, carta y agua) en lugar de emojis. El banco queda con 65 imágenes aptas, 4 pendientes y 21 conceptos sin imagen. Ninguna está validada clínicamente (CLI-04).
- **M-09:**
  - nuevo sistema visual con la paleta y la identidad de Funcasor y tipografía local OFL;
  - rediseño de la cabecera, la portada, las islas, Erber, el catálogo, los nueve juegos, el contacto, el pie y los créditos;
  - etiquetas del mapa ancladas a la ilustración, junto a su isla;
  - autoría separada de la información institucional en el pie;
  - Memory con la «F» de la marca en el dorso y giros breves, que se anulan con movimiento reducido;
  - `script.js` no cambia.
- **Pruebas en local:**
  - batería de los nueve juegos en sus tres modos;
  - axe-core, HTML CodeSniffer, objetivos de 24 px, foco, reflow, texto al 200 % y movimiento reducido;
  - imágenes sin conexión;
  - capturas antes y después a seis anchos.
- **Preview de Netlify** (despliegue `6b169ce35e357604fdc9df2c`, https://deploy-preview-6--funcasor-logopedia.netlify.app):
  - los archivos servidos coinciden con `aae6cf0`, así que no se repite TEC-08;
  - nueve juegos correctos en los tres modos;
  - las fuentes se sirven en local;
  - Memory, el pie, el mapa y los créditos son correctos;
  - las rutas internas devuelven 404.
- **Nueva incidencia:** FUN-A11Y-07, sobre los nombres accesibles de Ling y «Borrar último». Existía antes de M-09 y se deja para la auditoría, porque requiere tocar `script.js`.
- **Capturas comparativas:** no se versionan (unos 22 MB). Para regenerarlas:
  - `node recursos/m09-trabajo/capturas.cjs <ruta> despues`, con el servidor local;
  - para «antes», servir la versión `effd602` y fijar `FUNCAUDIO_URL`.

## M-09.1 · Refinamiento visual y cabecera flotante (10/12/2026)

Refinamiento sobre M-09 con la autorización del responsable para el commit y el push si superaba las comprobaciones. El detalle está en M-09.1, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md); las decisiones de diseño, en [`docs/diseno-m09.md`](docs/diseno-m09.md).

- **Recuperación:** rama sincronizada en `bf7d782`, sin cambios locales. La preview servía ese commit: CSS, JS, datos, las 65 imágenes y las 4 fuentes, idénticos byte a byte.
- **Cabecera flotante** inspirada en el rediseño de Comer con Gusto (solo estilo y navegación): píldora translúcida con desenfoque, enlaces centrados con subrayado animado, botón principal «Empezar ejercicios», sombra al desplazarse y menú desplegable en 980 px o menos (`public/nav.js`, independiente de `script.js`).
- **Panel de juegos:** color por habilidad con barra de fase de Erber, fotografías más grandes en paspartú, condiciones de escucha reorganizadas, marcadores y feedback más legibles. Corregido el corte «Reconocimient-o» del catálogo.
- **No cambia:** `script.js`, `estimulos-datos.js`, `datos/`, estímulos, niveles, respuestas, puntuaciones ni audio. Se conservan las 65 imágenes con sus licencias y créditos, el fallback a emoji, el Memory con la «F» y la autoría separada del pie.
- **Pruebas en local:** nueve juegos en los tres modos; 65 de 65 imágenes, CLS 0 y emoji si fallan; axe-core solo con FUN-A11Y-07 (ya conocida); HTML CodeSniffer sin errores; objetivos, foco, reflow a 320 px, texto al 200 % y movimiento reducido correctos; batería propia de la cabecera (`recursos/m09-trabajo/cabecera.cjs`) a seis anchos sin problemas.
- **Capturas:** `recursos/m09-trabajo/capturas/m091-antes/`, `m091-despues/` y `m091-cabecera/` (no se versionan) y `comparativa-m091.html`.
- **Preview de Netlify (10/12/2026):** commit `4507d36`, despliegue `6b1aac133b34779cbffa5adb`, «Deploy Preview ready!», https://deploy-preview-6--funcasor-logopedia.netlify.app. Los 92 archivos de `public/` distintos de las páginas HTML (CSS, `nav.js`, `script.js`, datos, las 65 imágenes y las fuentes) son idénticos al commit (SHA-256), así que no se repite TEC-08; `index.html` y `creditos.html` solo difieren por lo que añade Netlify (formulario procesado, `/creditos` y la barra de las previews). Nueve juegos correctos en los tres modos, sin imágenes rotas y sin errores salvo los dos sonidos forzados a fallar; `cabecera.cjs` sin problemas a los seis anchos; `/creditos` responde 200 y las rutas internas (`recursos/`, `datos/`, `docs/`, `tools/`, `ESTADO.md`) devuelven 404. Las únicas peticiones externas son las de la barra de Netlify. Comprobación con `recursos/m09-trabajo/verificar-preview.sh`.

### Punto de partida tras M-09

- Antes de rediseñar cualquier pantalla nueva, hay que leer [`docs/diseno-m09.md`](docs/diseno-m09.md): tokens, contrastes, clases que no se pueden renombrar y puntos de corte.
- **Verificación tras cada cambio:**
  - `recursos/m09-trabajo/accesibilidad.cjs`;
  - `recursos/m09-trabajo/capturas.cjs <ruta> despues`;
  - `recursos/m09-trabajo/imagenes.cjs`;
  - la batería `recursos/m08-trabajo/juegos.cjs`, que con `URL_BASE` también prueba la preview;
  - desde M-09.1, `recursos/m09-trabajo/cabecera.cjs` si se toca la cabecera o la navegación.
- **Siguientes pasos posibles** (cada uno con indicación del responsable):
  - auditoría WCAG 2.2 AA completa, incluida FUN-A11Y-07;
  - decisiones de CLI-04;
  - LEG-01.

## M-10 · Versión experimental: formulario desactivado (10/12/2026)

El detalle está en M-10, en [`docs/modificaciones-accesibles.md`](docs/modificaciones-accesibles.md).

- **Formulario:** retirado de `public/index.html` y sustituido por la tarjeta «Cómo pedir cita» (tres pasos y aviso de no enviar datos de salud). El código se conserva en `recursos/formulario-cita/` (HTML con los atributos de Netlify Forms, copia de la validación e instrucciones para recuperarlo). Los estilos del formulario siguen en `styles.css` sin uso.
- **`script.js`:** solo cambia `contactForm.addEventListener` por `contactForm?.addEventListener` (tres líneas), porque sin formulario el script se detenía antes de iniciar los juegos. No cambia la lógica clínica.
- **Avisos discretos:** etiqueta «Versión experimental» junto al título del catálogo de juegos y nota en el bloque «Autoría y desarrollo» del pie: «Versión experimental en desarrollo, creada como herramienta de apoyo para las sesiones de logopedia. No es una plataforma oficial aprobada por Funcasor.»
- **Contacto:** se mantienen el correo, el teléfono de coordinación, los contactos por isla y la información institucional del pie.
- **Pruebas en local:** nueve juegos correctos en los tres modos; 65 de 65 imágenes, CLS 0 y emoji si fallan; axe-core solo con FUN-A11Y-07; HTML CodeSniffer sin errores; objetivos, foco, reflow, texto al 200 % y movimiento reducido correctos; cabecera sin problemas a seis anchos. En la página no queda ningún `<form>`, ningún campo fuera de los juegos ni ningún atributo de Netlify Forms.
- **Fusión del PR 6:** preparada; **espera la aprobación final del responsable**.

## Pendientes

El detalle y la trazabilidad están en [`docs/seguimiento-wcag22.md`](docs/seguimiento-wcag22.md).

**Accesibilidad (WCAG)**

- FUN-A11Y-01: resuelta con M-01; pendiente de validación final con NVDA.
- FUN-A11Y-06: posible incumplimiento de 1.3.5; se confirmará en la auditoría.
- FUN-A11Y-07: resuelta técnicamente con M-11; pendiente de validación final con NVDA.
- FUN-A11Y-08: revisar con NVDA y funcionalmente el avance automático a los 2,2 s y el tiempo de ocultación de cartas de Memory.
- FUN-A11Y-09: resuelta y verificada en local con M-12.

**Técnicas**

- TEC-01: exposición pública de documentación. Resuelta con M-05 y verificada en la preview.
- TEC-03: Netlify Forms. Aplazada mientras el formulario esté desactivado (M-10); se retoma al recuperarlo.
- TEC-09: **parcialmente pendiente**. Lo publicado está resuelto: desde el 21/12/2026 producción sirve `main` (`fb6e209`), sin formulario, y Netlify publica `main` automáticamente. Antes había servido `e7fd9d9` (M-08, con el formulario activo, hasta al menos el 10/12/2026) y después `7c8b169` (M-14), ninguno de ellos en `main`. Sigue pendiente en el panel de Netlify: confirmar que la rama de producción es `main` y que no hay ramas adicionales publicadas, revisar si llegaron envíos de «solicitud-cita» mientras estuvo activo el formulario (datos personales: no se borra ninguno; se decide con Funcasor qué hacer con ellos) y desactivar la detección de formularios.
- TEC-04: imágenes WebP o AVIF. Hecho para los estímulos (M-08 y M-08.1) y las fuentes WOFF2 (M-09); falta el logotipo y la portada.
- TEC-05: resuelta; las imágenes no usadas se conservan en `recursos/` y el registro de licencias en `docs/licencias/`.
- TEC-06: resuelta con M-06 (sustitución de los sonidos sin conexión).
- TEC-07: voces sintéticas sin conexión; pendiente de comprobar en dispositivos reales.
- TEC-08: resuelta el 02/12/2026 (reintento sin caché; la preview sirve M-06). No se repite en M-08, M-09 ni M-09.1.

**Legales** (las debe aportar o confirmar Funcasor; no se redacta contenido legal propio)

- LEG-01: información de privacidad del formulario. Ya no bloquea la versión experimental, porque el formulario está desactivado (M-10); sigue abierta y bloquea su recuperación.
- LEG-03: aviso legal y política de privacidad del sitio. Hay identificación de Funcasor en el pie (nombre, CIF y domicilio), pero no hay páginas de aviso legal ni de privacidad. La web no usa cookies ni almacenamiento local, ni hace peticiones a terceros (fuentes e imágenes locales). Funcasor debe aportar o confirmar los textos para la publicación institucional.
- LEG-04: autorización de Funcasor para usar su nombre, logotipo e información institucional en una web experimental de desarrollo personal. Mientras tanto, la web se identifica como versión experimental no aprobada oficialmente.
- LEG-02: símbolo de AENOR.

**Mejoras clínicas** (requieren decisión del equipo de logopedia; no se toca la lógica terapéutica)

- CLI-01: apoyos visuales configurables en Detección.
- CLI-02: grabaciones de voz real para Ling.
- CLI-03: validación de textos e iconos con personas usuarias.
- CLI-04: revisión clínica del banco de estímulos (BE-01 a BE-14) y validación de las 65 imágenes de los juegos y de las 4 pendientes (incluidas las notas sobre la copa y la pila de M-08.1), con la página `recursos/revision-estimulos/`.

## Decisiones pendientes

1. Mantener la versión experimental sin formulario. La publicación del PR 7 quedó verificada el 21/12/2026.
2. Revisar en el panel de Netlify la rama de producción, los envíos recibidos y la detección de formularios (TEC-09).
3. Indicar cuándo empieza la auditoría WCAG 2.2 AA completa, incluida la validación final de FUN-A11Y-07 con NVDA.
4. Recuperar el formulario cuando Funcasor aporte LEG-01 (con envío de prueba, TEC-03).
5. Decisiones clínicas CLI-01, CLI-02 y CLI-04 con el equipo de logopedia.

## Próximo paso: auditoría WCAG 2.2 AA

1. **En local.** Pruebas automáticas con axe y HTML CodeSniffer, y revisión manual: teclado, zoom al 200 %, reflow a 320 px, espaciado, contraste, alto contraste y movimiento reducido.
2. **En la preview de Netlify.** Validar los resultados y confirmar TEC-01 en el entorno publicado.
3. **Validación final con NVDA**, como en los proyectos de Inventia.

## Finalidad y evolución hacia FUNCAUDIO v2.0

**Finalidad decidida el 02/12/2026:** entrenamiento y rehabilitación auditiva, con resultados temporales de las actividades, sin evaluación diagnóstica y sin almacenar datos personales en esta fase.

Los ocho juegos nuevos no se implementan todavía. El estudio técnico, aprobado el 02/12/2026, está en [`docs/propuestas-evolucion.md`](docs/propuestas-evolucion.md). Sus propuestas EV-01 a EV-11 quedan como fases futuras del documento maestro v2.0. No hay nada implementado.

Documentación anterior: [`docs/historico/`](docs/historico/LEEME.md).
