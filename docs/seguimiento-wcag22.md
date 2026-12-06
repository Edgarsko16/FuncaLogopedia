# Seguimiento WCAG 2.2 AA

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Nivel objetivo: WCAG 2.2 AA
Actualizado: 06/12/2026
Estado: preparación. La auditoría completa no ha empezado, y este documento no acredita conformidad.

## Cómo se usa

**Identificadores.** La numeración es correlativa y no se reutiliza; un id reclasificado queda retirado con referencia a su nuevo id.

| Prefijo | Uso |
|---|---|
| `FUN-A11Y-XX` | Incumplimientos de WCAG 2.2 AA, confirmados o por confirmar |
| `TEC-XX` | Tareas técnicas: entorno, despliegue, rendimiento o seguridad |
| `LEG-XX` | Tareas legales. Las aporta o confirma Funcasor; no se redacta contenido legal propio |
| `CLI-XX` | Mejoras clínicas o terapéuticas. Requieren decisión del equipo de logopedia |
| `M-XX` | Modificaciones aplicadas, en [`modificaciones-accesibles.md`](modificaciones-accesibles.md) |

**Severidad (solo FUN-A11Y).** Crítica: impide completar una tarea. Alta: la dificulta mucho. Media: hay barrera, pero existe alternativa. Baja: mejora.

**Estados de incidencia o tarea.** Abierta, En curso, Resuelta (pendiente de verificar) y Verificada.

**Estados de criterio.** Sin auditar, No aplica (provisional), Cumple, No cumple y En seguimiento. Un «Cumple» solo se anota tras la auditoría y con su evidencia.

**Entornos de verificación.** Primero en local (`npm run serve`, que sirve `public/`), después validación en la preview de Netlify, y al final NVDA.

## Incidencias de accesibilidad (WCAG)

| Id | Descripción | Criterios | Severidad | Estado | Modificación |
|---|---|---|---|---|---|
| FUN-A11Y-01 | El campo «Correo o teléfono» se marcaba como no válido (`aria-invalid`) pero no mostraba ni anunciaba ningún mensaje: el script buscaba `#contacto-dato-error` y el elemento se llamaba `contacto-error`. | 3.3.1, 3.3.3, 1.3.1 | Alta | Resuelta. Verificada en local antes y después de M-05; pendiente de la validación final con NVDA. | M-01 |
| FUN-A11Y-02 | Retirada: reclasificada como **LEG-01**. | — | — | — | — |
| FUN-A11Y-03 | Retirada: reclasificada como **TEC-01**. | — | — | — | — |
| FUN-A11Y-04 | Retirada: reclasificada como **CLI-01**. | — | — | — | — |
| FUN-A11Y-05 | Retirada: reclasificada como **CLI-02**. | — | — | — | — |
| FUN-A11Y-06 | El campo «Correo o teléfono» declara `autocomplete="email"` pero admite también un teléfono. Posible incumplimiento, porque el propósito declarado no coincide del todo con el uso. Se confirmará en la auditoría. | 1.3.5 | Baja | Abierta, por confirmar | — |

## Tareas fuera de WCAG

Estos hallazgos no son incumplimientos de WCAG 2.2 AA. Se mantienen con toda su información para no perder la trazabilidad.

### Técnicas

| Id | Antes | Descripción | Prioridad | Estado | Modificación |
|---|---|---|---|---|---|
| TEC-01 | FUN-A11Y-03 | Netlify publicaba la carpeta raíz, así que la documentación interna y los archivos de desarrollo eran públicos. Comprobado: `/docs/pendientes.md` devolvía 200 en la preview del PR 6; `.claude/` devolvía 404. | Alta, bloquea la publicación | Resuelta. Verificada en local y en la preview del PR 6 (commit `43cd87f`, 02/12/2026): todas las rutas internas devuelven 404. | M-05 |
| TEC-02 | — (diagnóstico del 02/12/2026) | `.claude/launch.json` apuntaba a rutas temporales e inexistentes de otra sesión y versionaba rutas personales absolutas. | Media | Resuelta | M-02, M-05 |
| TEC-03 | Histórico, `pendientes.md` | Netlify Forms: confirmar el correo receptor, activar la detección de formularios y hacer un envío de prueba tras desplegar. No se hacen envíos reales sin aprobación. Indicio en la preview del PR 6 (02/12/2026): Netlify sirve el formulario sin `data-netlify` ni `netlify-honeypot` y con los campos `form-name` y `bot-field`, lo habitual cuando la detección lo procesa. Falta confirmarlo en el panel y hacer el envío de prueba. | Alta antes de publicar | Abierta | — |
| TEC-04 | Histórico, `pendientes.md` | Generar imágenes WebP o AVIF y variantes adaptables. Las 60 imágenes de estímulos ya son WebP de 480 px (M-08). Falta el logotipo y las imágenes de la portada. | Baja | En curso | M-08 |
| TEC-05 | Diagnóstico del 02/12/2026 | `islas-canarias.png` e `islas-canarias-source.png` se publicaban sin usarse. Ahora están sin publicar en `recursos/imagenes-sin-uso/`. Decisión del 02/12/2026: se conservan en `recursos/` sin publicar. | Baja | Resuelta | M-05 |
| TEC-06 | H-05 (`propuestas-evolucion.md`) | Los sonidos cotidianos se sustituían por síntesis cuando `navigator.onLine` era falso, aunque los archivos fueran locales, y también, sin avisar, cuando un archivo fallaba. | Alta | Resuelta. Verificada en local con y sin conexión y con fallos de carga simulados (02/12/2026). | M-06 |
| TEC-07 | Estudio de M-06 (02/12/2026) | `speak()` elige la primera voz en español que ofrece el navegador. En Chrome algunas voces («Google español») funcionan en red. Sin conexión, Identificación, Comprensión, Pares mínimos, Memoria auditiva (palabras y números) y Memory podrían no oírse si esa es la voz elegida. Propuesta: priorizar voces con `localService` y avisar si solo hay voces en red. Las pruebas automáticas simulan la voz, así que no lo cubren. | Media | Abierta, pendiente de comprobar en dispositivos reales | — |
| TEC-08 | Verificación de M-06 (02/12/2026) | El despliegue de la preview del PR 6 para el commit `5563eb5` sirve el `script.js` anterior (idéntico al de `a1441b1`), aunque Netlify lo marca como correcto. Hay que volver a desplegar y comprobar que la preview incluye M-06. | Media | Resuelta el 02/12/2026 (reintento sin caché). Se repite la comprobación tras cada push; el 06/12/2026, para M-08 (`e7fd9d9`), los archivos servidos coinciden con el commit | — |

### Legales

| Id | Antes | Descripción | Prioridad | Estado |
|---|---|---|---|---|
| LEG-01 | FUN-A11Y-02 | El formulario recoge datos personales sin información básica de privacidad (responsable, finalidad, base jurídica, conservación, derechos) y sin enlace a una política. La casilla dice «Acepto que Funcasor use los datos…», pero no hay información a la que remita. Funcasor debe aportar o confirmar el texto. Cuando se incorpore, se revisará su presentación accesible (criterios 3.3.2 y 2.4.4). Comprobado el 02/12/2026: producción (`main`) no tiene formulario, así que fusionar el PR 6 lo publicaría por primera vez sin esa información. Por eso el PR no se fusiona. | Alta, bloquea la publicación y la fusión del PR 6 | Abierta, a la espera de Funcasor |
| LEG-02 | Histórico, `pendientes.md` | No mostrar el símbolo de AENOR hasta recibir el archivo autorizado y confirmar el alcance y la vigencia de la certificación. | Media | Abierta |

### Mejoras clínicas

| Id | Antes | Descripción | Estado |
|---|---|---|---|
| CLI-01 | FUN-A11Y-04 | En Detección, al reproducir aparece «🔊 Hay sonido» o «⏸ No hay sonido» antes de responder. Es un apoyo visual intencionado, pero desvela la respuesta. Propuesta: que sea configurable (por ejemplo, mostrarlo solo después de responder o activarlo a criterio del profesional). Relación con WCAG: los criterios 1.1.1 y 1.2.1 contemplan excepciones para pruebas o ejercicios sensoriales; se documentará la decisión en la auditoría. | Abierta, pendiente del equipo de logopedia |
| CLI-02 | FUN-A11Y-05 | Los sonidos de Ling son sintéticos y provisionales; la propia web lo indica. Mejora: sustituirlos por grabaciones de voz real con transcripción equivalente. | Abierta, mejora futura |
| CLI-03 | Histórico, `pendientes.md` | Validar con personas usuarias y con el equipo los textos en lectura fácil y la utilidad de los iconos. | Abierta |
| CLI-04 | Estudio del banco de estímulos (02/12/2026) | Revisar los hallazgos BE-01 a BE-14 de [`estudio-banco-estimulos.md`](estudio-banco-estimulos.md): «mesa» representada con una silla o un plato, emojis compartidos por palabras distintas, «moto» y «motocicleta», «cama» y «cuna», y pictogramas ambiguos. Decidir además entre emoji, fotografía o pictograma. M-07 y M-08 aplicadas; M-08 cerrada técnicamente el 06/12/2026. 60 imágenes en los juegos (revisión técnica apta), 9 pendientes y 21 conceptos sin imagen. Ninguna está validada clínicamente. Revisión en `recursos/revision-estimulos/` (ver M-08 en [`modificaciones-accesibles.md`](modificaciones-accesibles.md)). | Abierta, pendiente del equipo de logopedia |

## Criterios WCAG 2.2 A y AA

Hay 55 criterios aplicables. El 4.1.1 Procesamiento queda obsoleto en WCAG 2.2. «Observaciones previas» recoge lo visto en el diagnóstico y las verificaciones del 02/12/2026, sin valor de auditoría.

### 1. Perceptible

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 1.1.1 Contenido no textual | A | Sin auditar | Imágenes con `alt`; la del mapa es decorativa (`alt=""`). Emojis de las opciones con `aria-hidden`. Ver CLI-01 y CLI-02. |
| 1.2.1 Solo audio y solo vídeo (grabado) | A | Sin auditar | Ejercicios de solo audio con apoyos escritos opcionales. Valorar la excepción de prueba sensorial (CLI-01). |
| 1.2.2 Subtítulos (grabado) | A | No aplica (provisional) | No hay vídeo. |
| 1.2.3 Audiodescripción o alternativa multimedia (grabado) | A | No aplica (provisional) | No hay vídeo. |
| 1.2.4 Subtítulos (en directo) | AA | No aplica (provisional) | No hay directo. |
| 1.2.5 Audiodescripción (grabado) | AA | No aplica (provisional) | No hay vídeo. |
| 1.3.1 Información y relaciones | A | Sin auditar | M-01 restablece la relación entre el campo y su error. Todas las referencias `aria-describedby` existen. |
| 1.3.2 Secuencia significativa | A | Sin auditar | |
| 1.3.3 Características sensoriales | A | Sin auditar | |
| 1.3.4 Orientación | AA | Sin auditar | |
| 1.3.5 Identificar el propósito de la entrada | AA | Sin auditar | FUN-A11Y-06. |
| 1.4.1 Uso del color | A | Sin auditar | |
| 1.4.2 Control del audio | A | Sin auditar | No se ha visto audio automático; volumen ajustable; el audio se detiene al cambiar de juego. |
| 1.4.3 Contraste (mínimo) | AA | Sin auditar | Los colores de botones calculados en la integración superan 4,5:1 (mínimo 4,95:1). Falta medir el resto. |
| 1.4.4 Cambio de tamaño del texto | AA | Sin auditar | |
| 1.4.5 Imágenes de texto | AA | Sin auditar | |
| 1.4.10 Reajuste del texto (reflow) | AA | Sin auditar | |
| 1.4.11 Contraste no textual | AA | Sin auditar | |
| 1.4.12 Espaciado del texto | AA | Sin auditar | |
| 1.4.13 Contenido con hover o foco | AA | Sin auditar | |

### 2. Operable

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 2.1.1 Teclado | A | Sin auditar | Los controles son botones y campos nativos. |
| 2.1.2 Sin trampas para el foco | A | Sin auditar | |
| 2.1.4 Atajos de teclado de un solo carácter | A | Sin auditar | |
| 2.2.1 Tiempo ajustable | A | Sin auditar | Revisar el avance automático tras responder y el volteo de cartas en Memory (unos 2 s). |
| 2.2.2 Pausar, detener, ocultar | A | Sin auditar | Revisar las animaciones del gráfico de portada. |
| 2.3.1 Umbral de tres destellos o menos | A | Sin auditar | |
| 2.4.1 Evitar bloques | A | Sin auditar | Existe el enlace «Saltar al contenido» y `<main>` tiene `tabindex="-1"`. |
| 2.4.2 Titulado de páginas | A | Sin auditar | Tiene `<title>`. |
| 2.4.3 Orden del foco | A | Sin auditar | Al hacer clic en una fase se desplaza hasta los juegos; comprobar el foco. |
| 2.4.4 Propósito de los enlaces (en contexto) | A | Sin auditar | |
| 2.4.5 Múltiples vías | AA | Sin auditar | Página única; valorar la excepción. |
| 2.4.6 Encabezados y etiquetas | AA | Sin auditar | |
| 2.4.7 Foco visible | AA | Sin auditar | |
| 2.4.11 Foco no oculto (mínimo) | AA | Sin auditar | Comprobar con la cabecera fija. |
| 2.5.1 Gestos del puntero | A | Sin auditar | |
| 2.5.2 Cancelación del puntero | A | Sin auditar | |
| 2.5.3 Etiqueta en el nombre | A | Sin auditar | Revisar los `aria-label` del mapa, los ejercicios y las cartas de Memory. |
| 2.5.4 Activación mediante movimiento | A | No aplica (provisional) | No se ha detectado. |
| 2.5.7 Movimientos de arrastre | AA | No aplica (provisional) | No se ha detectado arrastre. |
| 2.5.8 Tamaño del objetivo (mínimo) | AA | Sin auditar | |

### 3. Comprensible

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 3.1.1 Idioma de la página | A | Sin auditar | `lang="es"`. |
| 3.1.2 Idioma de las partes | AA | Sin auditar | |
| 3.2.1 Al recibir el foco | A | Sin auditar | |
| 3.2.2 Al recibir entradas | A | Sin auditar | |
| 3.2.3 Navegación coherente | AA | Sin auditar | |
| 3.2.4 Identificación coherente | AA | Sin auditar | |
| 3.2.6 Ayuda coherente | A | Sin auditar | |
| 3.3.1 Identificación de errores | A | En seguimiento | FUN-A11Y-01 resuelta con M-01; pendiente de la validación con NVDA. |
| 3.3.2 Etiquetas o instrucciones | A | Sin auditar | Las etiquetas son visibles. LEG-01 afectará a las instrucciones del consentimiento cuando se incorpore. |
| 3.3.3 Sugerencias ante errores | AA | En seguimiento | El mensaje del campo de contacto propone el formato (M-01). |
| 3.3.4 Prevención de errores (legales, financieros, datos) | AA | Sin auditar | Valorar si aplica al envío de datos personales. |
| 3.3.7 Entrada redundante | A | Sin auditar | |
| 3.3.8 Autenticación accesible (mínimo) | AA | No aplica (provisional) | No hay autenticación. |

### 4. Robusto

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 4.1.2 Nombre, función, valor | A | Sin auditar | Uso de `aria-pressed` en fases, islas y opciones, sincronizado entre la línea de tiempo y el selector. |
| 4.1.3 Mensajes de estado | AA | Sin auditar | El feedback y las puntuaciones usan `aria-live`; los errores del formulario no son región viva y se anuncian al recibir el foco. |

## Plan de auditoría

**1. Local** (`npm run serve`, que sirve `public/`):

- Automática: axe-core y HTML CodeSniffer con Playwright, sobre la página inicial y sobre los nueve juegos en sus estados principales (inicial, reproduciendo, con respuesta) y el formulario con errores. Los resultados se guardan en `reports/`, que no se versiona.
- Manual:
  - recorrido completo con teclado;
  - zoom al 200 % y reflow a 320 px;
  - espaciado de texto;
  - contraste de todos los estados (hover, foco, deshabilitado);
  - modo de alto contraste de Windows;
  - movimiento reducido.

**2. Preview de Netlify:**

- Repetir las pruebas automáticas.
- ~~Confirmar TEC-01 (rutas internas no accesibles).~~ Hecho el 02/12/2026.
- Comprobar que el entorno publicado coincide con el local.

**3. Validación final:** NVDA con Chrome o Firefox, incluida la verificación de FUN-A11Y-01.

**4. Registro:** por cada hallazgo, una incidencia `FUN-A11Y-XX` con evidencia (captura, selector o salida de la herramienta) si incumple WCAG, o una tarea `TEC`, `LEG` o `CLI` si no. En los dos casos se actualiza el estado de cada criterio.
