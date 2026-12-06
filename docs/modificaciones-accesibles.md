# Registro de modificaciones

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Actualizado: 02/12/2026

Cada modificación se identifica como `M-XX`, con numeración correlativa que no se reutiliza. Se enlaza con las incidencias `FUN-A11Y-XX` y con las tareas `TEC`, `LEG` y `CLI` de [`seguimiento-wcag22.md`](seguimiento-wcag22.md).

Criterios de trabajo:

- Se prioriza HTML semántico y CSS. JavaScript solo se usa cuando hace falta.
- Se mantiene la estética actual.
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
| M-07 | Contenido | Banco común de estímulos en JSON | CLI-04, EV-05 | Ver la propuesta | Propuesta |
| M-08 | Contenido | Fotografías e ilustraciones en lugar de los emojis terapéuticos | CLI-04, BE-01 a BE-14 | Ver la propuesta | Propuesta, con muestra |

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
## Modificaciones propuestas, no aplicadas

- **Apoyos visuales configurables en Detección** (CLI-01). Pendiente de decisión terapéutica.
- **Grabaciones de voz real para Ling** (CLI-02). Mejora futura.
- **Información de privacidad del formulario** (LEG-01). A la espera del texto de Funcasor.
- **Selección de voces locales para la voz sintética** (TEC-07).
- **M-07 y M-08: banco unificado de estímulos e imágenes** (CLI-04, EV-05). Estudio en [`estudio-banco-estimulos.md`](estudio-banco-estimulos.md) y propuesta de implementación con muestra en [`propuesta-m07-m08.md`](propuesta-m07-m08.md).
- **Evolución de la arquitectura.** Ver [`propuestas-evolucion.md`](propuestas-evolucion.md).
