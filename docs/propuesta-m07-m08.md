# Propuesta de implementación: banco de estímulos (M-07) e imágenes (M-08)

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Fecha: 02/12/2026
Estado: aprobada el 02/12/2026 e implementada. M-07 en el commit `54fe943`; M-08 completada en local el 06/12/2026 (ver M-07 y M-08 en [`modificaciones-accesibles.md`](modificaciones-accesibles.md)). Este documento se conserva como propuesta original: la decisión final sobre qué imágenes se muestran es la revisión técnica `apta`, a la espera de la validación clínica (CLI-04).

Parte de:

- [`estudio-banco-estimulos.md`](estudio-banco-estimulos.md), con los hallazgos BE-01 a BE-14;
- EV-05, en [`propuestas-evolucion.md`](propuestas-evolucion.md).

## 1. Resumen

- **M-07.** Crea un banco común de estímulos: un único archivo con un identificador por concepto, su categoría, imagen, audio, licencia y estado de validación clínica. Los juegos lo leerían a través de un adaptador que devuelve exactamente los mismos datos que hoy (`label` y `symbol`). Así, la primera entrega **no cambia nada visible ni clínico**.
- **M-08.** Sustituye progresivamente los emojis terapéuticos por fotografías o ilustraciones con licencia verificable. Se haría juego a juego y solo con imágenes que el equipo de logopedia haya validado.

**Fuera de alcance:**

- la lógica clínica, los niveles y las puntuaciones;
- los iconos decorativos de la interfaz;
- los ocho juegos nuevos;
- la auditoría WCAG;
- TEC-07, que sigue pendiente de pruebas reales.

## 2. Inventario de conceptos únicos

La tabla se genera con `node tools/inventario-estimulos.mjs`, que lee `public/script.js` sin modificarlo. La versión completa y filtrable está en:

- [`banco-estimulos/inventario-conceptos.csv`](banco-estimulos/inventario-conceptos.csv);
- [`banco-estimulos/inventario-conceptos.json`](banco-estimulos/inventario-conceptos.json).

**Cifras:**

- 90 conceptos: 84 estímulos y 6 apoyos de Ling.
- 40 están afectados por algún hallazgo BE.
- 25 ya tienen una fotografía verificada en EnLogopedia.

**Representación propuesta** (a validar en CLI-04):

| Representación | Conceptos |
|---|---|
| Fotografía | 62 |
| Fotografía sin persona identificable | 4 |
| Ilustración | 13 |
| Ilustración de apoyo de Ling | 6 |
| Revisión clínica antes de decidir | 5 |

**Leyenda de juegos:**

- Id: Identificación
- Comp: Comprensión
- PM: Pares mínimos
- MA-s: Memoria auditiva (sonidos)
- MA-p: Memoria auditiva (palabras)
- Rec: Reconocimiento, que solo usa audio y texto
- Mem: Memory
- Ling: Sonidos de Ling, como apoyo

La columna «EnLog.» indica si EnLogopedia ya tiene una foto verificada.

| Concepto | Id | Categoría | Juegos | Emoji actual | Audio | Imagen necesaria | EnLog. | Hallazgos |
|---|---|---|---|---|---|---|---|---|
| Agua | `agua` | naturaleza | MA-s, Rec | 💧 | `water-flowing.mp3` | foto | — | — |
| Ambulancia | `ambulancia` | transporte | MA-s, Rec | 🚑 | `ambulance.wav` | foto | — | — |
| Aplausos | `aplausos` | acciones | MA-s, Rec | 👏 | `applause.wav` | ilustración | — | — |
| avión | `avion` | ling | Ling | ✈️ | — | ilustración (apoyo de Ling) | sí | — |
| Bala | `bala` | objetos | PM | 🔫 | — | revisión clínica | — | BE-07 |
| Barco | `barco` | transporte | PM, Id, Comp, MA-p, Mem | ⛵ | — | foto | sí | BE-10 |
| Basta | `basta` | acciones | PM | ✋ | — | ilustración | — | BE-13 |
| Bata | `bata` | ropa | PM | 🥼 | — | foto | — | — |
| Beso | `beso` | cuerpo | PM | 💋 | — | ilustración | — | — |
| Boca | `boca` | cuerpo | PM | 👄 | — | foto sin persona identificable | — | — |
| Bota | `bota` | ropa | PM, Id | 👢 | — | foto | sí | — |
| búho | `buho` | ling | Ling | 🦉 | — | ilustración (apoyo de Ling) | — | — |
| Cama | `cama` | casa | PM | 🛌 | — | foto | sí | BE-05 |
| Cana | `cana` | cuerpo | PM | 👩‍🦳 | — | ilustración | — | — |
| Capa | `capa` | ropa | PM | 🦸 | — | foto | — | BE-14 |
| Carta | `carta` | objetos | PM | ✉️ | — | foto | — | — |
| Casa | `casa` | casa | PM, Id, MA-p, Mem | 🏠 | — | foto | — | — |
| Cata | `cata` | alimentos | PM | 🍷 | — | revisión clínica | — | BE-02 |
| Cloro | `cloro` | casa | PM | 🧴 | — | revisión clínica | — | BE-12 |
| Coche | `coche` | transporte | Id, Comp, MA-s, Rec, MA-p, Mem | 🚗 | `car-horn.mp3` | foto | sí | — |
| Codo | `codo` | cuerpo | PM | 💪 | — | foto sin persona identificable | — | BE-14 |
| Copa | `copa` | alimentos | PM | 🏆 | — | foto | — | BE-14 |
| Coro | `coro` | objetos | PM | 🎶 | — | ilustración | — | BE-12 |
| Costa | `costa` | naturaleza | PM | 🏖️ | — | foto | — | — |
| Cota | `cota` | objetos | PM | 📏 | — | ilustración | — | BE-12 |
| Cuna | `cuna` | casa | PM | 🛏️ | — | foto | — | BE-05 |
| Cura | `cura` | objetos | PM | 🩹 | — | foto | — | BE-02 |
| Fila | `fila` | acciones | PM | 🚶‍♀️🚶 | — | ilustración | — | — |
| Flor | `flor` | naturaleza | MA-p, Mem | 🌸 | — | foto | sí | — |
| Foca | `foca` | animales | PM | 🦭 | — | foto | sí | — |
| Foto | `foto` | casa | PM, Id | 🖼️ | — | foto | — | BE-09 |
| Fresa | `fresa` | alimentos | Id | 🍓 | — | foto | sí | — |
| Gasa | `gasa` | objetos | PM | 🩹 | — | foto | — | BE-02 |
| Gato | `gato` | animales | PM, Id, MA-p, Mem | 🐈 | — | foto | sí | — |
| Lata | `lata` | alimentos | PM | 🥫 | — | foto | — | — |
| Libro | `libro` | casa | MA-p, Mem | 📘 | — | foto | — | — |
| Llama | `llama` | animales | PM | 🦙 | — | foto | sí | — |
| Llave | `llave` | casa | MA-p, Mem | 🔑 | — | foto | sí | — |
| Lluvia | `lluvia` | naturaleza | MA-s, Rec | 🌧️ | `rain.wav` | foto | — | — |
| Luna | `luna` | naturaleza | PM, MA-p, Mem | 🌙 | — | foto | sí | — |
| Manzana | `manzana` | alimentos | PM | 🍎 | — | foto | sí | — |
| Mapa | `mapa` | objetos | PM | 🗺️ | — | foto | — | — |
| Masa | `masa` | alimentos | PM | 🍞 | — | foto | — | BE-02 |
| Mata | `mata` | naturaleza | PM | 🌱 | — | foto | — | BE-14 |
| Mesa | `mesa` | casa | PM, Id, MA-p | 🍽️ 🪑 | — | foto | sí | BE-01, BE-02 |
| Moto | `moto` | transporte | PM, Id, MA-p, Mem | 🏍️ | — | foto | sí | BE-03 |
| Motocicleta | `motocicleta` | transporte | Comp, MA-s, Rec | 🏍️ | `motorcycle.wav` | foto | — | BE-03 |
| Paga | `paga` | objetos | PM | 💶 | — | ilustración | — | BE-12 |
| Pájaro | `pajaro` | animales | Id, Comp | 🐦 | — | foto | — | BE-02, BE-04 |
| Pájaros | `pajaros` | animales | MA-s, Rec | 🐦 | `birds.wav` | foto | — | BE-02, BE-04 |
| Pala | `pala` | objetos | PM | ⛏️ | — | foto | — | BE-06 |
| Palo | `palo` | naturaleza | PM | 🪵 | — | foto | — | BE-14 |
| Pan | `pan` | alimentos | MA-p, Mem | 🍞 | — | foto | sí | BE-02 |
| Pasa | `pasa` | alimentos | PM | 🍇 | — | foto | — | — |
| Pata | `pata` | cuerpo | PM | 🐾 | — | foto sin persona identificable | — | BE-14 |
| Pato | `pato` | animales | PM, Id, MA-p, Mem | 🦆 | — | foto | sí | — |
| Pelo | `pelo` | cuerpo | PM | 💇 | — | foto sin persona identificable | — | BE-14 |
| Pelota | `pelota` | objetos | Id, MA-p, Mem | ⚽ | — | foto | sí | — |
| Pena | `pena` | acciones | PM | 😢 | — | ilustración | — | BE-13 |
| Pera | `pera` | alimentos | PM | 🍐 | — | foto | sí | — |
| Perro | `perro` | animales | Id, Comp, MA-s, Rec, MA-p, Mem | 🐕 | `dog-bark.mp3` | foto | sí | — |
| Pesa | `pesa` | objetos | PM | 🏋️ | — | foto | — | — |
| Peso | `peso` | objetos | PM | ⚖️ | — | foto | — | — |
| Pez | `pez` | animales | Id, Comp, MA-p, Mem | 🐟 | — | foto | sí | — |
| Pila | `pila` | casa | PM | 🔋 | — | foto | — | — |
| Pino | `pino` | naturaleza | PM | 🌲 | — | foto | — | — |
| Pisa | `pisa` | acciones | PM | 👣 | — | ilustración | — | BE-13 |
| Pito | `pito` | objetos | PM | 📯 | — | foto | — | BE-14 |
| Plaga | `plaga` | objetos | PM | 🐜 | — | ilustración | — | BE-12 |
| Plato | `plato` | alimentos | PM | 🍽️ | — | foto | sí | BE-02 |
| Presa | `presa` | objetos | PM | 🔒 | — | revisión clínica | — | BE-08 |
| Prisa | `prisa` | acciones | PM | 🏃 | — | ilustración | — | BE-13 |
| Puerta | `puerta` | casa | Id, Comp, MA-s, Rec, MA-p, Mem | 🚪 | `door.wav` | foto | — | — |
| ¡qué rico! | `que-rico` | ling | Ling | 😋 | — | ilustración (apoyo de Ling) | — | — |
| Rama | `rama` | naturaleza | PM | 🌿 | — | foto | — | BE-14 |
| Rata | `rata` | animales | PM | 🐀 | — | foto | — | — |
| ratón | `raton` | ling | Ling | 🐭 | — | ilustración (apoyo de Ling) | sí | — |
| Reloj | `reloj` | casa | Id, Comp, MA-s, Rec, MA-p, Mem | 🕒 | `clock.wav` | foto | sí | — |
| Saco | `saco` | ropa | PM | 🧥 | — | revisión clínica | — | BE-11 |
| serpiente | `serpiente` | ling | Ling | 🐍 | — | ilustración (apoyo de Ling) | — | — |
| silencio | `silencio` | ling | Ling | 🤫 | — | ilustración (apoyo de Ling) | — | — |
| Sopa | `sopa` | alimentos | PM | 🍲 | — | foto | — | — |
| Taco | `taco` | alimentos | PM | 🌮 | — | foto | — | — |
| Tapa | `tapa` | casa | PM | 🫙 | — | foto | — | BE-14 |
| Taza | `taza` | alimentos | PM, Id, MA-p, Mem | ☕ | — | foto | sí | — |
| Teléfono | `telefono` | casa | Id, Comp, MA-s, Rec | ☎️ | `telephone-ring.mp3` | foto | — | — |
| Timbre | `timbre` | casa | MA-s, Rec | 🔔 | `doorbell.mp3` | foto | — | — |
| Toro | `toro` | animales | PM | 🐂 | — | foto | — | — |
| Velo | `velo` | ropa | PM | 👰 | — | ilustración | — | BE-14 |
| Vino | `vino` | alimentos | PM | 🍷 | — | foto | — | BE-02 |

## 3. Hallazgos BE-01 a BE-14 y resolución propuesta

| Id | Conceptos | Problema | Resolución propuesta | Decide |
|---|---|---|---|---|
| BE-01 | mesa | Silla 🪑 o plato 🍽️ | Foto de una mesa. Hecha en la muestra | Técnico; valida logopedia |
| BE-02 | mesa/plato, vino/cata, masa/pan, gasa/cura, pájaro/pájaros | Mismo emoji para palabras distintas | Una imagen distinta por concepto. El banco comprueba que dos opciones de un mismo ejercicio no comparten imagen | Técnico |
| BE-03 | moto, motocicleta | Dos palabras para el mismo estímulo | Decidir si son dos conceptos o uno con variante. No se cambia ninguna palabra sin decisión | Logopedia |
| BE-04 | pájaro, pájaros | Singular y plural con el mismo emoji | «Pájaros» como concepto propio, ligado al sonido `birds.wav`; foto de varios pájaros | Logopedia |
| BE-05 | cama, cuna | La cuna es una cama y la cama, una persona acostada | Dos fotos claramente distintas. Hecha en la muestra | Técnico; valida logopedia |
| BE-06 | pala | Un pico ⛏️ | Foto de una pala. Hecha en la muestra | Técnico |
| BE-07 | bala | Pistola 🔫; contenido violento | Ilustración neutra de una bala, o sustituir el par mp-10 | Logopedia |
| BE-08 | presa | Candado 🔒 | Decidir el sentido (embalse o animal cazado) y buscar la foto | Logopedia |
| BE-09 | foto | Cuadro enmarcado 🖼️ | Foto propia de fotografías impresas: dos rondas en Commons no dieron una candidata válida | Técnico, con foto propia |
| BE-10 | barco | Velero ⛵ | Foto de un barco sin velas (pesquero o ferri). La foto de EnLogopedia también es un velero | Técnico; valida logopedia |
| BE-11 | saco | Abrigo 🧥, un uso americano | Decidir si se mantiene «Me pongo el saco» o se cambia el ejercicio | Logopedia |
| BE-12 | plaga, coro, cloro, cota, paga | Conceptos poco representables | Ilustración, o revisar si conviene mantenerlos | Logopedia |
| BE-13 | pisa, prisa, basta, pena | Verbos, interjecciones y emociones | Ilustración. La muestra incluye «fila» como ejemplo | Logopedia |
| BE-14 | pata, pelo, velo, capa, codo, tapa, mata, rama, pito, palo, copa | Emoji aproximado | Foto específica (pata de animal, codo, tapa de un bote…), sin personas identificables | Técnico; valida logopedia |

## 4. M-07 · Banco común de estímulos

### 4.1 Archivos

| Archivo | Función | ¿Se publica? |
|---|---|---|
| `datos/estimulos.json` | Fuente única y editable del banco | No |
| `public/estimulos-datos.js` | Archivo generado a partir del JSON; define `window.FUNCAUDIO_ESTIMULOS` | Sí |
| `tools/estimulos/generar-banco.mjs` | Valida el JSON y genera el archivo anterior | No |
| `docs/licencias/imagenes-estimulos.csv` | Registro legible de autoría y licencias | No |

**Por qué un JavaScript generado y no `fetch` del JSON.** Hoy `script.js` arranca de forma síncrona. Cargar el JSON con `fetch` obligaría a reorganizar el arranque y añadiría un punto de fallo sin conexión. Con un `<script src="estimulos-datos.js">` delante de `script.js`:

- el banco está disponible igual que los datos actuales;
- funciona sin conexión;
- no hace falta compilar la web.

### 4.2 Esquema

```json
{
  "version": "1.0.0",
  "categorias": ["animales", "alimentos", "casa", "objetos", "naturaleza", "ropa", "transporte", "cuerpo", "acciones", "ling"],
  "conceptos": {
    "mesa": {
      "etiqueta": "Mesa",
      "tipo": "estimulo",
      "categoria": "casa",
      "emoji": "🍽️",
      "imagen": { "src": "images/estimulos/casa/mesa.webp", "ancho": 480, "alto": 480, "tipo": "foto", "licencia": "IMG-mesa" },
      "audio": null,
      "claves": { "identificationTargets": "table", "minimalPairVisuals": "mesa", "auditoryMemoryWordVisuals": "mesa" },
      "hallazgos": ["BE-01", "BE-02"],
      "validacion": { "estado": "pendiente", "fecha": null, "observaciones": "" }
    }
  },
  "licencias": {
    "IMG-mesa": {
      "autor": "…", "fuente": "Wikimedia Commons", "url": "https://commons.wikimedia.org/wiki/File:…",
      "licencia": "CC BY-SA 4.0", "urlLicencia": "https://creativecommons.org/licenses/by-sa/4.0/",
      "fechaConsulta": "DD/MM/AAAA", "modificaciones": "Reducida y convertida a WebP"
    }
  }
}
```

**Reglas:**

- El `id` es estable, en español, sin tildes y en minúsculas.
- `claves` enlaza con las claves actuales de `script.js` (`dog`, `table`…). Así se migra sin tocar los ejercicios, que siguen usando sus claves.
- `emoji` se conserva siempre como respaldo y para comparar.
- `validacion.estado` puede ser `pendiente`, `validada` o `rechazada`. Solo se muestra la imagen de un concepto `validada`; si no, se mantiene el emoji.

### 4.3 Integración sin cambiar la lógica

Un adaptador devuelve la misma forma `{ label, symbol }` que usan hoy las seis estructuras. Por ejemplo:

```js
// Devuelve el visual de una clave antigua; si el concepto no tiene imagen validada, el emoji de siempre.
function stimulusVisual(structure, key, fallback) { /* busca en FUNCAUDIO_ESTIMULOS por claves[structure] */ }
```

En la primera entrega:

- las estructuras de datos siguen en `script.js`;
- solo se comprueba con pruebas automáticas que el banco reproduce exactamente las mismas etiquetas y emojis;
- en una segunda entrega, las estructuras de etiquetas y emojis pasan a leerse del banco.

Ejercicios, niveles, opciones, respuestas y puntuaciones no se mueven.

### 4.4 Validaciones automáticas en `generar-banco.mjs`

- Toda clave usada en `script.js` tiene concepto.
- No hay ids repetidos ni conceptos sin etiqueta o sin categoría.
- Toda imagen y todo audio existen en `public/` y tienen licencia registrada con autoría, URL y fecha.
- En un mismo ejercicio no hay dos opciones con la misma imagen o el mismo emoji (BE-02).
- Ninguna imagen con validación `pendiente` o `rechazada` se marca como visible.

### 4.5 Verificación

Los nueve juegos se verifican igual que en M-06, con y sin conexión, comparando etiquetas, emojis y respuestas antes y después. El resultado esperado es una pantalla idéntica.

## 5. M-08 · Fotografías e ilustraciones

### 5.1 Metodología

Es la misma metodología que EnLogopedia (`scripts/commons-search.mjs`, `commons-download.mjs` y `lib/registro.mjs`), adaptada en `tools/estimulos/`:

1. **Conceptos y búsquedas** (`conceptos.json`): consultas en inglés o español y, mejor todavía, categorías de Commons (`incategory:"Cribs"`).
2. **Preselección automática** con `commons-buscar.mjs`:
   - solo licencias CC0, dominio público, CC BY y CC BY-SA;
   - fotos de al menos 900 px de ancho;
   - SVG o PNG para las ilustraciones;
   - genera hojas de contactos numeradas.
3. **Revisión humana** de las hojas: concepto claro, sin marcas destacadas, sin personas reconocibles y coherente con las demás.
4. **Importación** con `commons-importar.mjs`:
   - vuelve a comprobar la licencia en Commons en cada ejecución y descarta la imagen si ya no es admitida;
   - descarga, reduce a 480 px, aplana sobre fondo blanco y convierte a WebP con calidad 76;
   - registra autoría, licencia, URL de origen y de licencia, fecha, modificaciones y observaciones (`registro.json` y `registro.csv`);
   - la imagen entra con validación clínica `pendiente`.
5. **Validación clínica** por el equipo de logopedia. Solo después pasa al banco como `validada`.
6. **Créditos visibles.** Las licencias CC BY y CC BY-SA exigen atribución, así que M-08 necesita una sección o página de créditos accesible en la web. Su contenido y su ubicación son decisión de Funcasor.

**Reutilización de EnLogopedia.** Sus 104 imágenes ya están verificadas. 25 coinciden con conceptos de FUNCAUDIO y se pueden importar con el mismo script, que vuelve a comprobar la licencia, aplicando el criterio clínico propio. Por ejemplo, su «barco» es un velero y no resuelve BE-10.

**Otras fuentes:**

| Fuente | Valoración |
|---|---|
| Fotos propias o encargadas | La mejor opción para los conceptos difíciles (foto, presa, codo, tapa). Requieren cesión por escrito y ninguna persona identificable |
| Openverse | Agrega fuentes CC y sirve para buscar; la licencia se verifica siempre en la fuente original |
| Pictogramas ARASAAC | Habituales en logopedia, pero con licencia CC BY-NC-SA. Funcasor debe confirmar si encaja en su uso |
| Bancos como Unsplash o Pexels | Licencias propias sin garantía de cesión de imagen de las personas. Descartados para estímulos con personas |

La información sobre licencias es técnica y orientativa; la conformidad final corresponde a Funcasor.

### 5.2 Integración en los juegos

- La imagen ocupa el lugar del emoji dentro del mismo botón:
  ```html
  <span class="target-symbol" aria-hidden="true"><img class="stimulus-image" src="…" alt="" width="…" height="…"></span>
  ```
  El nombre accesible del botón (`aria-label`) y las etiquetas que se pueden ocultar no cambian.
- **CSS nuevo, mínimo:** `.stimulus-image` con tamaño fluido (de 96 a 150 px), `aspect-ratio: 1`, `object-fit: contain` y fondo blanco. La estética de las tarjetas se mantiene.
- **Respaldo:** si un concepto no tiene imagen validada, o la imagen no carga, se muestra el emoji actual.
- **Carga:** las imágenes se crean al pintar cada ejercicio, así que solo se descargan las de la pantalla en curso. Se reservan `width` y `height` para que no haya saltos. Todo es local, en `public/images/estimulos/`, y funciona sin conexión.
- **Peso estimado:** unos 24 KB de media en la muestra, unos 2 MB para unos 85 conceptos. Nunca se descargan todas a la vez.
- **Orden de juegos propuesto:**
  1. Identificación (18 conceptos);
  2. Comprensión (9);
  3. Memoria auditiva y Memory (30);
  4. Pares mínimos (64), el que más hallazgos tiene y necesita más decisiones clínicas.

  Cada paso se verifica por separado.

### 5.3 Emojis que se mantienen

Los iconos decorativos no forman parte del banco y no cambian:

- menú de juegos (👂 ⚖️ 🔁 🃏);
- estado de Detección (🔊 ⏸), pendiente de CLI-01;
- dorso de las cartas en el modo de escucha de Memory (🔊).

Los apoyos de Ling entran en el banco con el tipo `apoyo`, separados de los estímulos.

## 6. Muestra representativa

**Cómo verla.** Página interna, no publicada, en `recursos/muestra-estimulos/`:

```powershell
node tools/serve.mjs . 5174
```

Después, abre `http://127.0.0.1:5174/recursos/muestra-estimulos/`.

| Concepto | Tipo | Procedencia | Licencia | Peso | Qué demuestra |
|---|---|---|---|---|---|
| Perro | Foto | EnLogopedia | CC0 | 20 KB | Reutilización directa |
| Taza | Foto | EnLogopedia | CC BY-SA 4.0 | 13 KB | Reutilización directa |
| Mesa | Foto | EnLogopedia | CC BY-SA 4.0 | 21 KB | Resuelve BE-01 |
| Cama | Foto | EnLogopedia | CC BY 3.0 | 31 KB | Resuelve BE-05 junto con cuna |
| Barco | Foto | EnLogopedia | CC BY-SA 3.0 | 17 KB | **No resuelve BE-10** (velero): hace falta criterio propio |
| Moto | Foto | EnLogopedia | CC BY-SA 4.0 | 43 KB | BE-03 sigue siendo una decisión de palabra, no de imagen |
| Cuna | Foto | Commons, 2.ª consulta | CC BY-SA 4.0 | 64 KB | Resuelve BE-05 |
| Pala | Foto | Commons, 2.ª ronda | CC BY-SA 4.0 | 4 KB | Resuelve BE-06 |
| Sopa | Foto | Commons, 2.ª ronda | CC BY-SA 3.0 | 25 KB | Alimento con contexto de mesa |
| Pino | Foto | Commons | CC BY 4.0 | 25 KB | Pino canario: referencia cercana a Canarias |
| Teléfono | Foto | Commons | CC BY-SA 4.0 | 16 KB | Objeto aislado; marca pequeña visible |
| Fila | Ilustración | Commons | Dominio público | 9 KB | Ilustración para conceptos poco fotografiables (BE-13) |

**Total:** 288 KB. Las 12 licencias se comprobaron de nuevo en Commons al importar. La autoría y la procedencia están en `recursos/muestra-estimulos/registro.json` y `registro.csv`.

**Lecciones de la muestra:**

- Las búsquedas genéricas en Commons traen mucho ruido: «crib» devuelve belenes y «pala», chimpancés. Las categorías de Commons y una segunda ronda mejoran mucho el resultado. La revisión humana es imprescindible.
- Algunos conceptos no tienen una buena candidata (foto, tras dos rondas) y necesitan foto propia o ilustración.
- La API de Commons limita el ritmo (HTTP 429). Los scripts esperan y reintentan, así que hay que prever tandas por fases.
- Reutilizar imágenes de otro proyecto no basta: cada imagen se valora con el criterio clínico de FUNCAUDIO.
- Las fotos tienen proporciones distintas. Para un aspecto uniforme se propone un recorte cuadrado revisado a mano al importar.

## 7. Plan y aprobaciones

| Fase | Contenido | Cambia la web | Requiere |
|---|---|---|---|
| M-07a | `datos/estimulos.json`, generador, validaciones y `estimulos-datos.js` cargado sin uso | No visible | Tu aprobación |
| M-07b | El adaptador sustituye las estructuras de etiquetas y emojis; resultado idéntico | No visible | Tu aprobación y la verificación de los 9 juegos |
| M-08a | Decisiones CLI-04 (BE-03, 04, 07, 08, 11, 12, 13) y criterio visual | No | Equipo de logopedia |
| M-08b | Búsqueda e importación por categorías; validación clínica de cada imagen | No | Equipo de logopedia |
| M-08c | Imágenes en Identificación y créditos visibles | Sí | Tu aprobación y el texto de créditos de Funcasor |
| M-08d | Resto de juegos, uno a uno | Sí | Tu aprobación en cada paso |

Después vendrá la auditoría WCAG 2.2 AA, con las imágenes ya integradas.

## 8. Decisiones pendientes

1. Aprobar el enfoque de M-07: JSON como fuente y JavaScript generado.
2. Aprobar M-08 con la metodología de EnLogopedia y la reutilización de sus imágenes con criterio propio.
3. Equipo de logopedia: hallazgos BE-03, 04, 07, 08, 11, 12 y 13, y validación de las 12 imágenes de la muestra.
4. Funcasor: ubicación y texto de los créditos de imágenes, y uso o no de pictogramas ARASAAC.
5. Si se aceptan fotos propias para los conceptos sin candidata en Commons.
