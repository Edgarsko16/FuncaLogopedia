# Registro de modificaciones

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Actualizado: 11/12/2026

Cada modificación se identifica como `M-XX`, con numeración correlativa que no se reutiliza. Se enlaza con las incidencias `FUN-A11Y-XX` y con las tareas `TEC`, `LEG` y `CLI` de [`seguimiento-wcag22.md`](seguimiento-wcag22.md).

Criterios de trabajo:

- Se prioriza HTML semántico y CSS. JavaScript solo se usa cuando hace falta.
- Se mantiene la identidad de Funcasor (paleta, logotipo e información institucional). Hasta M-08 se mantuvo también la estética; M-09 la moderniza dentro de esa identidad (ver [`diseno-m09.md`](diseno-m09.md)).
- No se toca la lógica terapéutica de los juegos sin decisión del equipo de logopedia.
- No se redacta información legal en nombre de Funcasor.
- No se hacen envíos reales del formulario.

## Resumen

| Id | Tipo | Descripción | Relacionado | Archivos | Estado |
|---|---|---|---|---|---|
| M-01 | Accesibilidad | Asociar el mensaje de error al campo «Correo o teléfono» | FUN-A11Y-01 | `public/index.html` | Aplicada (`43cd87f`) |
| M-02 | Entorno | Servidor estático local y `launch.json` con rutas relativas | TEC-02 | `tools/serve.mjs`, `.claude/launch.json` | Aplicada (`43cd87f`) |
| M-03 | Entorno | `package.json` con herramientas de auditoría y `.gitignore` | — | `package.json`, `package-lock.json`, `.gitignore` | Aplicada (`43cd87f`) |
| M-04 | Documentación | Archivar la documentación anterior y crear el seguimiento | — | `docs/historico/`, `ESTADO.md`, `docs/*.md` | Aplicada (`43cd87f`) |
| M-05 | Despliegue | Publicar solo `public/` con `netlify.toml` | TEC-01, TEC-02, TEC-05 | Ver M-05 | Aplicada (`43cd87f`) |
| M-06 | Funcionamiento | Independencia de conexión para los audios | TEC-06 (H-05) | `public/script.js` | Aplicada (`5563eb5`) |
| M-07 | Contenido | Banco común de estímulos en JSON | CLI-04, EV-05 | Ver M-07 | Aplicada (`54fe943`) |
| M-08 | Contenido | Fotografías e ilustraciones en lugar de los emojis terapéuticos | CLI-04, TEC-04, BE-01 a BE-14 | Ver M-08 | Aprobada y cerrada técnicamente (`e7fd9d9`); CLI-04 pendiente |
| M-08.1 | Contenido | Cinco imágenes más en lugar de emojis terapéuticos | CLI-04, TEC-04 | Ver M-08.1 | Aprobada y cerrada técnicamente (`3652e3d`); CLI-04 pendiente |
| M-09 | Diseño y accesibilidad | Modernización integral del diseño visual | TEC-04, FUN-A11Y-07, criterios 1.4.3, 1.4.10, 1.4.11, 2.4.11 y 2.5.8 | Ver M-09 | Aprobada y aplicada (`aae6cf0`); verificada en la preview el 07/12/2026 |
| M-09.1 | Diseño y accesibilidad | Refinamiento visual del panel de juegos y cabecera flotante | Criterios 1.4.3, 1.4.10, 1.4.11, 2.4.3, 2.4.11, 2.5.8 y 4.1.2 | Ver M-09.1 | Aprobada y cerrada técnicamente (`4507d36`); verificada en la preview el 10/12/2026 |
| M-10 | Publicación | Versión experimental: formulario de cita desactivado y avisos discretos | LEG-01, LEG-04, TEC-03, TEC-09 | Ver M-10 | Aplicada el 10/12/2026; fusión del PR 6 pendiente de aprobación |

## M-01 · Mensaje de error del campo «Correo o teléfono»

- **Incidencia:** FUN-A11Y-01.
- **Criterios:** 3.3.1 Identificación de errores (A), 3.3.3 Sugerencias ante errores (AA) y 1.3.1 Información y relaciones (A).

**Problema.** La validación localiza el contenedor del error de cada campo con el patrón `#{id del campo}-error`, en `script.js`, función de envío del formulario. El campo `contacto-dato` tenía su contenedor con el id `contacto-error`. Por eso, al validar:

- el campo se marcaba con `aria-invalid="true"`;
- el mensaje no se escribía en ningún sitio;
- las personas usuarias, y en especial las de lector de pantalla, no sabían qué corregir.

**Solución.** Se corrige en HTML, sin tocar JavaScript, para seguir la convención que ya usan los demás campos:

- El contenedor del error pasa de `id="contacto-error"` a `id="contacto-dato-error"`.
- `aria-describedby` del campo pasa de `"contacto-ayuda contacto-error"` a `"contacto-ayuda contacto-dato-error"`. Así, la ayuda y el error forman la descripción accesible del campo.

No hay cambios visuales: el contenedor mantiene la clase `field-error`.

**Verificación (02/12/2026, en local, antes y después de M-05, sin envíos reales).** Interceptaba el envío para que nunca llegara a salir.

| Caso | Resultado |
|---|---|
| Formulario vacío | Envío bloqueado, foco en «Nombre» y mensaje «Completa este campo.» también en «Correo o teléfono» |
| Valor «abc» | Envío bloqueado, foco en el campo y mensaje «Escribe un correo válido o un teléfono con al menos seis cifras.» |
| Al volver a escribir | Se limpian el mensaje y `aria-invalid` |
| Teléfono o correo válidos | El formulario no bloquea el envío |
| Referencias `aria-describedby` | Todas apuntan a elementos existentes, en toda la página |

**Pendiente.** Validación final con NVDA.

## M-02 · Servidor local y configuración de vista previa

- **Tarea:** TEC-02.

**Problema.** `.claude/launch.json` (commit `f600758`) apuntaba a un `serve.js` dentro de una carpeta temporal de otra sesión y servía `Desktop/Cosas/Proyecto Funcasor`. Ninguna de las dos rutas existía, así que la vista previa no arrancaba. Además, versionaba rutas personales absolutas.

**Solución.**

- `tools/serve.mjs`: servidor estático en Node, sin dependencias y reutilizable (`node tools/serve.mjs [carpeta] [puerto]`). Tiene estas protecciones:
  - escucha solo en `127.0.0.1`;
  - acepta solo GET y HEAD (responde 405 al resto);
  - bloquea las rutas fuera de la carpeta servida;
  - envía `Cache-Control: no-store`;
  - declara tipos MIME para HTML, CSS, JS, imágenes y audio.
- `.claude/launch.json`: configuración `funcaudio-local` con rutas relativas. Desde M-05 sirve `public/`.
- `package.json`: script `npm run serve` con la misma orden.

**Verificación.**

| Comprobación | Resultado |
|---|---|
| Arranque desde la vista previa de Claude Code | Funciona en el puerto 5173 |
| Interfaz de escucha | Solo `127.0.0.1` |
| `../` literal o codificado como `%2e%2e` | 404 |
| `..%2f` | 403 |
| POST | 405 |
| Archivos de audio | Se sirven con su tipo MIME |

## M-03 · Herramientas de auditoría y `.gitignore`

**Cambios.**

- `package.json`: proyecto privado, sin dependencias de producción. Incluye el script `serve` y `engines.node >= 20`.
- Dependencias de desarrollo con versión exacta: `axe-core` 4.14.1, `@axe-core/playwright` 4.14.1, `playwright` 1.65.2 y `html_codesniffer` 2.5.1.
- Se genera `package-lock.json`. `npm install` informa de 0 vulnerabilidades.
- `.gitignore` excluye `node_modules/`, los informes de Playwright y de auditoría (`test-results/`, `playwright-report/`, `reports/`), `.netlify/`, `.claude/settings.local.json`, registros y archivos del sistema o del editor.

**Decisión.** No se descargan los navegadores de Playwright. Se usa el Chrome instalado (`channel: "chrome"`).

**Verificación.** Playwright abre la web local en Chrome sin interfaz. `axe-core` y `html_codesniffer/build/HTMLCS.js` se cargan correctamente.

## M-04 · Documentación

**Cambios.**

- La documentación anterior se conserva sin cambios en `docs/historico/` (movida con `git mv`), con `docs/historico/LEEME.md` para explicar su vigencia.
- Se crean `ESTADO.md`, `docs/seguimiento-wcag22.md` y este registro.
- Los hallazgos que no son incumplimientos WCAG se reclasifican como tareas `TEC`, `LEG` o `CLI`, con referencia a su id anterior.

## M-05 · Publicación exclusiva de `public/`

- **Tareas:** TEC-01 (resuelta y verificada en la preview) y TEC-05 (imágenes no usadas conservadas fuera del sitio).

**Cambios.** Todos los movimientos se hacen con `git mv`, para conservar el historial.

| Origen | Destino |
|---|---|
| `index.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml` | `public/` |
| `sounds/` (12 audios) | `public/sounds/` |
| `images/funcasor.png`, `images/islas-canarias-Photoroom.png`, `images/515017161_…_n.jpg` | `public/images/` |
| `images/islas-canarias.png`, `images/islas-canarias-source.png` (no se usan) | `recursos/imagenes-sin-uso/` (se conservan sin publicar) |
| `sounds/README.md` (registro de licencias de Mixkit) | `docs/licencias/sonidos-mixkit.md` (contenido sin cambios) |

Además:

- Se crea `netlify.toml` con `[build] publish = "public"` y `command = ""`, porque no hay compilación.
- `.claude/launch.json` y `npm run serve` sirven `public/`.

**Decisión.** El registro de licencias de los sonidos sale del sitio público porque la licencia de Mixkit no exige atribución. Se conserva como documentación interna para acreditar la procedencia.

**Impacto en el código.** Ninguno. Todas las rutas de la web son relativas (`styles.css`, `script.js`, `images/…`, `sounds/…`), y `og:image`, `robots.txt` y `sitemap.xml` usan URL absolutas del dominio, que no cambian. No se ha modificado ninguna línea de HTML, CSS ni JS en este paso.

**Verificación (02/12/2026, en local).**

| Comprobación | Resultado |
|---|---|
| Recursos públicos | `index.html`, CSS, JS, `robots.txt`, `sitemap.xml`, 3 imágenes y 12 sonidos responden 200 con su tipo MIME |
| Imágenes y peticiones | Las imágenes se pintan; no hay peticiones fallidas ni errores de JavaScript |
| Metadatos | Título, `description`, Open Graph, Twitter y favicon (200) correctos; JSON-LD válido con 3 entidades |
| Enlaces internos | Todos los `#ancla` tienen destino |
| Sonidos | Los 12 se descargan y se decodifican en el navegador |
| Juegos | Los nueve funcionan: audio, respuestas, feedback, repetir, reiniciar y puntuaciones. Al cambiar de juego, el audio se detiene y la línea de tiempo y el selector siguen sincronizados |
| Formulario | Validación correcta y atributos de Netlify Forms intactos, sin envíos reales |
| Rutas internas | Devuelven 404: `docs/`, `ESTADO.md`, `tools/`, `package.json`, `package-lock.json`, `netlify.toml`, `.claude/`, `.gitignore`, `.git/`, `node_modules/`, `recursos/`, las imágenes no usadas y `sounds/README.md` |

**Verificación en la preview de Netlify (02/12/2026, PR 6, commit `43cd87f`).** URL: https://deploy-preview-6--funcasor-logopedia.netlify.app

| Comprobación | Resultado |
|---|---|
| Recursos públicos | `/`, CSS, JS, `robots.txt`, `sitemap.xml`, 3 imágenes y 12 sonidos responden 200 con su tipo MIME |
| Sonidos | Los 12 se descargan y se decodifican en el navegador |
| Juegos | Los nueve funcionan igual que en local, incluida una ronda de Detección con tono. Al cambiar de juego el audio se detiene y las fases siguen sincronizadas; el ruido de fondo funciona |
| Formulario | Sin envíos reales (envío interceptado). Vacío: bloqueado, foco en «Nombre», 6 campos con `aria-invalid` y mensaje en «Correo o teléfono». Valor «abc»: bloqueado, foco en el campo y mensaje de formato. Valor válido: la página no bloquea el envío. Ninguna referencia `aria-describedby` huérfana |
| Netlify Forms | El HTML servido ya no lleva `data-netlify` ni `netlify-honeypot` y mantiene `form-name` y `bot-field`: es lo habitual cuando la detección procesa el formulario. Falta confirmarlo en el panel y con un envío de prueba (TEC-03) |
| Metadatos | Título, `og:image` absoluta y JSON-LD con 3 entidades |
| Rutas internas | Devuelven 404: `docs/` (incluidos `historico/` y `licencias/`), `ESTADO.md`, `package.json`, `package-lock.json`, `tools/serve.mjs`, `netlify.toml`, `.claude/launch.json`, `.gitignore`, `node_modules/`, `recursos/` y sus imágenes, `sounds/README.md`, `/public/index.html` y `.git/config` |
| Consola y red | Sin errores de consola ni peticiones fallidas. La única petición externa es la barra de herramientas que Netlify inyecta en las previews (`app.netlify.com/cdp`), que no forma parte del sitio |
| PR 6 | Abierto, sin conflictos. Estado combinado correcto («Deploy Preview ready!»); las comprobaciones de Netlify de reglas de redirección, cabeceras y páginas cambiadas terminan como neutrales, sin reglas que procesar |

**Pendiente.** Confirmar la detección de Netlify Forms en el panel y hacer el envío de prueba con aprobación (TEC-03).

## M-06 · Independencia de conexión para los audios

- **Tarea:** TEC-06 (hallazgo H-05 de [`propuestas-evolucion.md`](propuestas-evolucion.md)).
- **Afecta a:** Reconocimiento y Memoria auditiva en modo sonidos, que usan `playEverydaySound`, y a Pares mínimos cuando un ejercicio tenga grabación (`audioSrc`; hoy ninguno la tiene).

**Problema.**

- Si `navigator.onLine` era falso, `playEverydaySound` no intentaba cargar los archivos de `sounds/`, aunque son locales, y reproducía una síntesis con osciladores. Sin conexión, la persona oía un ladrido o un timbre sintético en lugar de la grabación real. Son estímulos distintos desde el punto de vista clínico.
- Si un archivo fallaba, se usaba esa misma síntesis sin avisar. En Pares mínimos, la grabación se sustituía por la voz sintética.

**Solución** (solo JavaScript, porque es lógica de reproducción; sin cambios de HTML, CSS ni estética):

- Se elimina la comprobación de `navigator.onLine`. Los sonidos se cargan siempre desde `sounds/`, con o sin conexión.
- Se elimina el respaldo sintetizado `playSynthesizedEverydaySound` (unas 100 líneas), que ya no se usa.
- Una nueva función `playLocalStimulus` reúne la carga de grabaciones locales. Si falla, propaga el error salvo que la persona ya haya cambiado de ejercicio o detenido el audio.
- Los fallos de carga, de decodificación y de tiempo de espera se marcan como `AudioLoadError`. Ante uno de ellos:
  - `playCurrentStimulus` muestra «No se ha podido cargar el sonido de este ejercicio y no se ha sustituido por otro. Vuelve a intentarlo o recarga la página.» en la zona de feedback, que ya era `aria-live`;
  - el estado de audio indica que se puede volver a intentar;
  - las respuestas siguen deshabilitadas, así que la ronda no cuenta.
- El reintento vuelve a pedir el archivo, porque la caché descarta las cargas fallidas.

**No cambia:**

- los tonos de Detección y Discriminación;
- la voz sintética de Identificación, Comprensión, Pares mínimos y Memory;
- la síntesis provisional de Ling (CLI-02);
- los niveles, las respuestas y las puntuaciones.

**Verificación (02/12/2026, servidor local, Playwright con Chrome).** Se usó un script de prueba que no forma parte del repositorio. La voz sintética se simuló, por lo que su funcionamiento sin conexión no queda verificado (TEC-07).

| Escenario | Resultado |
|---|---|
| Antes de M-06, sin conexión (`navigator.onLine` falso y peticiones externas cortadas) | Reconocimiento y Memoria auditiva no pedían los archivos y sonaban osciladores en su lugar (H-05 reproducido) |
| Antes de M-06, con fallo de carga | Síntesis sin aviso y respuestas habilitadas |
| Después, con conexión | Los nueve juegos funcionan: audio, respuestas y feedback. Reconocimiento y Memoria auditiva cargan los archivos locales (`car-horn.mp3`, `dog-bark.mp3`, `water-flowing.mp3`) |
| Después, sin conexión | Los nueve juegos funcionan igual. Reconocimiento (`motorcycle.wav`) y Memoria auditiva (`water-flowing.mp3`) reproducen las grabaciones; no suena ningún oscilador; ninguna petición sale de `127.0.0.1` |
| Después, con fallo de carga simulado | Reconocimiento y Memoria auditiva muestran el mensaje de error, el estado «No se pudo reproducir el audio» y 0 respuestas habilitadas; no suena ningún estímulo sustituto. El resto de juegos no se ve afectado |
| Recuperación | Cuando el archivo vuelve a estar disponible, «Reproducir» lo carga (`water-flowing.mp3`) y la ronda sigue con normalidad |
| Consola | Sin errores de JavaScript. Solo aparecen los fallos de red provocados a propósito en el escenario de fallo |
| `node --check` | Sintaxis correcta |

**Pendiente.**

- Comprobar en la preview de Netlify. El 02/12/2026 el despliegue del commit `5563eb5` figura como correcto («Deploy Preview ready!»), pero sirve un `script.js` idéntico byte a byte al del commit anterior (`a1441b1`), sin M-06; la comprobación «Pages changed» indica «All files already uploaded». Hay que volver a desplegar («Retry deploy» en Netlify, o un nuevo push aprobado) y repetir la verificación (TEC-08).
- Probar en un dispositivo real en modo avión, con la página ya cargada.
## M-07 · Banco común de estímulos

- **Tareas:** CLI-04 y EV-05. Propuesta y esquema en [`propuesta-m07-m08.md`](propuesta-m07-m08.md).
- **Commit:** `54fe943` (subido el 06/12/2026 desde la sesión del 02/12/2026).

**Qué hace.**

- `datos/estimulos.json` es la fuente única de los estímulos: 90 conceptos (84 estímulos y 6 apoyos de Ling), 127 usos en los juegos y los créditos de los 12 audios.
- `tools/estimulos/generar-banco.mjs` valida el banco y genera `public/estimulos-datos.js`, el inventario (`docs/banco-estimulos/inventario-conceptos.csv`) y el registro de licencias (`docs/licencias/imagenes-estimulos.csv`). Con `--comprobar`, solo valida.
- En `public/script.js`, un adaptador (`stimulusVisual`, `stimulusVisuals` y `stimulusAudio`) sustituye las seis estructuras de etiquetas, emojis y rutas de audio. Los ejercicios, niveles, opciones, respuestas y puntuaciones siguen en `script.js`.
- Sustituye a `tools/inventario-estimulos.mjs`, que se conserva solo como referencia del inventario inicial.

**Verificación (02/12/2026, consolidada el 06/12/2026).** Las estructuras que ve el navegador son idénticas a las anteriores, incluido el orden de las claves. Antes de empezar M-08 se repitió la batería de los nueve juegos con conexión, sin conexión y con fallo de audio: sin errores ni peticiones externas, y el reintento recupera el audio.

## M-08 · Fotografías e ilustraciones de los estímulos

- **Tareas:** CLI-04, TEC-04 (imágenes WebP) y hallazgos BE-01 a BE-14.
- **Afecta a:** Identificación, Comprensión, Pares mínimos, Memoria auditiva (opciones y selección), Sonidos de Ling y Memory.
- **Archivos:** `public/script.js`, `public/styles.css`, `public/index.html` (enlace a los créditos), `public/creditos.html` (generado), `public/estimulos-datos.js` (generado), `public/images/estimulos/` (60 imágenes), `datos/estimulos.json`, `tools/estimulos/` y `recursos/`.

**Imágenes.**

- **Origen:** 25 fotos reutilizadas de EnLogopedia (su registro se leyó del repositorio privado en GitHub, porque la copia local no está en este equipo) y el resto, búsquedas en Wikimedia Commons por tandas, con revisión humana de cada hoja de contactos. Las tandas 3 y 4 se terminaron y se añadió una tanda 5 con los conceptos sin candidata, incluido «pájaro» en singular, que no se había buscado.
- **Licencias:** solo CC0, dominio público, CC BY y CC BY-SA. `commons-importar.mjs` vuelve a consultar la licencia en Commons al importar: las 69 imágenes importadas la superaron.
- **Formato:** WebP de 480 px como máximo, fondo blanco, calidad 76. Las 60 imágenes publicadas pesan 1.364 KB en total (23 KB de media). Solo se descargan las de la pantalla en curso.
- **Autoría:** los metadatos de Commons traían enlaces, «Own work» y entidades HTML en lugar del autor. `commons-lib.mjs` decodifica las entidades y, si el autor no sirve, usa el campo de atribución o la persona que subió el archivo. Además, 11 autorías se corrigieron a mano tras consultarlas (`autor` en `recursos/m08-trabajo/decisiones-m08.json`).

**Revisión técnica** (no es validación clínica; ninguna imagen está validada por el equipo de logopedia):

| Estado | Conceptos | Qué ve la persona |
|---|---|---|
| Apta (60) | Se ven bien, representan el concepto y su licencia está verificada | La imagen |
| Pendiente (9) | manzana (cesta con muchas manzanas), agua (vaso visto desde arriba), bata (varias batas), carta (texto en alemán), copa (ocupa poco espacio), palo (demasiado alargado), pata (almohadilla con malformación), pila (marca visible) y gasa (es un apósito de alginato) | El emoji |
| Sin imagen (21) | Pendientes de revisión clínica: bala, presa, saco, cloro, cata, plaga, coro, cota, paga, pisa, prisa, basta, pena, foto, silencio y «¡qué rico!». Sin candidata válida tras las tandas: cana, codo, lata, pelo y velo | El emoji |

Las imágenes pendientes no se publican: esperan en `recursos/estimulos-pendientes/` (TEC-05), y `generar-banco.mjs` da error si una imagen no apta aparece en `public/`.

**Hallazgos resueltos con imagen:** BE-01 (mesa), BE-05 (cama y cuna), BE-06 (pala), BE-10 (barca de pesca sin velas en lugar del velero de EnLogopedia), BE-04 (pájaro y pájaros con fotos distintas) y BE-02 en todos los conceptos con imagen. BE-03 sigue abierta: moto y motocicleta usan la misma foto porque la decisión es sobre la palabra.

**Integración.**

- Una función `stimulusMedia` pinta `<img class="stimulus-image" alt="">` dentro del `span` decorativo (`aria-hidden`) que antes tenía el emoji. El nombre accesible del botón no cambia.
- Si la imagen no carga, un gestor de errores la sustituye por el emoji (`data-fallback`).
- `width` y `height` reservan el espacio, para que no haya saltos. La imagen se muestra entera (`object-fit: contain`) sobre fondo blanco: el recorte cuadrado cortaba el pez, el pan, el ratón, la pila o el palo.
- El emoji y la imagen ocupan la misma caja (`min-height` igual al tamaño de la imagen). Sin ello, en Sonidos de Ling las etiquetas de las tarjetas con emoji quedaban más arriba que las de las tarjetas con foto.
- Se mantienen los iconos decorativos: menú de juegos, estado de Detección y dorso 🔊 de Memory.

**Créditos y revisión.**

- `public/creditos.html`, generada por `generar-banco.mjs`, lista las 60 imágenes publicadas: 52 con atribución obligatoria y 8 de dominio público o CC0. Se enlaza desde el pie («Créditos de las imágenes»). La tabla se desplaza dentro de una región enfocable en pantallas estrechas.
- `recursos/revision-estimulos/index.html` (interna, no se publica), generada por `tools/estimulos/revision-html.mjs`, muestra los 90 conceptos con emoji, imagen, juegos, revisión técnica, validación clínica, origen, autoría y licencia. Para verla: `node tools/serve.mjs . 5174` y abrir `http://127.0.0.1:5174/recursos/revision-estimulos/` (configuración `funcaudio-revision` de la vista previa).

**Herramientas nuevas o corregidas.**

- `tools/estimulos/incorporar-importacion.mjs`: pasa una importación al banco, con la revisión técnica de cada imagen. Nunca cambia la validación clínica.
- `tools/estimulos/revision-html.mjs`: página de revisión visual.
- `tools/estimulos/verificar-licencias.mjs`: vuelve a consultar en Commons la licencia de todas las imágenes del banco y la compara con la registrada. No modifica nada.
- `recursos/m08-trabajo/pick.mjs`: no encontraba `seleccion-m08.json` cuando la ruta tenía espacios («Proyecto Funcasor»). Al no encontrarlo, partía de una lista vacía y la habría sobrescrito. Ahora usa `fileURLToPath` y se detiene si falta el archivo.

**No cambia:** la lógica de los juegos, los niveles, las opciones, las respuestas, las puntuaciones ni los audios.

**Verificación de cierre (06/12/2026, servidor local, Playwright con Chrome).** Batería de `recursos/m08-trabajo/juegos.cjs`, más pruebas específicas de imágenes y capturas comparativas con la versión del commit `54fe943`.

| Escenario | Resultado |
|---|---|
| Con conexión | Los nueve juegos funcionan: audio, respuestas y feedback. 18 imágenes pintadas en la batería, ninguna rota |
| Sin conexión | Igual; ninguna petición sale de `127.0.0.1` |
| Fallo de audio | Mensaje de error y ronda sin contar, como en M-06; el reintento recupera el audio. Los dos únicos errores de consola son los sonidos forzados a fallar |
| Imágenes | Todas con `alt` vacío; ninguna rota; Ling mantiene el emoji en silencio y «¡qué rico!» |
| Imagen que falla | Se sustituye por el emoji (probado cambiando la ruta de una imagen de Identificación) |
| Banco | `generar-banco.mjs`: banco válido, sin opciones repetidas en ningún ejercicio (BE-02) |
| Exposición | `recursos/`, `datos/`, `tools/` y `docs/` devuelven 404 en el servidor que sirve `public/` |
| Página de revisión | 69 imágenes, ninguna rota |
| Las 60 imágenes, sin conexión | 60 de 60 se cargan y se decodifican desde el servidor local; ninguna petición externa |
| Memory | Las imágenes aparecen al girar las cartas |
| Fallo de carga de todas las imágenes | Identificación, Comprensión, Ling, Pares mínimos y Memoria auditiva muestran el emoji; ningún símbolo vacío y ningún error de JavaScript |
| Saltos de diseño (CLS) | 0 al pintar Identificación, Comprensión y Pares mínimos |
| Licencias | `verificar-licencias.mjs`: las 69 licencias coinciden con el registro y siguen admitidas |
| Atribuciones y créditos | 60 filas en `creditos.html`, 52 con atribución obligatoria; cada fila tiene la autoría, el archivo original y la licencia del banco. Ninguna autoría es un enlace, «Own work» ni una entidad HTML |
| Lógica clínica | Las 26 estructuras de datos de `script.js` (ejercicios, niveles, opciones, respuestas y puntuaciones) son idénticas a las de `54fe943`. De 108 funciones solo cambian las 7 de pintado |
| Regresiones visuales | Capturas de los nueve juegos antes y después, a 1280 y 390 px: sin desbordamiento horizontal ni errores de consola. Solo crece la altura donde una foto sustituye a un emoji. Se corrigió la alineación de Ling |

**Verificación en la preview de Netlify (06/12/2026, PR 6, commit `e7fd9d9`, despliegue `6b15ee5eb739abbe7ec532fc`).** URL: https://deploy-preview-6--funcasor-logopedia.netlify.app

| Comprobación | Resultado |
|---|---|
| Archivos servidos | 65 de 66 idénticos byte a byte al commit: `styles.css`, `script.js`, `estimulos-datos.js`, `robots.txt`, `sitemap.xml` y las 60 imágenes. No se sirve una versión antigua (TEC-08 no se repite) |
| Créditos | `creditos.html` solo difiere por las URL limpias de Netlify (`/#juegos`); el enlace del pie se reescribe a `/creditos`, que responde 200 |
| Exposición | `recursos/`, `datos/`, `docs/`, `tools/`, `ESTADO.md` y las imágenes pendientes devuelven 404 |
| Nueve juegos | Correctos con conexión, sin conexión y con fallo de audio; ninguna imagen rota; sin errores salvo los dos sonidos forzados a fallar |
| Red | Las únicas peticiones externas son las de la barra que Netlify inyecta en las previews |

**Pendiente.**

- Validación clínica de las 60 imágenes y decisiones sobre las 9 pendientes y los conceptos sin imagen (CLI-04).
- Fotos propias o ilustraciones para los conceptos sin candidata (cana, codo, lata, pelo, velo y foto).

## M-08.1 · Cinco imágenes más

- **Estado:** aprobada por el responsable y cerrada técnicamente el 07/12/2026. Commit `3652e3d`; verificación en la preview al final de M-09.
- **Tareas:** CLI-04 y TEC-04. Se documenta aparte de M-08, que ya estaba cerrada.
- **Archivos:** `public/images/estimulos/` (5 imágenes nuevas), `datos/estimulos.json`, `public/estimulos-datos.js`, `public/creditos.html` (generados), `docs/banco-estimulos/inventario-conceptos.csv`, `docs/licencias/imagenes-estimulos.csv`, `recursos/m08-trabajo/` (tandas 6 a 9, `seleccion-m08-1.json` y `decisiones-m08.json`) y `recursos/revision-estimulos/index.html`.

**Método.** Primero se revisaron las 9 imágenes pendientes y los 21 conceptos sin imagen frente al registro de EnLogopedia: no había ninguna más reutilizable. Después, cuatro tandas en Wikimedia Commons (fotos, fotos con fondo neutro, ilustraciones y una específica para «agua»), con hoja de contactos y revisión de cada candidata. Las dos primeras tandas devolvieron sobre todo marcas, personas e imágenes ajenas al concepto. Las licencias se volvieron a consultar al importar.

| Concepto | Antes | Ahora | Archivo original | Autoría | Licencia |
|---|---|---|---|---|---|
| manzana | Pendiente (cesta con muchas manzanas) | Una manzana roja sobre fondo blanco | File:Red Apple.jpg | Abhijit Tembhekar | CC BY 2.0 |
| copa | Pendiente (ocupaba poco espacio) | Copa sobre fondo blanco | File:Glass wine white background.jpg | Paolo Neo | Dominio público |
| pila | Pendiente (marca visible) | Ilustración de una pila | File:Battery-303889.svg | ClkerFreeVectorImages | CC0 |
| carta | Pendiente (texto en alemán) | Ilustración de un sobre con carta | File:Paomedia small-n-flat envelope-letter.svg | paomedia | CC0 |
| agua | Pendiente (vaso visto desde arriba) | Grifo con agua corriendo | File:Flowingtap.jpg | Thegreenj | CC BY-SA 3.0 |

- **Notas para CLI-04:** la copa contiene vino blanco, así que conviene valorar una copa vacía para población infantil; los colores de la pila recuerdan a una marca conocida, aunque no la muestran.
- Las cinco imágenes pendientes sustituidas se retiraron de `recursos/estimulos-pendientes/`.
- **Banco tras M-08.1:** 65 imágenes aptas, 4 pendientes (bata, gasa, palo y pata) y 21 conceptos sin imagen. Ninguna está validada clínicamente.
- **Siguen con emoji** los 16 conceptos pendientes de revisión clínica (bala, basta, cata, cloro, coro, cota, foto, paga, pena, pisa, plaga, presa, prisa, saco, «¡qué rico!» y silencio) y los 5 sin candidata válida (cana, codo, lata, pelo y velo). El emoji sigue como reserva si una imagen no carga.
- **Se mantienen los iconos funcionales:** 🔊 en las cartas de Memory del modo «Solo escuchando» y el estado de Detección («🔊 Hay sonido» y «⏸ No hay sonido»), que depende de CLI-01.
- **Créditos:** 65 filas, 54 con atribución obligatoria y 11 de dominio público o CC0.
- **No cambia:** conceptos, opciones, respuestas, niveles ni puntuaciones. La estructura del banco, sin los campos de imagen, es idéntica a la de `effd602`.

## M-09 · Modernización del diseño visual

- **Estado:** aprobada por el responsable y cerrada técnicamente el 07/12/2026. Commit `aae6cf0`, independiente del de M-08.1. La documentación va en un commit aparte.
- **Objetivo:** que FUNCAUDIO se perciba como una plataforma profesional de rehabilitación auditiva, conservando la paleta, el logotipo y la información institucional de Funcasor. Las decisiones de diseño están en [`diseno-m09.md`](diseno-m09.md).
- **Archivos:**
  - `public/styles.css`: reescrito como sistema visual (variables, tipografía, componentes y puntos de corte);
  - `public/index.html`: precarga de fuentes, marca con subtítulo, tarjeta decorativa en la portada, iconos SVG en el menú de juegos, feedback antes del volumen, bloque propio de autoría en el pie y `type="text"` en dos campos;
  - `public/fonts/`: Plus Jakarta Sans y Public Sans (WOFF2, OFL 1.1) con sus licencias;
  - `tools/estimulos/generar-banco.mjs` y `public/creditos.html`: nueva plantilla de créditos con una sección de tipografías;
  - `recursos/m08-trabajo/juegos.cjs`: la batería acepta `URL_BASE` para probar la preview;
  - `recursos/m09-trabajo/`: scripts de pruebas, resultados y comparativa (no se publica). Las capturas (unos 22 MB) no se versionan: están en `.gitignore` y se regeneran con `capturas.cjs`.
- **No cambia:** `public/script.js` (sin diferencias), los identificadores y atributos `data-*` del HTML, los conceptos, las respuestas, las puntuaciones, los niveles, la lógica clínica, los audios ni el ruido de fondo. Las 60 imágenes de M-08 y sus créditos se conservan.

**Cambios principales.**

- Tipografía local con licencia OFL, sin peticiones externas. Las familias de Fontshare con licencia ITF FFL se descartaron por las condiciones de esa licencia.
- Se rediseñan la cabecera, la portada, el mapa de las islas, el recorrido de Erber, el catálogo de juegos, el contacto, el pie y los créditos.
- **Mapa de las islas:** las etiquetas estaban colocadas en porcentajes del contenedor, no de la ilustración, así que se desplazaban según el ancho: La Palma quedaba debajo de El Hierro, Tenerife tapaba su isla y Gran Canaria quedaba muy abajo. Ahora la ilustración va en un marco con su proporción y cada etiqueta queda junto a su isla (La Palma encima; Tenerife y Gran Canaria debajo; en mapas de 560 px o menos, Gran Canaria encima). Sin solapes de 320 a 1920 px.
- **Pie:** la información institucional de Funcasor queda separada de la autoría y el desarrollo, que pasan a un bloque propio con el texto original.
- **Juegos:**
  - escenario amplio y consignas con icono;
  - tarjetas de respuesta comunes, con la imagen entera en un marco 4:3;
  - botón de reproducir destacado e interruptores con casilla;
  - marcadores con cifras tabulares;
  - feedback con icono y texto, nunca solo con color.
- **Memory:**
  - dorso con la «F» de Funcasor;
  - giro al destapar, giro breve al volver a taparse y pulso verde al acertar.

  Todo se hace con CSS, sobre las clases que ya pone `script.js`. Con movimiento reducido no hay animaciones.

**Accesibilidad aplicada desde el diseño.** Son comprobaciones preventivas y no sustituyen la auditoría formal.

- **Contraste calculado** para cada combinación nueva:
  - texto secundario: 6,39:1;
  - rosa de texto: 6,1:1 o más;
  - blanco sobre el rosa de los botones: 4,95:1;
  - feedback: 5,53:1 y 5,88:1;
  - bordes de tarjetas y controles: 3:1 o más.
- **Foco:** visible, de 3 px en rosa oscuro, y no queda tapado por la cabecera fija.
- **Objetivos:** de 24 px o más; la casilla de privacidad pasa de 22 a 24 px.
- **Reflow:** sin desbordamiento a 320 px, ni con el texto al 200 % a 640 px.
- **Preferencias del sistema:** `prefers-reduced-motion` anula las transiciones y animaciones, y `forced-colors` mantiene los bordes y el foco.
- **Etiqueta en el nombre:** el enlace de la marca tenía un `aria-label` distinto del texto visible. Ahora el nombre accesible empieza por el texto visible (2.5.3).

**Verificación (07/12/2026, servidor local, Playwright con Chrome).** Se compara con la versión de `effd602`, servida aparte.

| Prueba | Antes (`effd602`) | Después (M-09) |
|---|---|---|
| Batería de los nueve juegos con conexión, sin conexión y con fallo de audio | Correcta | Correcta: mismos audios, respuestas, reinicios y puntuaciones. Sin errores de consola salvo los dos sonidos forzados a fallar, y ninguna petición externa |
| axe-core (WCAG 2.0 a 2.2, A y AA) en la portada, los nueve juegos a 1280 y 390 px y los créditos | `label-content-name-mismatch` en la marca, en Ling y en «Borrar último» | Solo en Ling y «Borrar último», que genera `script.js` (FUN-A11Y-07) |
| HTML CodeSniffer (WCAG2AA, errores) | La herramienta fallaba por los campos sin `type` | 0 errores |
| Objetivos menores de 24 px | 2 | 0 |
| Foco no visible o tapado | 0 | 0 |
| Reflow a 320 px | Sin desbordamiento | Sin desbordamiento |
| Texto al 200 % a 640 px | Con desbordamiento | Sin desbordamiento |
| Animaciones con movimiento reducido | 1 (anillo de la portada) | 0 |
| Imágenes | 60 de 60 | 65 de 65 sin conexión y CLS 0. Si todas fallan, el emoji aparece en todos los juegos |
| Puntuación de Memory con y sin movimiento reducido | — | Idéntica en la misma secuencia («Parejas: 1/3 · Movimientos: 2») |

- **Capturas comparativas:** `recursos/m09-trabajo/capturas/antes/` y `despues/`, con 35 cada una:
  - la página completa a 320, 390, 768, 1024, 1280 y 1920 px;
  - los nueve juegos a 390, 768 y 1280 px;
  - los créditos a 390 y 1280 px.

  La vista lado a lado está en `recursos/m09-trabajo/comparativa.html` (configuración `funcaudio-revision`, `http://127.0.0.1:5174/recursos/m09-trabajo/comparativa.html`).
- **Resultados en bruto:** `recursos/m09-trabajo/accesibilidad-antes.json`, `accesibilidad-despues.json` y `bateria/`.

**Verificación en la preview de Netlify (07/12/2026, PR 6, commit `aae6cf0`, despliegue `6b169ce35e357604fdc9df2c`).** URL: https://deploy-preview-6--funcasor-logopedia.netlify.app

| Comprobación | Resultado |
|---|---|
| Archivos servidos | Los 93 archivos de `public/` coinciden byte a byte con el commit, salvo `index.html` y `creditos.html`, que solo difieren por lo que añade Netlify: procesado del formulario, URL limpias (`/creditos`, `/#juegos`) y la barra de las previews. No se sirve ninguna versión antigua |
| Nueve juegos | Correctos con conexión, sin conexión y con fallo de audio (el reintento recupera el audio); ninguna imagen rota; sin errores de JavaScript salvo los dos sonidos forzados a fallar |
| Imágenes | Las 65 imágenes servidas son idénticas a las del commit |
| Fuentes locales | Se cargan Plus Jakarta Sans y Public Sans desde `/fonts/` (`font/woff2`); ninguna petición a servicios de fuentes |
| Memory | Dorso con la «F», giro al destapar, pulso al acertar y marcador correcto |
| Pie | Bloque «Autoría y desarrollo» separado de la información institucional, con el texto original |
| Mapa | Etiquetas junto a su isla, sin solapes |
| Créditos | `/creditos` responde 200, 65 filas, sección de tipografías y licencias OFL accesibles (200) |
| Exposición | `recursos/`, `datos/`, `docs/`, `tools/`, `ESTADO.md` y las imágenes pendientes devuelven 404 |
| Red | Las únicas peticiones externas son las de la barra que Netlify inyecta en las previews |

**Pendiente.**

- FUN-A11Y-07, sobre los nombres accesibles de Ling y «Borrar último»: requiere tocar `script.js`, fuera del alcance de M-09.
- Auditoría formal WCAG 2.2 AA y validación con NVDA.
- LEG-01 y CLI-04 siguen abiertas.

## M-09.1 · Refinamiento visual y cabecera flotante

- **Estado:** aprobada y cerrada técnicamente el 10/12/2026 (`4507d36`). La publicación pasa a depender de M-10 y de la aprobación final del responsable.
- **Objetivo:** elevar la calidad visual del panel de juegos y de la navegación sin rehacer M-09. Las decisiones de diseño están en [`diseno-m09.md`](diseno-m09.md), sección M-09.1.
- **Archivos:**
  - `public/styles.css`: nueva cabecera flotante y bloque «M-09.1 · Refinamiento visual» antes de las reglas de movimiento reducido;
  - `public/index.html`: estructura de la cabecera (`site-header-bar`, botón «Menú», lista de enlaces y botón «Empezar ejercicios»), clase `js` en el `<head>` y carga de `nav.js`;
  - `public/nav.js` (nuevo, 3 KB): menú desplegable, sombra al desplazarse y `aria-current` de la sección visible. Independiente de `script.js`;
  - `recursos/m09-trabajo/`: `cabecera.cjs` y sus resultados, `comparativa-m091.cjs` y `.html`, `accesibilidad-m091.json` y `bateria-m091/`. Las capturas no se versionan.
- **No cambia:** `public/script.js`, `public/estimulos-datos.js` y `datos/` (sin diferencias), los identificadores y atributos `data-*` de los juegos, los estímulos, niveles, respuestas, puntuaciones, audio y ruido. Las 65 imágenes, sus licencias y créditos, el fallback a emoji, el Memory con la «F» y la autoría separada del pie se conservan.

**Cambios.**

- **Cabecera flotante** inspirada en el rediseño de Comer con Gusto (solo estilo y navegación): píldora centrada y separada de los bordes, blanco al 84 % con desenfoque, borde fino, sombra progresiva al desplazarse, enlaces centrados con subrayado animado y botón principal «Empezar ejercicios» (lleva a los juegos). En 980 px o menos, menú desplegable en un panel redondeado con `aria-expanded`, cierre con Escape (devuelve el foco), al elegir un enlace, al pulsar fuera y al salir el foco. Sin JavaScript se ve la navegación completa. La cabecera sigue visible en tableta y móvil, con `scroll-padding-top` ajustado.
- **Color por habilidad** en el panel de juegos (Erber en azul, con barra de fase 1-5; otros juegos en verde azulado): franja superior, antetítulo en cápsula, borde de las tarjetas y marcadores.
- **Fotografías más grandes** en un paspartú blanco con filete (hasta 290 px en Identificación y Comprensión), sin recortes.
- **Condiciones de escucha** reorganizadas como tarjeta de preparación de la sesión.
- **Marcadores y feedback** más legibles: marcador de 1 rem con filete del color de la habilidad; banda de feedback de 64 px con icono de 38 px y filete lateral por estado (neutro, acierto y reintento), nunca solo con color.
- **Corrección:** en el catálogo, «Reconocimiento» se partía en «Reconocimient-o» a 1280 px. Ya no se parten las palabras.

**Verificación (10/12/2026, servidor local, Playwright con Chrome).** «Antes» es M-09 (`bf7d782`).

| Prueba | Antes (M-09) | Después (M-09.1) |
|---|---|---|
| Batería de los nueve juegos con conexión, sin conexión y con fallo de audio | Correcta | Correcta: misma estructura de resultados, sin imágenes rotas ni peticiones externas, sin errores salvo los dos sonidos forzados a fallar; el reintento recupera el audio |
| Imágenes | 65 de 65, CLS 0, emoji si fallan | 65 de 65 sin conexión, CLS 0 y emoji en todos los juegos si fallan |
| axe-core (WCAG 2.0 a 2.2, A y AA) | Solo FUN-A11Y-07 (Ling y «Borrar último») | Igual: solo FUN-A11Y-07 |
| HTML CodeSniffer (WCAG2AA, errores) | 0 | 0 |
| Objetivos menores de 24 px / foco no visible o tapado | 0 / 0 | 0 / 0 |
| Reflow a 320 px y texto al 200 % | Sin desbordamiento | Sin desbordamiento |
| Animaciones con movimiento reducido | 0 | 0 (también al abrir el menú) |
| Cabecera (`cabecera.cjs`) a 320, 390, 768, 1024, 1280 y 1920 px | — | Sin desbordamiento ni solapes; menú con `aria-expanded`, Escape, Tab, clic en enlace y clic fuera correctos; enlaces del menú de 56 px; sombra al desplazarse; `aria-current` correcto; 136-148 elementos recorridos con el tabulador por ancho y ninguno tapado por la píldora; «Empezar ejercicios» deja el título de juegos por debajo de la cabecera; sin JavaScript, los cinco enlaces visibles |

- **Capturas:** `recursos/m09-trabajo/capturas/m091-antes/` y `m091-despues/` (35 cada una, a 320, 390, 768, 1024, 1280 y 1920 px, juegos a 390, 768 y 1280 px y créditos) y `m091-cabecera/` (10). Vista lado a lado: `recursos/m09-trabajo/comparativa-m091.html` (configuración `funcaudio-revision`). Se regeneran con `capturas.cjs <ruta> m091-despues` y `cabecera.cjs <ruta> recursos/m09-trabajo/capturas/m091-cabecera`.

**Verificación en la preview de Netlify (10/12/2026, PR 6):** commit `4507d36`, despliegue `6b1aac133b34779cbffa5adb`, «Deploy Preview ready!», https://deploy-preview-6--funcasor-logopedia.netlify.app. Los 92 archivos de `public/` distintos de las páginas HTML (CSS, `nav.js`, `script.js`, datos, las 65 imágenes y las fuentes) son idénticos al commit (SHA-256), así que no se repite TEC-08; `index.html` y `creditos.html` solo difieren por lo que añade Netlify (formulario procesado, `/creditos` y la barra de las previews). Nueve juegos correctos en los tres modos, sin imágenes rotas y sin errores salvo los dos sonidos forzados a fallar; `cabecera.cjs` sin problemas a los seis anchos; `/creditos` responde 200 y las rutas internas (`recursos/`, `datos/`, `docs/`, `tools/`, `ESTADO.md`) devuelven 404. Las únicas peticiones externas son las de la barra de Netlify. Comprobación con `recursos/m09-trabajo/verificar-preview.sh`.

**Pendiente.** FUN-A11Y-07, la auditoría formal WCAG 2.2 AA con NVDA, LEG-01 y CLI-04.

## M-10 · Versión experimental: formulario desactivado y avisos

- **Estado:** aplicada el 10/12/2026. Prepara la fusión del PR 6, que espera la aprobación final del responsable.
- **Motivo:** nuevo enfoque de desarrollo (10/12/2026). FUNCAUDIO es un proyecto experimental personal que se usa como apoyo en las sesiones; los requisitos de una publicación institucional definitiva no deben bloquear las versiones experimentales, pero no se recogen datos personales sin la información de LEG-01.
- **Archivos:**
  - `public/index.html`: el `<form>` «solicitud-cita» se sustituye por la tarjeta «Cómo pedir cita»; etiqueta «Versión experimental» en el catálogo; nota en el bloque de autoría del pie;
  - `public/script.js`: `contactForm?.addEventListener` en los tres manejadores del formulario (sin formulario, el script fallaba antes de iniciar los juegos);
  - `public/styles.css`: bloque «Versión experimental» (tarjeta de pasos, aviso y etiqueta). Los estilos del formulario se conservan sin uso;
  - `recursos/formulario-cita/`: `formulario.html`, `validacion.js` (copia de referencia), `README.md` con los pasos para recuperarlo y `pruebas/`.
- **No cambia:** la lógica clínica, los juegos, las 65 imágenes, el audio, el diseño de M-09.1 ni los datos de contacto institucionales.

**Verificación (10/12/2026, servidor local).**

| Prueba | Resultado |
|---|---|
| Recogida de datos | 0 formularios, 0 campos fuera de los juegos y 0 atributos de Netlify Forms (`data-netlify`, `netlify-honeypot`, `form-name`) en `index.html` y `creditos.html` |
| Batería de los nueve juegos (tres modos) | Correcta, sin errores salvo los dos sonidos forzados a fallar y sin peticiones externas |
| Imágenes | 65 de 65 sin conexión, CLS 0; emoji en todos los juegos si fallan |
| axe-core / HTML CodeSniffer | Solo FUN-A11Y-07 (conocida) / 0 errores |
| Objetivos, foco, reflow a 320 px, texto al 200 %, movimiento reducido | Sin incidencias |
| Cabecera (`cabecera.cjs`) | Sin problemas a 320, 390, 768, 1024, 1280 y 1920 px |

**Hallazgo (TEC-09).** Producción sirve `e7fd9d9` (M-08), con el formulario activo, en lugar de `main`. Al fusionar el PR 6 y publicar `main`, el formulario desaparece de producción. Quedan en el panel de Netlify la revisión de los envíos que pudiera haber y la desactivación de la detección de formularios.

**Pendiente tras M-10.** LEG-01, LEG-02, LEG-03, LEG-04, TEC-03, TEC-09, CLI-04, FUN-A11Y-07 y la auditoría formal WCAG 2.2 AA. M-11 resuelve después FUN-A11Y-07 técnicamente, a falta de validación final con NVDA.

## M-11 · Nombres accesibles de Ling y Memoria auditiva

- **Estado:** aplicada, verificada y subida el 11/12/2026 (commit `b57a1b8`).
- **Tarea:** FUN-A11Y-07 (WCAG 2.2, criterio 2.5.3 Etiqueta en el nombre).
- **Archivo:** `public/script.js`.
- **Cambio:** «Borrar último» conserva ese comienzo en su nombre accesible, y cada opción de Ling incluye en el mismo orden la letra, el fonema y el ejemplo que se ven en la tarjeta.
- **No cambia:** lógica clínica, estímulos, respuestas, audio, niveles ni puntuaciones.
- **Verificación local (11/12/2026):** axe-core sin infracciones; HTML CodeSniffer sin errores; objetivos de 24 px, foco, reflow a 320 px, texto al 200 % y movimiento reducido correctos. Los nueve juegos pasan la batería en modo normal, sin conexión y con fallo de audio; el reintento recupera el sonido. Queda pendiente la validación final con NVDA dentro de la auditoría formal.

## M-12 · Idioma de los nombres de archivo en los créditos

- **Tarea:** FUN-A11Y-09 (WCAG 2.2, criterio 3.1.2 Idioma de las partes).
- **Archivos:** `tools/estimulos/generar-banco.mjs` y `public/creditos.html`.
- **Cambio:** se elimina el `lang="en"` fijo de los enlaces a archivos originales. Los nombres propios de archivo pueden estar en distintos idiomas y se conservan completos para acreditar su procedencia, sin declarar un idioma incorrecto.
- **Verificación local (11/12/2026):** banco válido (90 conceptos y 127 usos); página regenerada; axe-core sin infracciones; HTML CodeSniffer sin errores; objetivos, foco, reflow a 320 px, texto al 200 % y movimiento reducido correctos.

## M-13 · Espaciado, foco y colores forzados

Aprobación técnica del 11/12/2026. CSS registrado en `c1dcfc8`. El enfoque del título desde una fase comparte el código de transición de M-14.

- FUN-A11Y-10. El panel puede reducir su ancho sin expandir la columna ni sacar controles del área visible. Las etiquetas y botones pueden redistribuirse. La cabecera de escritorio también permite el ajuste de texto bajo espaciado ampliado.
- Las fases de Erber enfocan el título del ejercicio al llevar a la sección de juegos. En colores forzados, los selectores recuperan la flecha nativa y el foco usa un color del sistema.
- Verificación en Chrome con seis anchos de 320 a 1920 px, los nueve juegos y los cuatro ajustes de 1.4.12 simultáneos, con y sin colores forzados. La comprobación de tema nativo y NVDA sigue pendiente.

## M-14 · Avance entre ejercicios y exposición en Memory

Aprobación técnica del 11/12/2026. La revisión de cierre verificó la cancelación al reiniciar, cambiar de nivel, cambiar de juego y sustituir un plazo pendiente.

- FUN-A11Y-08. «Prepara la sesión» ofrece avance manual por defecto o automático a 2,2, 5 y 10 s. En manual el mensaje se mantiene hasta avanzar o iniciar otra acción pertinente. El botón «Siguiente ejercicio» lleva el foco a la reproducción de la nueva ronda.
- Memory ofrece los plazos originales (1,4 s y 2 s en escucha), 3, 5 o 10 s, y ocultación manual. Se mantiene el bloqueo de la tercera carta hasta resolver la pareja. Las preferencias duran mientras la página está abierta.
- Los temporizadores se cancelan al cambiar de ronda o juego. Cambiar una preferencia mientras hay una transición pendiente aplica el nuevo plazo desde el cambio. El anuncio de feedback con NVDA sigue pendiente.
- Evidencia local en `recursos/m09-trabajo/temporizacion.cjs`. Las capturas se guardan bajo `recursos/m09-trabajo/capturas/m13-m14/`.

## M-15 · Fiabilidad de audio y preparación de sesión

Aprobada para cierre técnico y publicación experimental el 11/12/2026.

- Implementada localmente para revisión. AudioContext se inicia desde una interacción y debe estar en `running`. Una reproducción nueva invalida el intento anterior antes de preparar el audio. Una interrupción cancela sonido y ruido, y un fallo deja las respuestas deshabilitadas hasta repetir con éxito.
- Memory de escucha conserva una sola carta pendiente, boca abajo y sin movimiento. La repetición de su pista usa la misma carta. El movimiento se registra con dos cartas cuyas pistas terminaron. Se mantienen los plazos configurados de M-14 una vez resuelta la pareja.
- «Prepara la sesión» incluye pruebas voluntarias de sonido y voz, selección de voz española y velocidad inicial 0,82. La prueba completada solicita confirmar que se ha oído. Se prefiere una voz local y se refresca el catálogo con `voiceschanged`.
- Baterías locales: nueve juegos en normal, sin conexión simulada y con fallo de recursos; suspensión, cierre, reintento, fallo del ruido, catálogo que se llena y recuperación de Memory en `audio-fiabilidad.cjs`; plazos, puntuación y espaciado en `temporizacion.cjs`; 65 imágenes con fallback; axe-core y HTML CodeSniffer. La voz en las pruebas funcionales está simulada. La causa de la incidencia real del 10/12 sigue abierta.

## M-16 · Selección de voces del dispositivo

Aprobada para cierre técnico y publicación experimental el 11/12/2026.

- 19 estímulos reales, dos juegos de muestras pregeneradas (DaveFX y Dora) y comparación con el catálogo de voz del navegador. Se ejecuta localmente y sus WAV se excluyen de Git y de `public/`.
- Decisión tras la escucha: mantener Helena, Laura y Pablo y el selector de voces españolas del dispositivo. Si faltan se informa en el panel. Si desaparece la voz seleccionada, se conserva su selección como no disponible y se pide reintentar con una elección expresa. El intento conserva la voz y la velocidad iniciales durante las secuencias. Se descartan Piper, Kokoro, grabaciones propias y servicios de pago. No se generará un banco externo en esta fase. El [piloto interno](../recursos/m16-trabajo/README.md) conserva la evidencia. Ling sigue con sus sonidos actuales.

## Cierre local de M-15 · Precarga y favicon

- Precarga silenciosa en dos colas asíncronas. Se priorizan murmullo, sonidos cortos y los buffers de Ling. Las peticiones comparten su promesa por URL y un fallo deja el recurso disponible para reintento. Los 12 originales suman 15.120.457 bytes y, en Chrome, sus buffers decodificados ocupan 43.983.000 bytes. El contexto offline no emite sonido ni desbloquea el contexto de salida.
- «Empezar ejercicios» y los selectores de fase o juego intentan activar el audio con el gesto real. Se comparte `resume()` por contexto y se exige estado `running`. Preparación, activación, voz y prueba audible tienen estados separados. Si falla la lluvia se invalida el intento, sin sustituirla por otro ruido.
- Favicon SVG en portada, créditos y su generador. Se reutilizó la geometría y los colores muestreados de la marca de cabecera, con base blanca y un nombre de recurso nuevo para independizarlo de la caché del icono anterior. La portada, la cabecera y Memory conservan sus gráficos.

## Modificaciones propuestas, no aplicadas

- **Apoyos visuales configurables en Detección** (CLI-01). Pendiente de decisión terapéutica.
- **Grabaciones de voz real para Ling** (CLI-02). Mejora futura.
- **Información de privacidad del formulario** (LEG-01). A la espera del texto de Funcasor.
- **Selección de voces locales para la voz sintética** (TEC-07).
- **Evolución de la arquitectura.** Ver [`propuestas-evolucion.md`](propuestas-evolucion.md).
