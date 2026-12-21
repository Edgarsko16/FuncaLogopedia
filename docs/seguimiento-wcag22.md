# Seguimiento WCAG 2.2 AA

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Nivel objetivo: WCAG 2.2 AA
Actualizado: 11/12/2026
Estado: auditoría local en curso. Primera pasada formal de código, estructura y comportamiento completada; quedan las comprobaciones visuales, la preview y NVDA. Este documento no acredita todavía conformidad.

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
| FUN-A11Y-06 | El antiguo campo «Correo o teléfono» declaraba `autocomplete="email"` pero admitía también un teléfono. M-10 retiró el formulario y no quedan entradas de datos personales en la versión experimental. Se reabrirá al recuperar el formulario si conserva esa estructura. | 1.3.5 | Baja | Cerrada para la versión actual por M-10 | M-10 |
| FUN-A11Y-07 | M-11 hace que los nombres accesibles de «Borrar último» y de las opciones de Ling empiecen por todo el texto visible. La batería preventiva de axe-core deja de detectar `label-content-name-mismatch` en la portada y los nueve juegos a 1280 y 390 px. | 2.5.3 | Media | Resuelta técnicamente el 11/12/2026; pendiente de validación final con NVDA | M-11 |
| FUN-A11Y-08 | Tras una respuesta correcta, el ejercicio cambia automáticamente a los 2,2 s y retira el mensaje. En Memory, dos cartas que no forman pareja vuelven a ocultarse a los 1,4 s (2 s en modo de escucha). Confirmar si estos límites permiten percibir el contenido y el mensaje de estado, y ofrecer pausa, ampliación o avance manual si no son esenciales. | 2.2.1, 4.1.3 | Media | Abierta; requiere revisión funcional y con NVDA | — |
| FUN-A11Y-09 | El generador asignaba `lang="en"` a todos los nombres de archivos extranjeros, aunque pertenecieran a idiomas diferentes. M-12 elimina esa declaración incorrecta: son nombres propios de archivo, cubiertos por la excepción del criterio, y se conservan completos para la trazabilidad de las licencias. | 3.1.2 | Baja | Resuelta y verificada en local el 11/12/2026 | M-12 |

## Tareas fuera de WCAG

Estos hallazgos no son incumplimientos de WCAG 2.2 AA. Se mantienen con toda su información para no perder la trazabilidad.

### Técnicas

| Id | Antes | Descripción | Prioridad | Estado | Modificación |
|---|---|---|---|---|---|
| TEC-01 | FUN-A11Y-03 | Netlify publicaba la carpeta raíz, así que la documentación interna y los archivos de desarrollo eran públicos. Comprobado: `/docs/pendientes.md` devolvía 200 en la preview del PR 6; `.claude/` devolvía 404. | Alta, bloquea la publicación | Resuelta. Verificada en local y en la preview del PR 6 (commit `43cd87f`, 02/12/2026): todas las rutas internas devuelven 404. | M-05 |
| TEC-02 | — (diagnóstico del 02/12/2026) | `.claude/launch.json` apuntaba a rutas temporales e inexistentes de otra sesión y versionaba rutas personales absolutas. | Media | Resuelta | M-02, M-05 |
| TEC-03 | Histórico, `pendientes.md` | Netlify Forms: confirmar el correo receptor, activar la detección de formularios y hacer un envío de prueba tras desplegar. No se hacen envíos reales sin aprobación. Indicio en la preview del PR 6 (02/12/2026): Netlify sirve el formulario sin `data-netlify` ni `netlify-honeypot` y con los campos `form-name` y `bot-field`, lo habitual cuando la detección lo procesa. Falta confirmarlo en el panel y hacer el envío de prueba. | Alta antes de publicar | Abierta M-10 (10/12/2026): aplazada mientras el formulario esté desactivado. | — |
| TEC-04 | Histórico, `pendientes.md` | Generar imágenes WebP o AVIF y variantes adaptables. Las imágenes de estímulos ya son WebP de 480 px (60 en M-08 y 5 más en M-08.1). Las fuentes de M-09 son WOFF2 variables con subconjuntos latinos (unos 94 KB). Falta el logotipo y las imágenes de la portada. | Baja | En curso | M-08, M-08.1, M-09 |
| TEC-05 | Diagnóstico del 02/12/2026 | `islas-canarias.png` e `islas-canarias-source.png` se publicaban sin usarse. Ahora están sin publicar en `recursos/imagenes-sin-uso/`. Decisión del 02/12/2026: se conservan en `recursos/` sin publicar. | Baja | Resuelta | M-05 |
| TEC-06 | H-05 (`propuestas-evolucion.md`) | Los sonidos cotidianos se sustituían por síntesis cuando `navigator.onLine` era falso, aunque los archivos fueran locales, y también, sin avisar, cuando un archivo fallaba. | Alta | Resuelta. Verificada en local con y sin conexión y con fallos de carga simulados (02/12/2026). | M-06 |
| TEC-07 | Estudio de M-06 (02/12/2026) | `speak()` elige la primera voz en español que ofrece el navegador. En Chrome algunas voces («Google español») funcionan en red. Sin conexión, Identificación, Comprensión, Pares mínimos, Memoria auditiva (palabras y números) y Memory podrían no oírse si esa es la voz elegida. Propuesta: priorizar voces con `localService` y avisar si solo hay voces en red. Las pruebas automáticas simulan la voz, así que no lo cubren. | Media | Abierta, pendiente de comprobar en dispositivos reales | — |
| TEC-09 | Revisión de publicación (10/12/2026) | Producción (funcasor-logopedia.netlify.app) sirve el commit `e7fd9d9` (M-08) de `integracion-local-remoto`, con el formulario activo con Netlify Forms, en lugar de `main`. Revisar en el panel la rama de producción, los envíos recibidos (pueden contener datos personales) y desactivar la detección de formularios. | Alta | Abierta. La fusión del PR 6 con M-10 retira el formulario de producción | M-10 |
| TEC-08 | Verificación de M-06 (02/12/2026) | El despliegue de la preview del PR 6 para el commit `5563eb5` sirve el `script.js` anterior (idéntico al de `a1441b1`), aunque Netlify lo marca como correcto. Hay que volver a desplegar y comprobar que la preview incluye M-06. | Media | Resuelta el 02/12/2026 (reintento sin caché). Se repite la comprobación tras cada push; el 06/12/2026, para M-08 (`e7fd9d9`), el 07/12/2026, para M-09 (`aae6cf0`), y el 10/12/2026, para M-09.1 (`4507d36`), los archivos servidos coinciden con el commit | — |

### Legales

| Id | Antes | Descripción | Prioridad | Estado |
|---|---|---|---|---|
| LEG-01 | FUN-A11Y-02 | El formulario recoge datos personales sin información básica de privacidad (responsable, finalidad, base jurídica, conservación, derechos) y sin enlace a una política. La casilla dice «Acepto que Funcasor use los datos…», pero no hay información a la que remita. Funcasor debe aportar o confirmar el texto. Cuando se incorpore, se revisará su presentación accesible (criterios 3.3.2 y 2.4.4). Comprobado el 02/12/2026: producción (`main`) no tiene formulario, así que fusionar el PR 6 lo publicaría por primera vez sin esa información. Por eso el PR no se fusiona. | Alta, bloquea la publicación y la fusión del PR 6 | Abierta, a la espera de Funcasor  M-10 (10/12/2026): formulario desactivado; LEG-01 ya no bloquea la versión experimental, pero sí la recuperación del formulario. |
| LEG-03 | Revisión de publicación (10/12/2026) | No hay páginas de aviso legal ni de política de privacidad del sitio. El pie identifica a Funcasor (nombre, CIF y domicilio). La web no usa cookies ni almacenamiento local y no hace peticiones a terceros. Funcasor debe aportar o confirmar los textos para la publicación institucional. | Media | Abierta |
| LEG-04 | Enfoque experimental (10/12/2026) | Autorización de Funcasor para usar su nombre, logotipo e información institucional en una web experimental de desarrollo personal. Mientras tanto, la web se identifica como versión experimental no aprobada oficialmente (M-10). | Media | Abierta |
| LEG-02 | Histórico, `pendientes.md` | No mostrar el símbolo de AENOR hasta recibir el archivo autorizado y confirmar el alcance y la vigencia de la certificación. | Media | Abierta |

### Mejoras clínicas

| Id | Antes | Descripción | Estado |
|---|---|---|---|
| CLI-01 | FUN-A11Y-04 | En Detección, al reproducir aparece «🔊 Hay sonido» o «⏸ No hay sonido» antes de responder. Es un apoyo visual intencionado, pero desvela la respuesta. Propuesta: que sea configurable (por ejemplo, mostrarlo solo después de responder o activarlo a criterio del profesional). Relación con WCAG: los criterios 1.1.1 y 1.2.1 contemplan excepciones para pruebas o ejercicios sensoriales; se documentará la decisión en la auditoría. | Abierta, pendiente del equipo de logopedia |
| CLI-02 | FUN-A11Y-05 | Los sonidos de Ling son sintéticos y provisionales; la propia web lo indica. Mejora: sustituirlos por grabaciones de voz real con transcripción equivalente. | Abierta, mejora futura |
| CLI-03 | Histórico, `pendientes.md` | Validar con personas usuarias y con el equipo los textos en lectura fácil y la utilidad de los iconos. | Abierta |
| CLI-04 | Estudio del banco de estímulos (02/12/2026) | Revisar los hallazgos BE-01 a BE-14 de [`estudio-banco-estimulos.md`](estudio-banco-estimulos.md): «mesa» representada con una silla o un plato, emojis compartidos por palabras distintas, «moto» y «motocicleta», «cama» y «cuna», y pictogramas ambiguos. Decidir además entre emoji, fotografía o pictograma. M-07 y M-08 aplicadas; M-08 cerrada técnicamente el 06/12/2026. M-08.1 (`3652e3d`, cerrada técnicamente el 07/12/2026) añade manzana, copa, pila, carta y agua: 65 imágenes en los juegos (revisión técnica apta), 4 pendientes (bata, gasa, palo y pata) y 21 conceptos sin imagen. Ninguna está validada clínicamente. Para decidir: si la copa con vino es adecuada para población infantil y si los colores de la pila, que recuerdan a una marca, son aceptables. Revisión en `recursos/revision-estimulos/` (ver M-08 en [`modificaciones-accesibles.md`](modificaciones-accesibles.md)). | Abierta, pendiente del equipo de logopedia |

## Criterios WCAG 2.2 A y AA

Hay 55 criterios aplicables. El 4.1.1 Procesamiento queda obsoleto en WCAG 2.2. «Observaciones previas» recoge lo visto en el diagnóstico y las verificaciones del 02/12/2026, sin valor de auditoría.

### 1. Perceptible

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 1.1.1 Contenido no textual | A | Cumple | Logotipo informativo con alternativa; imágenes de estímulos, mapa, iconos y emojis decorativos con `alt=""` o `aria-hidden`; los controles conservan nombre textual. Los ejercicios sensoriales identifican el tipo de prueba. Ver CLI-01 y CLI-02 como mejoras clínicas. |
| 1.2.1 Solo audio y solo vídeo (grabado) | A | Sin auditar | Ejercicios de solo audio con apoyos escritos opcionales. Valorar la excepción de prueba sensorial (CLI-01). |
| 1.2.2 Subtítulos (grabado) | A | No aplica | No hay vídeo ni multimedia sincronizada. |
| 1.2.3 Audiodescripción o alternativa multimedia (grabado) | A | No aplica | No hay vídeo ni multimedia sincronizada. |
| 1.2.4 Subtítulos (en directo) | AA | No aplica | No hay contenido en directo. |
| 1.2.5 Audiodescripción (grabado) | AA | No aplica | No hay vídeo ni multimedia sincronizada. |
| 1.3.1 Información y relaciones | A | Cumple | HTML semántico, encabezados, listas, tablas, etiquetas y grupos. Todas las referencias ARIA comprobadas existen; axe-core y HTML CodeSniffer no detectan errores. El formulario al que afectaba M-01 está retirado en M-10. |
| 1.3.2 Secuencia significativa | A | Cumple | El orden del DOM mantiene la secuencia de lectura y de interacción; CSS no altera el orden significativo. |
| 1.3.3 Características sensoriales | A | Sin auditar | |
| 1.3.4 Orientación | AA | Cumple | No hay bloqueo ni estilos condicionados a una orientación concreta. |
| 1.3.5 Identificar el propósito de la entrada | AA | No aplica | La versión actual no recoge datos personales. FUN-A11Y-06 queda cerrada mientras el formulario esté retirado. |
| 1.4.1 Uso del color | A | Cumple | Selección, estado, acierto y error se expresan también mediante texto, `aria-pressed`, bordes o iconos; el color no es el único indicador. |
| 1.4.2 Control del audio | A | Cumple | Ningún audio comienza automáticamente; la persona lo inicia, puede repetirlo y ajustar el volumen. Cambiar o reiniciar el juego detiene el audio. |
| 1.4.3 Contraste (mínimo) | AA | Sin auditar | M-09: contraste calculado de cada combinación nueva de texto (mínimo 4,95:1, blanco sobre el rosa de los botones); axe sin incidencias. Falta medir hover, foco y deshabilitado. |
| 1.4.4 Cambio de tamaño del texto | AA | Cumple | Texto al 200 % a 640 px sin pérdida ni desbordamiento horizontal en portada, créditos y nueve juegos. |
| 1.4.5 Imágenes de texto | AA | Cumple | No se usan imágenes para presentar texto, salvo el logotipo como elemento de marca. |
| 1.4.10 Reajuste del texto (reflow) | AA | Cumple | Sin desbordamiento horizontal a 320 px en portada y nueve juegos; tablas de créditos dentro de regiones desplazables y enfocables. |
| 1.4.11 Contraste no textual | AA | Sin auditar | M-09: bordes de controles (#6b7785) y tarjetas (#818d99) de 3:1 o más; foco en #b82266. |
| 1.4.12 Espaciado del texto | AA | En seguimiento | FUN-A11Y-10 corregida en M-13 y verificada automáticamente en seis anchos. Revisar visualmente el contenido de los controles nativos. |
| 1.4.13 Contenido con hover o foco | AA | Sin auditar | |

### 2. Operable

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 2.1.1 Teclado | A | Cumple | Todos los controles son enlaces, botones o campos nativos. Baterías de juegos y cabecera completadas con teclado. |
| 2.1.2 Sin trampas para el foco | A | Cumple | El recorrido entra y sale de todos los componentes; Escape cierra el menú y devuelve el foco. |
| 2.1.4 Atajos de teclado de un solo carácter | A | No aplica | No se implementan atajos de teclado. |
| 2.2.1 Tiempo ajustable | A | En seguimiento | M-14 ofrece avance sin límite y ocultación manual como ajustes independientes. Pruebas de plazos superadas. |
| 2.2.2 Pausar, detener, ocultar | A | Cumple | No hay movimiento automático continuo. Las transiciones breves se anulan con `prefers-reduced-motion`. |
| 2.3.1 Umbral de tres destellos o menos | A | Cumple | No hay destellos ni cambios luminosos rápidos. |
| 2.4.1 Evitar bloques | A | Cumple | Primer enlace «Saltar al contenido» visible al foco; lleva al `<main tabindex="-1">`. |
| 2.4.2 Titulado de páginas | A | Cumple | Inicio y créditos tienen títulos propios y descriptivos. |
| 2.4.3 Orden del foco | A | Sin auditar | Al hacer clic en una fase se desplaza hasta los juegos; comprobar el foco. M-09.1: el menú desplegable no mueve el foco al abrirse; Tab entra en el panel y Escape devuelve el foco al botón. |
| 2.4.4 Propósito de los enlaces (en contexto) | A | Cumple | El texto o el contexto inmediato identifica el destino de cada enlace; correo y teléfono muestran el dato de destino. |
| 2.4.5 Múltiples vías | AA | Sin auditar | Página única; valorar la excepción. |
| 2.4.6 Encabezados y etiquetas | AA | Sin auditar | |
| 2.4.7 Foco visible | AA | Sin auditar | |
| 2.4.11 Foco no oculto (mínimo) | AA | Sin auditar | M-09: recorrido con tabulador a 1280 y 390 px sin elementos tapados por la cabecera fija. M-09.1: la cabecera flotante es fija a todos los anchos; recorrido con tabulador a 320, 390, 768, 1024, 1280 y 1920 px sin elementos tapados (`scroll-padding-top` de 76 o 70 px). |
| 2.5.1 Gestos del puntero | A | Cumple | No hay gestos multipunto ni dependientes de trayectorias. |
| 2.5.2 Cancelación del puntero | A | Sin auditar | |
| 2.5.3 Etiqueta en el nombre | A | Comprobación preventiva superada; auditoría formal pendiente | M-09 corrige el enlace de la marca y M-11 corrige Ling y «Borrar último» (FUN-A11Y-07). Axe-core no detecta infracciones. Revisar con NVDA los `aria-label` del mapa y de las cartas de Memory. |
| 2.5.4 Activación mediante movimiento | A | No aplica | No se usa movimiento del dispositivo ni de la persona. |
| 2.5.7 Movimientos de arrastre | AA | No aplica | No hay interacción mediante arrastre. |
| 2.5.8 Tamaño del objetivo (mínimo) | AA | Cumple | La comprobación automatizada no encuentra objetivos menores de 24 × 24 CSS px, salvo enlaces en línea cubiertos por la excepción. |

### 3. Comprensible

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 3.1.1 Idioma de la página | A | Cumple | Las dos páginas declaran `lang="es"`. |
| 3.1.2 Idioma de las partes | AA | Cumple | M-12 elimina declaraciones de idioma incorrectas en nombres propios de archivos de la página de créditos (FUN-A11Y-09). No hay otros cambios de idioma en el contenido editorial. |
| 3.2.1 Al recibir el foco | A | Cumple | Ningún componente cambia el contexto por recibir foco. |
| 3.2.2 Al recibir entradas | A | Cumple | Los cambios se producen al activar botones o seleccionar controles cuyo propósito es explícito; no hay envío ni navegación inesperada. |
| 3.2.3 Navegación coherente | AA | Cumple | Cabecera, retorno y pie mantienen posición, orden y finalidad coherentes entre las dos páginas. |
| 3.2.4 Identificación coherente | AA | Cumple | Los componentes repetidos conservan el mismo texto, icono y comportamiento. |
| 3.2.6 Ayuda coherente | A | Cumple | Los datos de contacto y la ayuda para pedir cita aparecen en lugares coherentes; no hay mecanismo de ayuda flotante repetido. |
| 3.3.1 Identificación de errores | A | En seguimiento | FUN-A11Y-01 resuelta con M-01; pendiente de la validación con NVDA. |
| 3.3.2 Etiquetas o instrucciones | A | Sin auditar | Las etiquetas son visibles. LEG-01 afectará a las instrucciones del consentimiento cuando se incorpore. |
| 3.3.3 Sugerencias ante errores | AA | En seguimiento | El mensaje del campo de contacto propone el formato (M-01). |
| 3.3.4 Prevención de errores (legales, financieros, datos) | AA | No aplica | No hay envío de datos personales, transacciones ni modificación de datos persistentes. |
| 3.3.7 Entrada redundante | A | No aplica | No se solicitan datos a la persona usuaria. |
| 3.3.8 Autenticación accesible (mínimo) | AA | No aplica | No hay autenticación. |

### 4. Robusto

| Criterio | Nivel | Estado | Observaciones previas |
|---|---|---|---|
| 4.1.2 Nombre, función, valor | A | Sin auditar | Uso de `aria-pressed` en fases, islas y opciones, sincronizado entre la línea de tiempo y el selector. M-09.1: botón «Menú» con `aria-expanded` y `aria-controls`; `aria-current` en la sección visible. |
| 4.1.3 Mensajes de estado | AA | Sin auditar | El feedback y las puntuaciones usan `aria-live`; los errores del formulario no son región viva y se anuncian al recibir el foco. |

## Segunda pasada local (11/12/2026, `fcb4ff7`)

Alcance: portada, créditos y panel de los nueve juegos. Se aplicó la [recomendación WCAG 2.2 del W3C](https://www.w3.org/TR/WCAG22/). Los resultados siguientes complementan la matriz. Los criterios con validación pendiente permanecen abiertos.

| Criterios | Evidencia automatizada en Chrome | Revisión manual pendiente |
|---|---|---|
| 1.4.3 Contraste de texto | Axe, en Comprensión a 1280 px, no detectó infracciones en reposo, hover y foco del botón de reproducción, ni con feedback de acierto y reintento. Dejó elementos sin evaluar, entre ellos portada, fases y controles sobre fondos compuestos. Cálculo de colores sólidos: blanco sobre rosa normal 4,95:1 y en hover/foco 6,07:1. Feedback de acierto 5,53:1 y reintento 5,88:1. | Medir fondos compuestos y comprobar estados pulsados, seleccionados, visitados y deshabilitados en todos los controles. Los controles inactivos están exentos del mínimo, pero conviene comprobar su legibilidad. |
| 1.4.11 Contraste no textual | Borde estándar sobre blanco: 4,56:1. Anillo de foco sobre blanco: 6,07:1. En `forced-colors` se aplicó un contorno sólido a la fase seleccionada. | Comprobar contraste con los fondos adyacentes reales y distinguir selección, foco, desactivación, iconos y marcas de las cartas. Probar temas de contraste nativos de Windows. |
| 1.4.12 Espaciado de texto, relacionado con 1.4.10 | Se aplicaron los cuatro ajustes simultáneos: interlínea 1,5, margen inferior de párrafo 2 em, letras 0,12 em y palabras 0,16 em. A 320 px la portada llegó a 350 px de ancho en los nueve juegos con colores normales y forzados. El botón de reinicio y partes del panel quedaron fuera del ancho inicial. Créditos a 320 px y ambas páginas a 1280 px no desbordaron el documento. | FUN-A11Y-10, posible barrera. Confirmar pérdida o dificultad de uso en móvil real. Propuesta: permitir que la cabecera y los controles reduzcan su ancho y que sus etiquetas se ajusten, y repetir el recorrido completo antes de cerrar. |
| 2.4.3, 2.4.7 y 2.4.11 Foco | Tab y Enter activaron «Saltar al contenido» en las dos páginas. Recorrido de la portada inicial a 320 y 1280 px, con 47 y 51 paradas respectivamente, en colores normales y forzados: todos los elementos tuvieron contorno o sombra computados. El comprobador del punto central solo señaló el enlace de salto y requiere revisión visual de su transición. | Activar una fase desplaza a juegos y conserva el foco en el botón de origen, confirmado en el navegador y en el código. Posible discontinuidad (2.4.3). Verificar Tab/Mayús+Tab y NVDA tras elegir fase, responder, cambiar nivel y reiniciar. Si se confirma, proponer mover el foco al encabezado del juego solo al activar una fase que desplaza la vista. |

### FUN-A11Y-08. Tiempos y mensajes de estado

**Prueba automatizada:** Chrome con reloj virtual detenido y llamadas a los manejadores existentes. En Detección, el mensaje seguía en el DOM a 2.199 ms y desapareció al llegar a 2.200 ms. En Memory, dos cartas distintas seguían visibles a 1.399 ms en imagen-palabra y a 1.999 ms en escucha. Se ocultaron al siguiente milisegundo. El mensaje «No son pareja» siguió en el DOM tras ocultarse las cartas.

**Inspección manual del código:** `lockAnswerAndScheduleNext` regenera la ronda y `renderGame` vacía el feedback. Los reintentos permanecen hasta una interacción que los sustituye o borra. `#feedback` usa `aria-live="polite"`. La presencia del texto en el DOM permite medir su duración, pero no verifica su anuncio. Queda por escuchar con NVDA si se anuncian íntegramente los mensajes, incluidos los cambios de nivel, si compiten con la puntuación y la voz del ejercicio, y dónde queda el foco después de avanzar. 2.2.1 sigue en seguimiento y 4.1.3 queda pendiente de prueba con NVDA.

**Valoración terapéutica para discutir con logopedia:** el intervalo posterior al acierto limita el tiempo para leer, escuchar y comentar el resultado. En Memory, el tiempo de exposición a las cartas también puede formar parte de la dificultad. Un límite fijo puede añadir una exigencia de velocidad a la tarea y afectar de forma distinta a personas con diferentes ritmos de procesamiento. Documentar si el tiempo es esencial para el objetivo de cada modalidad antes de aplicar una excepción de 2.2.1.

**Propuesta para aprobación:** ofrecer «Siguiente ejercicio» con feedback persistente hasta la activación como primera opción a valorar. Si el profesional necesita un ritmo regular, permitir configurar el avance automático en sesión y ofrecer una modalidad sin límite de tiempo. Tratar Memory como ajuste independiente: valorar ocultación manual o duración configurable y validar cómo incide en la dificultad antes de elegir valores. Con NVDA, probar el anuncio completo sin interrupciones y el paso a la siguiente ronda con teclado, incluidas respuestas consecutivas y mensajes largos.

## Verificación local de M-13 y M-14

- **1.4.12, FUN-A11Y-10:** corrección comprobada en Chrome. Sin desbordamiento de página ni controles del panel fuera del viewport a 320, 390, 768, 1024, 1280 y 1920 px con los cuatro ajustes simultáneos en los nueve juegos. Se conservan arriba los resultados previos a la corrección.
- **2.2.1 y 4.1.3, FUN-A11Y-08:** reloj virtual para los plazos de avance y ocultación, espera manual, persistencia en DOM, bloqueo de respuestas duplicadas y de la tercera carta. El anuncio completo, el orden respecto de la voz del ejercicio y la experiencia con NVDA quedan en seguimiento.
- **2.4.3, 2.4.7 y 2.4.11:** activación de fase por teclado enfoca el título. El avance manual enfoca reproducción y la ocultación manual devuelve el foco a la segunda carta. Queda el recorrido manual completo con Tab/Mayús+Tab, zoom real, cabecera fija y NVDA.
- **1.4.3 y 1.4.11:** el muestreo de axe en Memory, incluido hover, foco, desactivación y mensajes, no detectó infracciones. Dejó 54 nodos para inspección (fondos compuestos entre ellos). El estado seleccionado de Memory estaba presente en la vista, pero falta un inventario visual completo de estados y componentes. Los colores forzados se emularon en Chrome. Falta validar con los temas de contraste nativos de Windows.
- **Regresión automatizada:** nueve juegos en modo normal, sin conexión simulada y con fallos de audio, con recuperación tras reintento. Los casos con voz sintética usan una simulación. 65 imágenes cargadas, sin saltos medidos (CLS 0), y fallback sin símbolos vacíos en los casos probados. Axe y HTML CodeSniffer sin infracciones ni errores en la batería general. Sus comprobaciones de tamaño de objetivo, foco, reflow, texto al 200 % y movimiento reducido tampoco reportaron incidencias.

### Revisión de cierre del 11/12/2026

- **Automatizada:** `temporizacion.cjs` pasó también al reprogramar el avance en plena espera, reiniciar Ling y cambiar de nivel en Comprensión. Se comprobó que la ronda nueva no se vuelve a regenerar cuando vence el plazo anterior. La batería de audio de los nueve juegos volvió a pasar en modo normal. Usa voz sintética simulada. La incidencia del 10/12 no tiene pasos de reproducción en los documentos revisados y queda pendiente en el dispositivo y la salida de audio de la sesión.
- **Visual:** revisión de captura móvil del avance manual. La configuración, el feedback y la continuación son legibles y se organizan en una columna. La captura larga del elemento incluye la cabecera fija superpuesta por la posición de desplazamiento de la captura. El comportamiento de foco bajo la cabecera se verifica en navegación interactiva.
- **Inventario para completar la inspección:** controles de navegación y juego en reposo, hover, foco, pulsación, selección y desactivación; enlaces visitados; reproducción y espera de respuesta; acierto, reintento y error de audio; cartas boca abajo, giradas, emparejadas y bloqueadas. Para los nodos pendientes de axe, recuperar su selector en la misma vista y estado, medir el peor fondo compuesto bajo el texto y comprobar bordes e indicadores contra el color adyacente. Registrar cociente y captura por estado. La revisión de los 54 nodos sigue abierta.
- **Validación humana pendiente:** zoom real, recorrido completo con teclado, temas nativos y anuncios de NVDA según el [protocolo guiado](protocolo-nvda-alto-contraste.md). No se da por cerrada la conformidad.

## Plan de auditoría

**1. Local** (`npm run serve`, que sirve `public/`):

- Automática: axe-core y HTML CodeSniffer con Playwright (HTML CodeSniffer 2.5.1 falla con campos `<input>` sin `type`; M-09 lo añade a los dos campos que no lo tenían). Punto de partida: `recursos/m09-trabajo/accesibilidad.cjs`, sobre la página inicial y sobre los nueve juegos en sus estados principales (inicial, reproduciendo, con respuesta) y el formulario con errores. Los resultados se guardan en `reports/`, que no se versiona.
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
