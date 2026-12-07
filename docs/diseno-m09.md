# M-09 · Sistema visual de FUNCAUDIO

Actualizado: 07/12/2026
Estado: aprobada y cerrada técnicamente el 07/12/2026 (commit `aae6cf0`), verificada en la preview del PR 6.

Este documento recoge las decisiones de diseño de M-09 y las reglas para mantenerlas. El registro de cambios y las pruebas están en [`modificaciones-accesibles.md`](modificaciones-accesibles.md) (M-09).

## Objetivo

Que FUNCAUDIO se perciba como una plataforma profesional de rehabilitación auditiva, sin perder la identidad de Funcasor. La modernización viene de la tipografía, la composición, el espaciado, las tarjetas, los controles y la jerarquía, no de cambiar la paleta.

## Referencias consultadas

| Referencia | Qué se ha tomado |
|---|---|
| motionsites.ai y studio.motionsites.ai | Portada con titular grande y una pieza visual protagonista; superficies amplias con mucho aire |
| cta.gallery | Botón principal único y claro, con icono de dirección; botones secundarios con contorno |
| fontshare.com | Elección tipográfica: pareja de sans geométrica para títulos y sans de lectura para texto. Se descartaron las fuentes con licencia ITF FFL (ver «Tipografía») |
| footer.design | Pie en columnas con títulos en versalitas, separadores finos y un bloque propio para la autoría |
| 60fps.design | Estados de interacción breves y sobrios; ninguna animación decorativa en bucle |

Las referencias se usan como inspiración. No se copia ningún diseño, recurso ni código.

## Paleta

Se conserva la paleta de Funcasor. Solo se añaden tonos intermedios y neutros:

| Token | Color | Uso | Contraste |
|---|---|---|---|
| `--brand-strong` | #d1286e | Rellenos con texto blanco (botón principal, reproducir) | 4,95:1 |
| `--brand-dark` | #b82266 | Texto rosa, foco, pie | 6,1:1 sobre blanco |
| `--brand-deep` (nuevo) | #8f1a4f | Texto sobre rosa claro; dorso de Memory | 7,35:1 sobre `--brand-soft` |
| `--brand-tint` (nuevo) | #fdf3f8 | Fondos suaves de estado | — |
| `--teal-strong` | #136c68 | Juegos complementarios, acierto | 6,23:1 con blanco |
| `--blue` / `--blue-deep` (nuevo) | #2f5bb6 / #1f4592 | Juegos de Erber, interruptores, marcadores | 6,3:1 / 9,0:1 |
| `--muted` | #55606e (antes #5d6978) | Texto secundario, algo más oscuro | 6,4:1 sobre blanco |
| `--retry-text` (nuevo) | #8a4f0c | Feedback «vuelve a intentarlo» | 5,88:1 sobre su fondo |
| `--card-border` (nuevo) | #818d99 | Borde de las tarjetas de respuesta (componente no textual) | 3,39:1 sobre blanco; 3,18:1 sobre el escenario |

El rosa claro de la marca (#eb4a8b) solo se usa como decoración: nunca como color de texto.

## Tipografía

- **Plus Jakarta Sans** (títulos, botones y etiquetas) y **Public Sans** (texto). Ambas con licencia SIL Open Font License 1.1, que permite usarlas, alojarlas y redistribuirlas.
- Se sirven desde `public/fonts/` en WOFF2 variable, solo con los subconjuntos latino y latino extendido (unos 94 KB en total), con `font-display: swap` y precarga de los dos archivos latinos. No hay ninguna petición a servicios externos.
- El texto de las licencias acompaña a los archivos (`public/fonts/OFL-*.txt`) y se cita en la página de créditos.
- Origen: paquetes `@fontsource-variable/plus-jakarta-sans` y `@fontsource-variable/public-sans` 5.3.1 del registro de npm, compilados a partir de las fuentes oficiales.
- Fontshare se consultó como referencia, pero sus familias con licencia ITF Free Font License no se usan: esa licencia prohíbe cederlas a proveedores externos y distribuirlas en repositorios o servidores públicos, y el repositorio de FUNCAUDIO es público. Las dos familias elegidas también están en el catálogo de Fontshare, con licencia OFL.

## Composición

- **Cabecera:** marca con subtítulo y navegación agrupada en una cápsula; el botón «Solicita cita» destaca en rosa.
- **Portada:** titular grande, dos párrafos, tres botones y tres indicadores con separadores. A la derecha, una tarjeta decorativa (`aria-hidden`) con el recorrido de Erber y una onda estática. Se retira el anillo con animación continua.
- **Islas:** mapa en tarjeta con etiquetas tipo chip y punto indicador; la isla activa añade relleno y punto destacado, además de `aria-pressed`. La ilustración va en un marco con su misma proporción (`.canary-map-frame`, 1672 × 941) y las etiquetas se colocan en porcentajes de la imagen (`--x`, `--y`), así que quedan junto a su isla a cualquier ancho: La Palma encima, Tenerife y Gran Canaria debajo. Cuando el mapa mide 560 px o menos (consulta de contenedor), Gran Canaria pasa encima de su isla para no chocar con Tenerife.
- **Erber:** cinco tarjetas de fase unidas por un raíl; la fase activa tiene borde grueso, fondo y número destacados.
- **Catálogo de juegos:** dos grupos (Erber en azul, otros juegos en verde azulado) con botones-tarjeta. Los emojis decorativos del menú (👂 ⚖️ 🔁 🃏) se sustituyen por iconos SVG del mismo estilo que los de Erber.
- **Contacto:** tarjeta de formas de contacto y formulario con campos de 48 px.
- **Pie:** información institucional, enlaces y redes en columnas. La autoría y el desarrollo pasan a un bloque propio, separado y con título, con el texto original.
- **Créditos:** cabecera con la marca y «Volver a los juegos», resumen con cifras, tablas y una sección nueva de tipografías.

## Juegos

- **Jerarquía:** título del juego, descripción, instrucción con icono, condiciones de escucha, escenario, barra de acciones, feedback y volumen, en ese orden. El orden del DOM es el mismo que el visual.
- **Escenario:** superficie amplia y neutra. Las consignas (Detección, Discriminación, Reconocimiento, Ling) son una tarjeta con icono de altavoz, etiqueta y título.
- **Tarjetas de respuesta:** comunes a Identificación, Comprensión, Pares mínimos, Memoria auditiva y Ling. Imagen grande dentro de un marco 4:3 sobre blanco, con `object-fit: contain` para no recortar nada; el emoji de reserva ocupa el mismo marco, así que las etiquetas quedan alineadas.
- **Tamaño máximo de la imagen:** 240 px en Identificación y Comprensión, 300 px en Pares mínimos, 180 px en Memoria auditiva y 150 px en Ling; en Memory, el ancho de la carta.
- **Reproducir:** botón principal redondeado, rosa y con icono de reproducción. Los interruptores (apoyo textual, voz al girar) muestran una casilla con marca, además de `aria-pressed`.
- **Marcadores:** chips azules con icono de gráfico y cifras tabulares.
- **Feedback:** banda con icono y texto. Acierto en verde con marca de verificación; reintento en ámbar con flecha circular. Nunca depende solo del color.
- **Memory:** dorso en degradado rosa de Funcasor (#d1286e a #8f1a4f) con la «F» simplificada de la marca en blanco y sus dos barras en rosa claro, dibujada con un SVG en CSS. El «?» que genera `script.js` sigue en el DOM con `aria-hidden` y queda oculto a la vista; el nombre accesible («Carta 3, boca abajo») no cambia. Se descartó el logo completo: a 72-100 px pierde legibilidad. La cara descubierta es blanca con borde azul; la pareja encontrada, verde con borde grueso y marca de verificación (inspirado en el Memory de EnLogopedia, sin copiar su código).
- **Microinteracciones de Memory:** giro sobre el eje vertical al destapar (320 ms), giro breve al volver a taparse cuando no coinciden (280 ms) y un pulso verde al acertar (560 ms). Son animaciones CSS que se disparan al cambiar las clases `is-flipped` e `is-matched` que ya pone `script.js`; no cambian los tiempos, la lógica ni la puntuación. Ninguna anticipa la respuesta: solo se producen después de la acción de la persona.
- **Movimiento:** transiciones de color de 140-160 ms y, en Memory, los giros descritos. No hay animaciones en bucle ni nada que anticipe la respuesta. Con `prefers-reduced-motion: reduce` se anulan todas, también los giros (comprobado: 0 animaciones y la misma puntuación).

## Clases que no se pueden renombrar

`script.js` genera el contenido de los juegos con estas clases y atributos. El CSS puede cambiarlos de aspecto, pero no hay que renombrarlos:

`stage-symbol prompt`, `stimulus-status`, `closed-set`, `identification-target`, `identification-label`, `target-symbol`, `comprehension-board`, `comprehension-target`, `shape`, `object-target`, `instruction-transcript`, `minimal-pair-*`, `auditory-memory-*`, `ling-*`, `memory-board`, `memory-card*`, `level-control`, `sequence-status`, `stimulus-image`, `island-contact-primary`, `feedback` con `ok` y `retry`, y los estados `active`, `is-flipped`, `is-matched`, `is-playing`, `aria-pressed` y `disabled`.

## Puntos de corte

| Ancho | Cambios |
|---|---|
| > 1100 px | Composición completa a dos columnas |
| ≤ 1100 px | El catálogo de juegos pasa a una columna |
| ≤ 920 px (tableta vertical) | Cabecera no fija, portada, islas y contacto a una columna, Erber en tres columnas |
| ≤ 620 px (móvil) | Indicadores en lista, botones a todo el ancho, Erber en dos columnas, selectores a todo el ancho |
| ≤ 420 px | Erber y catálogo en una columna, selectores apilados |
