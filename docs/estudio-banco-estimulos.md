# Estudio inicial del banco unificado de estímulos

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Fecha: 02/12/2026
Estado: estudio inicial, sin implementar. No se ha modificado ningún dato ni juego.

Relacionado con:

- H-02 y H-03, y EV-05 (bancos de estímulos en JSON), en [`propuestas-evolucion.md`](propuestas-evolucion.md);
- CLI-03 (validación con personas usuarias), en [`seguimiento-wcag22.md`](seguimiento-wcag22.md).

## 1. Objetivo y alcance

El objetivo es:

- inventariar los emojis que funcionan como estímulos terapéuticos en los nueve juegos;
- detectar los conceptos repetidos, incoherentes o ambiguos;
- proponer un banco común en JSON;
- valorar si conviene sustituir los emojis por fotografías reales.

Lo que es contenido clínico (palabras, contrastes, imágenes válidas para cada concepto) se propone para que lo decida el equipo de logopedia. Este estudio no lo cambia.

## 2. Método

El inventario se obtuvo de forma automática a partir de `public/script.js`:

- se recorrieron las estructuras de datos con campo `symbol`;
- se agruparon por etiqueta y por emoji;
- se revisaron a mano `public/index.html` y las plantillas de cada juego.

Las cifras corresponden a la versión del 02/12/2026 (rama `integracion-local-remoto`).

## 3. Inventario por juego

| Juego | Estructura de datos | Entradas | Uso del emoji |
|---|---|---|---|
| Detección | — | 0 | No usa estímulos visuales. Solo el estado «🔊 Hay sonido / ⏸ No hay sonido», que es un icono de interfaz |
| Discriminación | — | 0 | No usa estímulos visuales |
| Identificación | `identificationTargets` | 18 | Pictograma de cada opción del conjunto cerrado |
| Reconocimiento | `soundNames` | 12 | Solo texto, sin emojis. Los sonidos llegan de `everydaySoundFiles` |
| Comprensión | `comprehensionTargets` | 12 (9 con emoji) | Pictograma de los objetos. Las 3 formas geométricas se dibujan con CSS |
| Sonidos de Ling | `lingSounds` | 6 | Apoyo mnemotécnico (avión para /a/, ratón para /i/, etc.), no estímulo que se identifica |
| Pares mínimos | `minimalPairVisuals` | 64 | Pictograma de cada palabra del par o del conjunto de opciones |
| Memoria auditiva | `auditoryMemorySoundVisuals` y `auditoryMemoryWordVisuals` | 12 y 18 | Opciones para reconstruir la secuencia (sonidos o palabras) |
| Memory | `auditoryMemoryWordVisuals` (17 palabras de `memoryWords`) | Compartida | Cara de las cartas en los modos de imagen |

**Total:** 130 entradas con emoji, que corresponden a 90 etiquetas distintas. Si se unen «moto» y «motocicleta», y «pájaro» y «pájaros», salen unos 82 conceptos léxicos más 6 apoyos de Ling.

Además, el mismo concepto tiene claves en dos idiomas: `dog` en Identificación, Comprensión y Memoria (sonidos), y `perro` en Memoria (palabras). A eso se suman los nombres en `soundNames` y `targetNames`. En total hay seis estructuras paralelas para el mismo léxico.

## 4. Hallazgos

### 4.1 Conceptos repetidos en varias estructuras

19 conceptos aparecen en dos o más estructuras, con datos duplicados que hay que mantener a mano:

| Concepto | Estructuras | Observación |
|---|---|---|
| Perro, coche, reloj, puerta, barco | 4 | Mismo emoji en todas |
| Taza, casa, gato, pato, moto, pez, teléfono, mesa | 3 | «Mesa» con emoji distinto (ver 4.2) |
| Foto, luna, bota, pájaro, pelota, motocicleta | 2 | — |

### 4.2 Incoherencias

| Id | Hallazgo | Impacto |
|---|---|---|
| BE-01 | **«Mesa»** se representa con 🪑 (una silla) en Identificación y con 🍽️ (plato y cubiertos) en Pares mínimos y Memoria auditiva. Ninguno de los dos muestra una mesa. | Alto: la imagen no corresponde a la palabra |
| BE-02 | **Mismo emoji para conceptos distintos:** 🍽️ mesa y plato; 🍷 vino y cata; 🍞 masa y pan; 🩹 gasa y cura; 🐦 pájaro y pájaros. | Medio: ahora no coinciden en un mismo ejercicio, pero un banco ampliado podría presentar dos opciones iguales (H-03) |
| BE-03 | **«Moto» y «Motocicleta»** para el mismo emoji. Identificación y Memoria (palabras) dicen «Moto»; Comprensión y Memoria (sonidos) dicen «Motocicleta». | Medio: cambia la palabra oída y su longitud, algo relevante en la percepción auditiva |
| BE-04 | **Singular y plural:** 🐦 es «Pájaro» en Identificación y «Pájaros» en Memoria (sonidos). | Bajo |
| BE-05 | **«Cama» 🛌 y «Cuna» 🛏️:** la cuna se representa con una cama y la cama con una persona acostada. | Alto en el par mp-35 y en las opciones de nivel 5 |

### 4.3 Representaciones ambiguas o poco adecuadas

Son propuestas para que las revise el equipo de logopedia; no son decisiones.

| Id | Palabra | Emoji | Problema |
|---|---|---|---|
| BE-06 | Pala | ⛏️ | Es un pico, no una pala (Unicode no tiene emoji de pala) |
| BE-07 | Bala | 🔫 | Muestra una pistola, no una bala, y es un contenido violento para un público que puede ser infantil |
| BE-08 | Presa | 🔒 | Un candado no representa ni «embalse» ni «animal cazado» |
| BE-09 | Foto | 🖼️ | Es un cuadro enmarcado; puede leerse como «cuadro» |
| BE-10 | Barco | ⛵ | Es un velero; puede leerse como «velero» |
| BE-11 | Saco | 🧥 | Muestra un abrigo. En el español de Canarias y de la Península, «saco» es sobre todo un costal; «chaqueta» es un uso americano. La frase «Me pongo el saco» confirma ese uso |
| BE-12 | Plaga, coro, cloro, cota, paga | 🐜 🎶 🧴 📏 💶 | Conceptos abstractos o poco representables: el emoji muestra otra cosa (hormiga, notas, frasco, regla, billete) |
| BE-13 | Pisa, prisa, basta, pena | 👣 🏃 ✋ 😢 | Verbos, interjecciones o emociones: la imagen depende de interpretarla |
| BE-14 | Pata, pelo, velo, capa, codo, tapa, mata, rama, pito, palo, copa | 🐾 💇 👰 🦸 💪 🫙 🌱 🌿 📯 🪵 🏆 | La imagen representa algo próximo, no la palabra (huellas, peluquería, novia, superhéroe, bíceps, tarro, brote, hierba, corneta, tronco, trofeo) |

### 4.4 Limitaciones técnicas de los emojis

- **Aspecto distinto según el sistema.** Windows, Android, iOS y macOS dibujan cada emoji de forma diferente. La misma persona puede ver imágenes distintas en la consulta y en casa, y eso afecta a la estabilidad del estímulo.
- **Emojis recientes que pueden no mostrarse.** Por ejemplo 🫙 (Unicode 14), 🦭 y 🪵 (Unicode 13) y 🩹 (Unicode 12). En sistemas antiguos, como Windows 10 sin actualizar, aparecen como un recuadro vacío.
- **Accesibilidad.** Hoy los emojis llevan `aria-hidden="true"` y la etiqueta se ofrece como texto, lo que es correcto. Cualquier sustitución tiene que mantener ese criterio (ver 6.4).

### 4.5 Emojis terapéuticos y emojis de interfaz

| Tipo | Dónde | Criterio |
|---|---|---|
| **Estímulo terapéutico** | Identificación, Comprensión, Pares mínimos, Memoria auditiva y Memory | Forma parte del ejercicio: la persona relaciona lo que oye con la imagen. Va al banco de estímulos y lo valida el equipo clínico |
| **Apoyo mnemotécnico** | Sonidos de Ling (✈️ 🐭 🦉 🐍 🤫 😋) | Ayuda a asociar el sonido, pero no es la respuesta. Va al banco con el tipo `apoyo` |
| **Icono decorativo de interfaz** | Menú de juegos (👂 ⚖️ 🔁 🃏 en `index.html`), estado de Detección (🔊 ⏸) y dorso de carta en Memory (🔊) | No forma parte del estímulo. Se queda fuera del banco y en el futuro puede pasar a SVG, como los iconos de las fases de Erber. ⚖️ coincide con el estímulo «peso», así que conviene cambiarlo para que no se confundan |

## 5. Propuesta de banco común en JSON

Desarrolla EV-05.

**Ubicación:** `public/data/estimulos.json`. Lo sirve el mismo servidor y no depende de internet. Hay dos formas de cargarlo:

- con `fetch` al iniciar, guardándolo en memoria;
- convertido en módulo ES (`estimulos.js`), cuando se aplique EV-02, si se prefiere no depender de `fetch`.

**Principios:**

1. Un concepto, un id estable en español y sin tildes (`perro`, `motocicleta`), usado por todos los juegos. Las claves en inglés (`dog`) se migran con una tabla de equivalencias.
2. Cada concepto tiene una sola etiqueta canónica. Las variantes («moto» o «motocicleta») son decisión clínica y se modelan como conceptos distintos o como un campo `variantes`.
3. La representación visual se separa del concepto. Un concepto puede tener emoji y fotografía, y el juego elige cuál mostrar.
4. Trazabilidad: cada imagen y cada audio apunta a un registro de licencia.
5. Cada concepto guarda su estado de validación clínica.

**Esquema propuesto:**

```json
{
  "version": "1.0.0",
  "actualizado": "AAAA-MM-DD",
  "conceptos": {
    "perro": {
      "etiqueta": "Perro",
      "tipo": "objeto",
      "categoria": "animales",
      "silabas": 2,
      "visual": {
        "emoji": "🐕",
        "foto": { "src": "images/estimulos/perro.webp", "ancho": 320, "alto": 320, "licencia": "IMG-001" }
      },
      "audio": { "src": "sounds/dog-bark.mp3", "duracionMaxMs": 1800, "licencia": "SND-mixkit-dog-bark" },
      "validacion": { "estado": "pendiente", "fecha": null }
    },
    "aaa": {
      "etiqueta": "Aaa",
      "tipo": "apoyo",
      "pista": "avión",
      "visual": { "emoji": "✈️" },
      "validacion": { "estado": "pendiente", "fecha": null }
    }
  },
  "licencias": {
    "IMG-001": {
      "fuente": "URL de origen",
      "autoria": "Nombre o entidad",
      "licencia": "CC0 1.0",
      "url_licencia": "https://creativecommons.org/publicdomain/zero/1.0/",
      "fecha_descarga": "DD/MM/AAAA",
      "modificaciones": "Recorte y conversión a WebP"
    }
  }
}
```

**Datos de cada juego.** Los ejercicios (`minimalPairExercises`, `identificationTasks`, `comprehensionTasks`…) siguen siendo propios de cada juego, pero solo guardan ids de concepto. Las reglas de cada juego (niveles, contrastes y número de opciones) no cambian.

**Validaciones automáticas** que serían posibles con EV-01:

- todo id usado en un ejercicio existe en el banco;
- en un mismo ejercicio no hay dos opciones con la misma imagen;
- toda foto y todo audio tienen licencia registrada;
- no queda ningún concepto sin etiqueta.

## 6. Sustitución por fotografías reales

### 6.1 Ventajas e inconvenientes

| Ventajas | Inconvenientes |
|---|---|
| Aspecto idéntico en todos los dispositivos | Hay que conseguir, revisar y licenciar unas 82 imágenes |
| Más cercano a los objetos reales, útil para la generalización | Las palabras abstractas o los verbos (BE-12, BE-13) siguen siendo difíciles de fotografiar |
| Resuelve BE-01 a BE-10 y BE-14 con imágenes específicas | Aumenta el peso de la página y exige un criterio estético común (fondo, encuadre, iluminación) |
| No depende de la versión de Unicode | Las fotos de personas (beso, boca, pelo, cana, velo) plantean un problema de protección de datos si alguien es identificable |

**Alternativa a valorar con el equipo de logopedia:** pictogramas de un sistema de comunicación aumentativa, por ejemplo ARASAAC. Son coherentes entre sí y se usan habitualmente en logopedia. Su licencia (CC BY-NC-SA, según su web) impone condiciones de reconocimiento, uso no comercial y compartir igual, que Funcasor debe confirmar antes de usarlos. Es una referencia orientativa, no una valoración legal.

### 6.2 Formato y optimización

- **WebP**, con calidad entre 75 y 80, y opcionalmente AVIF con WebP de respaldo mediante `<picture>`. Enlaza con TEC-04.
- **Tamaño:** 320 × 320 px, el doble de los 160 px de visualización como máximo, para pantallas de alta densidad. Objetivo: menos de 25 KB por imagen, unos 2 MB para todo el banco.
- **Criterio común:** fondo neutro y claro, objeto centrado, sin texto y sin marcas comerciales visibles. Contraste suficiente con el fondo de la tarjeta (criterio 1.4.11 si la imagen transmite información).
- **Carga:** precargar solo las imágenes del ejercicio en curso, sin `loading="lazy"` en las opciones visibles, y reservar `width` y `height` para evitar saltos de diseño.
- **Almacenamiento local** en `public/images/estimulos/`, sin enlaces externos, para que funcione sin conexión, de forma coherente con M-06 y EV-10.

### 6.3 Licencias verificables

Por orden de preferencia:

1. **Fotografías propias** de Funcasor o encargadas para el proyecto, con cesión de derechos por escrito y sin personas identificables.
2. **Dominio público o CC0**, por ejemplo Wikimedia Commons filtrando por licencia, u Openverse.
3. **CC BY**, con atribución en una página de créditos.

Las licencias propias de bancos como Unsplash o Pexels permiten el uso, pero no garantizan cesiones de imagen de las personas fotografiadas. Por eso no se recomiendan para estímulos con personas.

Cada imagen se registra en `docs/licencias/imagenes-estimulos.md`, igual que `docs/licencias/sonidos-mixkit.md`, y en el campo `licencias` del JSON con:

- fuente;
- autoría;
- licencia;
- URL de la licencia;
- fecha de descarga;
- modificaciones.

La conformidad final de las licencias corresponde a Funcasor. Esta propuesta es técnica y orientativa.

### 6.4 Accesibilidad

- La imagen del estímulo mantiene el criterio actual: `alt=""` o `aria-hidden="true"` cuando la etiqueta ya está en el nombre accesible del botón.
- Algunos juegos permiten ocultar la palabra («Mostrar palabras» en Identificación, textos en Pares mínimos y Memoria). Hay que revisar en la auditoría cómo se anuncia la opción a una persona con lector de pantalla sin revelar la respuesta. Esto ya ocurre con los emojis y no lo introduce la sustitución.

## 7. Próximos pasos propuestos

1. **Revisión clínica** de los hallazgos BE-01 a BE-14 por el equipo de logopedia, con la decisión «moto o motocicleta» y el criterio emoji, foto o pictograma (CLI-04).
2. **Prototipo del banco** con 10 conceptos de Identificación, sin cambiar la estética, cuando se apruebe EV-05.
3. **Prueba de fotografías** con 5 conceptos problemáticos (mesa, cuna, cama, pala, presa) para validar el criterio visual y el peso.
4. **Migración por juegos,** con pruebas automáticas (EV-01) antes y después de cada uno.

No se implementa nada de lo anterior sin aprobación.

**Continuación (02/12/2026):** inventario completo de conceptos, propuesta de implementación M-07 y M-08 y muestra de imágenes en [`propuesta-m07-m08.md`](propuesta-m07-m08.md).
