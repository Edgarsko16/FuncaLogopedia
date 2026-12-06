# Estado del proyecto FUNCAUDIO

Actualizado: 02/12/2026
Fase: actuaciones previas a la auditoría WCAG 2.2 AA. M-01 a M-06 están en la rama `integracion-local-remoto` (PR 6). M-07 y M-08 están aprobadas (02/12/2026): M-07 está implementada y verificada en local, sin commit; M-08 está a medias, en la búsqueda de imágenes, y detenida al cerrar la sesión. La auditoría completa no ha empezado.

## Resumen

FUNCAUDIO es la web estática del Servicio de Logopedia de Funcasor. Incluye información por islas, un formulario de solicitud de cita y nueve ejercicios de entrenamiento auditivo.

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
| `public/` | Web: `index.html`, `styles.css`, `script.js`, `images/`, `sounds/`, `robots.txt`, `sitemap.xml` | Sí, es lo único que publica Netlify |
| `docs/` | Seguimiento WCAG, registro de modificaciones, licencias y documentación histórica | No |
| `recursos/imagenes-sin-uso/` | `islas-canarias.png` e `islas-canarias-source.png`, conservadas sin publicar | No |
| `recursos/muestra-estimulos/` | Muestra de 12 imágenes WebP para M-08, con su registro de autoría y una página de revisión | No |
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
| Pull request | PR 6 hacia `main`: abierto, comprobaciones correctas, sin conflictos. Sin revisión ni fusión. **No se fusiona** mientras falte LEG-01 (ver más abajo). |
| Cambios M-01 a M-05 | Commit `43cd87f`, subido a `origin/integracion-local-remoto` el 02/12/2026. |
| Resultados de la preview | Commit `a1441b1` (documentación), subido el 02/12/2026. Netlify: «Deploy Preview ready!» y tres comprobaciones neutrales. |
| M-06 y estudio de estímulos | Commit `5563eb5`, subido el 02/12/2026. |
| Propuesta M-07/M-08 y muestra | En el árbol de trabajo, sin commit: `docs/propuesta-m07-m08.md`, `docs/banco-estimulos/`, `tools/estimulos/`, `tools/inventario-estimulos.mjs`, `recursos/muestra-estimulos/` y `sharp` 0.35.6 como dependencia de desarrollo. |
| `main` local | Desfasado respecto a `origin/main`. No se usa. |
| `Pruebas-Integracion` | Rama local de respaldo; su rama remota ya no existe. |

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

## Impacto de fusionar el PR 6 (comprobado el 02/12/2026)

La web de producción (https://funcasor-logopedia.netlify.app) se publica desde `main` y hoy **no tiene formulario**: sus secciones son inicio, islas, rehabilitación y juegos, y `main` no contiene ningún `<form>`. El PR 6 añade el formulario «solicitud-cita», con Netlify Forms y una casilla que remite a un uso de datos sin información de privacidad.

Por tanto, fusionar el PR 6 desplegaría en público, por primera vez, un formulario activo que recoge datos personales sin la información de LEG-01. **No se fusiona** hasta que Funcasor aporte esa información, o hasta que se decida publicar sin el formulario.

Producción mantiene además un problema que el PR 6 corrige: `sounds/README.md` responde 200.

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

## Sesión del 02/12/2026: punto de parada (M-07 y M-08)

**Aprobado por el responsable del proyecto:** M-07 y M-08 completas, con estas condiciones:

- reutilizar las fotos de EnLogopedia cuando representen bien el concepto y su licencia sea compatible;
- completar el resto en Wikimedia Commons con la misma metodología;
- priorizar las fotografías sobre los emojis y usar ilustraciones cuando sea clínicamente más adecuado;
- conservar los iconos decorativos;
- dejar como pendientes, sin validarlos, los conceptos ambiguos;
- crear una página de revisión visual y una sección pública de créditos;
- trabajar solo con recursos locales;
- verificar los nueve juegos tras cada modificación;
- no cambiar la dificultad, las puntuaciones ni la lógica clínica.

**Nada de esta sesión tiene commit.** Antes del commit y del push, el responsable quiere revisar el resultado visual completo. El PR 6 sigue abierto y sin fusionar (LEG-01), y no se ha publicado nada en producción.

### Hecho

- **M-07 implementada, sin commit.**
  - `datos/estimulos.json` es la fuente única: 90 conceptos (84 estímulos y 6 apoyos de Ling), 127 usos y los créditos de los 12 audios. Ningún concepto tiene todavía imagen (`revisionTecnica: sin-imagen`) y todos tienen `validacionClinica: pendiente`.
  - `tools/estimulos/generar-banco.mjs` valida el banco y genera `public/estimulos-datos.js`, `docs/banco-estimulos/inventario-conceptos.csv` y `docs/licencias/imagenes-estimulos.csv`. Cuando haya imágenes `apta`, también generará `public/creditos.html`. Para solo validar, se usa `--comprobar`.
  - En `public/script.js`, el adaptador (`stimulusVisual`, `stimulusVisuals` y `stimulusAudio`) sustituye las seis estructuras de etiquetas y emojis y las rutas de audio. `public/index.html` carga `estimulos-datos.js` antes de `script.js`.
  - Verificación:
    - las estructuras que ve el navegador son idénticas a las de antes de M-07, incluido el orden de las claves;
    - los nueve juegos funcionan con conexión, sin conexión y con fallo de audio, sin errores ni peticiones externas;
    - el reintento recupera el audio.
- **TEC-08 resuelta** (ver arriba).
- **M-08, búsqueda en curso:**
  - De las 104 fotos de EnLogopedia (registro en `EnLogopedia APP/assets/images/registro.json`), unas 24 encajan. El barco no sirve porque es un velero (BE-10). Ya hay 6 importadas en la muestra: perro, taza, mesa, cama, barco y moto.
  - 21 conceptos tienen candidata elegida en Commons tras revisar las hojas de contactos. Están en `recursos/m08-trabajo/seleccion-m08.json` y todavía **no están importados**: agua, ambulancia, barco (barca pesquera, que resuelve BE-10), bata, boca, búho, carta, casa, copa, costa, cura, masa, mata, pájaros, palo, pasa, pata, pesa, peso, pila y pito.
  - Candidatas que conviene revisar antes de importarlas:
    - pata: la foto muestra una malformación de la almohadilla;
    - palo: la imagen es muy alargada;
    - carta: el sobre lleva texto en alemán;
    - bata: salen varias batas;
    - pila: se ve la marca.
  - Sin candidata válida en la primera ronda: capa, codo, gasa, aplausos, lata, libro, lluvia, mapa y pelo. En pelo, las candidatas tenían desnudos y se descartaron.

### Detenido a petición del responsable

- La tanda 3 de Commons (`conceptos-b3.json`) quedó a medias: hay candidatas de capa, codo, gasa, aplausos, puerta, rama, rata, serpiente, taco, tapa, timbre y toro en `candidatas-b3.json`, pero no hay hojas de contactos ni revisión.
- La tanda 4 (`conceptos-b4.json`) no llegó a empezar.
- No hay ningún proceso en marcha.

### Material de trabajo guardado (`recursos/m08-trabajo/`, no se publica)

- `seleccion-m08.json`: selección provisional con el formato de `commons-importar.mjs`.
- `conceptos-b1.json` a `conceptos-b4.json`: consultas de cada tanda.
- `candidatas-b1.json` a `candidatas-b3.json`: metadatos y licencias de las candidatas.
- `pick.mjs`: añade elecciones a la selección.
- `juegos.cjs`: batería de los nueve juegos con Playwright (`node recursos/m08-trabajo/juegos.cjs <ruta-proyecto> online|offline|fallo`, con el servidor local en el puerto 5173).

Las hojas de contactos (PNG) se quedaron en la carpeta temporal. Se regeneran con `commons-buscar.mjs`, que reanuda desde `candidates.json`.

### Cómo retomar

1. **Terminar la tanda 3.** Copiar `candidatas-b3.json` como `candidates.json` en una carpeta de trabajo y ejecutar `node tools/estimulos/commons-buscar.mjs recursos/m08-trabajo/conceptos-b3.json <carpeta>`. Después, revisar las hojas y lanzar la tanda 4.
2. **Añadir las fotos de EnLogopedia** a la selección, con `procedencia: "enlogopedia"` y el `title` de su registro. Encajan: gato, pato, pez, llama, foca, fresa, manzana (cesta: revisar), pera, pan, luna, flor, llave (llavero), reloj, pelota, coche, bota, plato, ratón y avión, además de las 6 de la muestra. Motocicleta puede usar la misma foto que moto: BE-03 es una decisión sobre la palabra, no sobre la imagen.
3. **Importar** a `public/images/estimulos/<categoria>/<id>.webp` con `commons-importar.mjs`, que vuelve a comprobar la licencia. Después, rellenar `imagen` y los créditos en `datos/estimulos.json`, con `revisionTecnica: apta` solo si la imagen representa bien el concepto.
4. **Dejar sin imagen y pendientes de revisión clínica:** bala, presa, saco, cloro, cata, plaga, coro, cota, paga, pisa, prisa, basta, pena y foto (BE-07, 08, 09, 11, 12 y 13), además de silencio y «¡qué rico!» si no hay una ilustración adecuada. Nunca se marca `validada` de forma automática.
5. **Integrar en los seis puntos de pintado** (Identificación, Comprensión, Pares mínimos, Memoria auditiva con su chip, Ling y Memory):
   - `<img class="stimulus-image" alt="">` dentro del `span` decorativo actual;
   - si la imagen no carga, vuelve el emoji;
   - CSS mínimo `.stimulus-image`;
   - el dorso 🔊 de las cartas y los iconos del menú se mantienen.
6. **Generar** `public/creditos.html` y añadir un enlace en el pie. **Crear la página de revisión visual** de todos los estímulos, con su origen, su estado y su licencia.
7. **Verificar los nueve juegos** (online, offline y fallo; sin imágenes rotas ni peticiones externas).
8. **Actualizar la documentación v2.0:** modificaciones, seguimiento, propuesta M-07/M-08, `docs/banco-estimulos/README.md` y la nota de que `tools/inventario-estimulos.mjs` queda sustituido por el banco.
9. **Enseñar el resultado visual** al responsable antes de cualquier commit o push.

## Pendientes

El detalle y la trazabilidad están en [`docs/seguimiento-wcag22.md`](docs/seguimiento-wcag22.md).

**Accesibilidad (WCAG)**

- FUN-A11Y-01: resuelta con M-01; pendiente de validación final con NVDA.
- FUN-A11Y-06: posible incumplimiento de 1.3.5; se confirmará en la auditoría.

**Técnicas**

- TEC-01: exposición pública de documentación. Resuelta con M-05 y verificada en la preview.
- TEC-03: Netlify Forms (confirmar receptor y detección en el panel, y envío de prueba con aprobación).
- TEC-04: imágenes WebP o AVIF.
- TEC-05: resuelta; las imágenes no usadas se conservan en `recursos/` y el registro de licencias en `docs/licencias/`.
- TEC-06: resuelta con M-06 (sustitución de los sonidos sin conexión).
- TEC-07: voces sintéticas sin conexión; pendiente de comprobar en dispositivos reales.
- TEC-08: resuelta el 02/12/2026 (reintento sin caché; la preview sirve M-06).

**Legales** (las debe aportar o confirmar Funcasor; no se redacta contenido legal propio)

- LEG-01: información de privacidad del formulario. Bloquea la publicación.
- LEG-02: símbolo de AENOR.

**Mejoras clínicas** (requieren decisión del equipo de logopedia; no se toca la lógica terapéutica)

- CLI-01: apoyos visuales configurables en Detección.
- CLI-02: grabaciones de voz real para Ling.
- CLI-03: validación de textos e iconos con personas usuarias.
- CLI-04: revisión clínica del banco de estímulos (BE-01 a BE-14), elección entre emoji, fotografía o pictograma, y validación de las 12 imágenes de la muestra.

## Decisiones pendientes

1. Revisar el resultado visual de M-07 y M-08 cuando esté completo, y aprobar su commit y push a `integracion-local-remoto`.
2. Fusión del PR 6: bloqueada por LEG-01.
3. Aprobar el envío de prueba del formulario (TEC-03).
4. Decisiones clínicas CLI-01, CLI-02 y CLI-04 con el equipo de logopedia.

## Próximo paso: auditoría WCAG 2.2 AA

1. **En local.** Pruebas automáticas con axe y HTML CodeSniffer, y revisión manual: teclado, zoom al 200 %, reflow a 320 px, espaciado, contraste, alto contraste y movimiento reducido.
2. **En la preview de Netlify.** Validar los resultados y confirmar TEC-01 en el entorno publicado.
3. **Validación final con NVDA**, como en los proyectos de Inventia.

## Finalidad y evolución hacia FUNCAUDIO v2.0

**Finalidad decidida el 02/12/2026:** entrenamiento y rehabilitación auditiva, con resultados temporales de las actividades, sin evaluación diagnóstica y sin almacenar datos personales en esta fase.

Los ocho juegos nuevos no se implementan todavía. El estudio técnico, aprobado el 02/12/2026, está en [`docs/propuestas-evolucion.md`](docs/propuestas-evolucion.md). Sus propuestas EV-01 a EV-11 quedan como fases futuras del documento maestro v2.0. No hay nada implementado.

Documentación anterior: [`docs/historico/`](docs/historico/LEEME.md).
