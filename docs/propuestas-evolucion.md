# Propuestas de evolución técnica de FUNCAUDIO

Proyecto: FUNCAUDIO (Servicio de Logopedia de Funcasor)
Fecha: 02/12/2026
Tipo: estudio técnico previo al documento maestro FUNCAUDIO v2.0
Estado: aprobado como estudio el 02/12/2026. Las propuestas EV-01 a EV-11 quedan como fases futuras del documento maestro v2.0; no se ha implementado ninguna, y el código, la estética y la lógica clínica no cambian.

## Finalidad decidida (02/12/2026)

La finalidad inicial de FUNCAUDIO es el **entrenamiento y la rehabilitación auditiva**. En esta fase:

- los resultados de las actividades son **temporales**;
- **no hay evaluación diagnóstica**;
- **no se almacenan datos personales**.

Esto encaja con EV-08 (registro temporal de sesión, sin identificadores) y excluye por ahora la persistencia de resultados asociados a personas, el seguimiento entre sesiones y EV-11, que necesitarían una decisión nueva, EIPD y análisis legal. EV-07 (dificultad adaptativa) debe presentarse como ajuste del entrenamiento, no como evaluación.

## 1. Objetivo y alcance

El objetivo es que FUNCAUDIO deje de ser una web informativa con juegos y pase a ser una plataforma especializada en rehabilitación auditiva. Este estudio analiza el código actual (`public/script.js`, `public/index.html` y `public/styles.css`, tras M-05) y propone cómo evolucionarlo sin romper lo que ya funciona.

Cada propuesta se identifica como `EV-XX` e indica:

- lo que existe hoy;
- la mejora propuesta;
- la complejidad (Baja, Media o Alta, relativa entre propuestas, sin estimación de horas);
- las dependencias;
- los riesgos.

Las decisiones que afectan a la intervención (niveles, criterios de avance, apoyos, estímulos) son clínicas. Aquí se proponen como parámetros configurables que conservan por defecto el comportamiento actual. Cualquier cambio de valor requiere la validación del equipo de logopedia (tareas `CLI`).

## 2. Resumen

- **El núcleo funciona y es robusto.** La reproducción ya resuelve bien la cancelación (marca `renderVersion`, temporizadores y esperas cancelables), el ruido de fondo con relación señal/ruido aproximada y la recuperación ante fallos de carga. Es la mejor base para un motor común.
- **El cuello de botella es la estructura.** Hay un único archivo de 2.728 líneas con:
  - estado global mutable (unas 20 variables `let`, más un objeto de estado por juego);
  - unas 540 líneas de datos incrustados;
  - siete diccionarios de imágenes y nombres que se solapan;
  - manejadores compartidos con ramas específicas por juego (11 comparaciones con `currentGame`).
  
  Añadir un juego obliga a tocar el código en muchos sitios.
- **Orden recomendado:**
  1. red de pruebas automáticas de los nueve juegos;
  2. modularización sin cambios de comportamiento;
  3. banco de estímulos en JSON;
  4. motor común de actividades;
  5. configuración y registro de resultados;
  6. PWA;
  7. backend, solo si el proyecto lo justifica.
- **Riesgos que condicionan v2.0** (orientativo, no sustituye el asesoramiento profesional):
  - Los resultados de rehabilitación vinculados a una persona son datos de salud, una categoría especial del RGPD (art. 9).
  - Si FUNCAUDIO llegara a evaluar, diagnosticar o monitorizar, podría entrar en el ámbito del Reglamento (UE) 2017/745 de productos sanitarios.

## 3. Funcionalidades existentes

### 3.1 Arquitectura actual

| Aspecto | Situación actual |
|---|---|
| Despliegue | Web estática en Netlify, que publica solo `public/` (M-05). Sin compilación ni dependencias en producción. |
| Código | `script.js` clásico (no es módulo ES), cargado al final de `index.html`. |
| Estructura de `script.js` | Datos (≈ líneas 1-540), eventos generales y formulario (≈ 540-660), renderizado por juego (≈ 660-1170), control de respuestas (≈ 1170-1650), audio, voz y ruido (≈ 1650-2060 y 2290-2520), Ling (≈ 2060-2290), Memory (≈ 2520-2728). |
| Renderizado | Plantillas de texto con `innerHTML` (22 usos), con datos internos y no de usuario. |
| Eventos | Delegación en `#game-actions` y `#game-stage`, con cadenas `if/else` por tipo de control. |
| Estado | Variables globales (`currentGame`, `currentAnswer`, `hasPlayedStimulus`, `answerLocked`…) y objetos por juego (`minimalPairState`, `auditoryMemoryState`, `lingState`, `memoryGameState`, `exerciseLevels`). |
| Audio | Web Audio API con ganancia maestra (volumen), tonos y ruido sintetizados, archivos locales (XHR y `decodeAudioData`, con caché), respaldo sintetizado si falla la carga, y voz del navegador (`speechSynthesis`, es-ES, velocidad 0,82). |
| Ruido de fondo | Murmullo, ruido rosa o lluvia, a +10, +5 o 0 dB respecto a una referencia RMS fija. Empieza 600 ms antes del estímulo. |
| Persistencia | Ninguna: no se usa `localStorage`, `sessionStorage` ni IndexedDB. Los marcadores se pierden al recargar. |
| PWA | No hay manifiesto ni service worker. |

### 3.2 Actividades

| Actividad | Estímulos | Fuente del audio | Dificultad | Puntuación | Configuración y apoyos |
|---|---|---|---|---|---|
| Detección | Tono de 620 Hz y 0,55 s, o silencio | Web Audio | Sin niveles | Solo feedback | Texto de estado visible al reproducir (CLI-01) |
| Discriminación | 6 pares de tonos: altura, duración e intensidad | Web Audio | Sin niveles | Solo feedback | Se indica el contraste trabajado |
| Identificación | 34 tareas en conjunto cerrado; secuencias de 1 a 4 palabras | Voz del navegador | 5 niveles; sube 1 nivel tras cada acierto, sin bajar | Solo feedback | Mostrar u ocultar palabras |
| Reconocimiento | 12 sonidos cotidianos (Mixkit) | Archivos locales, con respaldo sintetizado | De 3 a 6 alternativas, fijadas por sonido | Solo feedback | — |
| Comprensión | 46 instrucciones (formas, objetos, secuencias, relaciones temporales) | Voz del navegador | 5 niveles; sube 1 nivel tras cada acierto | Solo feedback | Transcripción opcional |
| Sonidos de Ling | /a/, /i/, /u/, /s/, /ʃ/, /m/ | Síntesis provisional (formantes) | Modo detectar o identificar; 3 o 6 opciones; voz grave o aguda | Aciertos e intentos | Ensayos de silencio; aviso de síntesis provisional (CLI-02) |
| Pares mínimos | 38 ejercicios; frases en los niveles 4 y 5 | Voz del navegador (`audioSrc` preparado para grabaciones) | 5 niveles manuales y filtro por contraste | Aciertos e intentos | Apoyo textual |
| Memoria auditiva | Sonidos, palabras, números e instrucciones (15 tareas) | Archivos locales y voz | 5 niveles; progresión fija o automática (sube tras 3 aciertos seguidos) | Aciertos, intentos, racha y nivel | Orden directo o inverso; pausa de 0,4, 0,7 o 1,1 s; apoyo textual |
| Memory | 17 palabras en tres modos (imagen y palabra, imagen e imagen, solo escuchando) | Voz al girar | 4 niveles (3, 4, 6 u 8 parejas) | Parejas y movimientos | Voz al girar activable |

Funciones comunes: volumen, ruido de fondo, reinicio por juego, parada del audio al cambiar de actividad, feedback en una región viva (`aria-live`) y avance automático 2,2 s después de un acierto.

### 3.3 Hallazgos técnicos

| Id | Hallazgo | Impacto |
|---|---|---|
| H-01 | Un solo archivo con estado global compartido entre las nueve actividades. | Cada cambio puede afectar a otra actividad; es difícil de probar y de revisar. |
| H-02 | Siete diccionarios describen elementos solapados (`soundNames`, `targetNames`, `identificationTargets`, `comprehensionTargets`, `minimalPairVisuals`, `auditoryMemorySoundVisuals`, `auditoryMemoryWordVisuals`), con claves en inglés o en español y etiquetas distintas para el mismo concepto («Moto» y «Motocicleta»). | Datos duplicados y posibles incoherencias al ampliar el banco. |
| H-03 | Hay pictogramas repetidos para palabras distintas: 🍽️ para «mesa» y «plato», 🩹 para «gasa» y «cura», 🍷 para «vino» y «cata». «Mesa» usa 🍽️ en Pares mínimos y Memoria auditiva, pero 🪑 en Identificación. | Ahora no coinciden en un mismo ejercicio, pero un banco ampliado podría presentar dos opciones con el mismo pictograma. Requiere revisión clínica del contenido (relacionado con CLI-03). |
| H-04 | Lógica específica de cada juego dentro de funciones comunes: `checkAnswer`, el botón de reinicio, `updateGameControls` y los dos manejadores de eventos. | Añadir un juego obliga a modificar el núcleo. |
| H-05 | `playEverydaySound` usa el respaldo sintetizado cuando `navigator.onLine` es falso, aunque los archivos sean locales. | Sin conexión, los sonidos reales se sustituyen por síntesis. Bloquea un uso PWA fiable. **Resuelto con M-06 (02/12/2026), TEC-06.** |
| H-06 | La voz depende de las voces instaladas en cada dispositivo (`speechSynthesis`), y su volumen no pasa por la ganancia maestra de Web Audio. | El estímulo verbal no es homogéneo entre equipos y la relación señal/ruido es aproximada (ya se avisa en la interfaz). |
| H-07 | La dificultad adaptativa es implícita y no simétrica: en Identificación y Comprensión sube un nivel tras cada acierto y no baja nunca; en Memoria auditiva sube tras 3 aciertos seguidos. | Criterio clínico incrustado en el código, sin parametrizar ni documentar. |
| H-08 | No hay registro de ensayos ni de tiempos de respuesta, y los marcadores se pierden al recargar. | No es posible hacer seguimiento entre sesiones. |
| H-09 | No hay pruebas automáticas. La verificación de M-01 a M-05 se hizo con guiones manuales asistidos. | Cualquier refactorización tiene riesgo de regresión. |

## 4. Mejoras propuestas

### EV-01 · Red de pruebas automáticas (requisito previo)

- **Existe:** verificación manual asistida y Playwright instalado (M-03).
- **Propuesta:**
  - Pruebas de extremo a extremo con Playwright para los nueve juegos: reproducir, responder, feedback, repetir, reiniciar, puntuación y cambio de juego. Se interceptan Web Audio y `speechSynthesis`, como en la verificación de M-05.
  - Pruebas unitarias con `node:test`, sin dependencias nuevas, para las funciones puras: selección sin repetición, comparación de secuencias y reglas de avance.
  - Se integra en `npm test` y, más adelante, en CI.
- **Complejidad:** Media.
- **Dependencias:** M-03.
- **Riesgos:** el audio real no se puede comprobar de forma automática, solo que se solicita. Las voces del sistema varían entre equipos.

### EV-02 · Modularización de `script.js`

- **Existe:** un archivo clásico de 2.728 líneas.
- **Propuesta:** módulos ES nativos (`<script type="module">`), sin empaquetador, para mantener el despliegue estático y sin compilación. Estructura orientativa:

```
public/js/
  main.js                 arranque y navegación entre actividades
  core/
    audio-engine.js       AudioContext, ganancia maestra, tonos, buffers y caché
    speech.js             voz del navegador con cancelación y tiempo de seguridad
    noise.js              generación y control del ruido de fondo
    playback.js           ciclo de reproducción cancelable (renderVersion)
    feedback.js           mensajes y regiones vivas
    random.js             shuffle y pickDifferent
  activities/
    deteccion.js … memory.js   una actividad por archivo
  ui/
    controls.js           selectores de nivel, conmutadores de apoyo y marcadores
  site/
    islas.js              mapa de islas
    contacto.js           validación del formulario
```

  Primero se extrae sin cambiar el comportamiento, archivo a archivo, comprobando con EV-01 en cada paso.
- **Complejidad:** Media.
- **Dependencias:** EV-01.
- **Riesgos:**
  - Los módulos no funcionan abriendo el archivo directamente (`file://`); ya se usa `npm run serve`.
  - La caché del navegador al desplegar: conviene usar nombres con versión o la cabecera `Cache-Control` en `netlify.toml`.
  - El orden de carga y las dependencias circulares.

### EV-03 · Eliminar código repetido

- **Existe:**
  - Patrones repetidos en varios juegos: conmutadores de apoyo textual (`toggleMinimalPairText`, `toggleAuditoryMemoryText` y el de Identificación), selectores de nivel (`exerciseLevelControl`, `minimalPairLevelControl`, `auditoryMemoryLevelControl`, `memory`), marcadores (`minimalPairScoreText`, `lingScoreText`, `auditoryMemoryScoreText`, `memoryScoreText`) y reinicios específicos.
  - Diccionarios de imágenes solapados (H-02).
- **Propuesta:** componentes de interfaz comunes (`levelSelect`, `supportToggle`, `scoreBoard`) que generan el mismo HTML que hoy, para que la estética no cambie, y un único léxico (ver EV-05).
- **Complejidad:** Baja-Media.
- **Dependencias:** EV-02.
- **Riesgos:** las pequeñas diferencias entre los textos actuales («Activar apoyo textual» frente a «Mostrar palabras») deben conservarse o unificarse con una decisión explícita.

### EV-04 · Motor común de actividades

- **Existe:** un ciclo implícito (`renderGame`, `playCurrentStimulus`, `canAnswer`, `checkAnswer`/`checkSequenceAnswer`, `lockAnswerAndScheduleNext`) con ramas por juego.
- **Propuesta:** un motor que gestiona el ciclo de cada ensayo con estados explícitos: preparado → reproduciendo → esperando respuesta → respuesta evaluada → siguiente ensayo. Se encarga de ruido, volumen, bloqueo de respuestas, temporizadores, feedback, puntuación y registro (EV-08). Cada actividad declara un contrato:

| Elemento | Función |
|---|---|
| `id`, `meta` | Nombre, grupo (Erber u otros), descripción, instrucción e icono |
| `defaults` | Configuración por defecto, igual a la actual |
| `createTrial(config, bank, history)` | Genera el ensayo: estímulo, alternativas y respuesta esperada |
| `play(trial, engine)` | Reproduce y devuelve la duración |
| `render(trial, ui)` | Pinta el escenario y las alternativas |
| `responseMode` | Única, secuencia, secuencia con confirmación o pareja (Memory) |
| `evaluate(trial, response)` | Correcto o incorrecto, con detalle |
| `feedback(result)` | Textos de acierto y de reintento |

  Memory, con su mecánica de cartas, puede usar el motor solo para audio y registro, con un modo de respuesta propio.
- **Complejidad:** Alta.
- **Dependencias:** EV-01, EV-02 y EV-05.
- **Riesgos:**
  - Es el cambio con más riesgo de regresión funcional.
  - Hay que migrar actividad por actividad, empezando por las simples (Detección y Discriminación), y comparar el comportamiento antes y después.
  - No debe alterar la secuencia clínica.

### EV-05 · Bancos de estímulos en JSON

- **Existe:** datos incrustados en `script.js`. Hay 34 tareas de Identificación, 46 de Comprensión, 38 ejercicios de Pares mínimos, 15 de Memoria auditiva por instrucciones, 12 sonidos y 17 palabras de Memory.
- **Propuesta:**
  - `public/data/lexico.json`: léxico canónico. Cada elemento tiene id estable, etiqueta, pictograma, texto alternativo, categoría y audio grabado opcional, para resolver H-02 y H-03.
  - Bancos por actividad (`identificacion.json`, `comprension.json`, `pares-minimos.json`, `memoria-auditiva.json`, `sonidos.json`, `ling.json`) que remiten al léxico por id.
  - Metadatos de versión, autoría clínica y fecha de validación.
  - Esquema JSON con validación automática en `npm test`: ids únicos, referencias existentes, pictogramas sin colisión dentro de un ejercicio y archivos de audio existentes.
- **Complejidad:** Media.
- **Dependencias:** EV-02. Para H-03, revisión clínica (CLI-03 y CLI-04).
- **Estudio inicial (02/12/2026):** [`estudio-banco-estimulos.md`](estudio-banco-estimulos.md), con el inventario de 130 entradas y 90 etiquetas, los hallazgos BE-01 a BE-14, el esquema `public/data/estimulos.json` y la valoración de fotografías WebP locales con licencia verificable.
- **Riesgos:**
  - Errores de transcripción al migrar los datos: se mitigan con una prueba que compare el banco nuevo con el actual.
  - Carga asíncrona: hay que gestionar el estado de carga y el error.
  - Si el banco se edita fuera del equipo técnico, hace falta control de cambios.

### EV-06 · Configuración de dificultad, ensayos, ruido y apoyos

- **Existe:** configuración dispersa y diferente en cada juego (nivel, contraste, modo, pausa, opciones, voz), ruido y volumen comunes, y apoyos textuales en cuatro actividades.
- **Propuesta:** un objeto de configuración por actividad, con el mismo esquema en todas:
  - nivel inicial;
  - número de ensayos por bloque, que hoy es ilimitado;
  - ruido (tipo y relación señal/ruido);
  - apoyos visuales (`ninguno`, `tras responder`, `siempre`);
  - pausa entre elementos;
  - velocidad de voz;
  - avance automático y tiempo de espera.
  
  Se añade un panel de configuración profesional, separado del de uso, con presets guardados en el dispositivo. CLI-01 (apoyos en Detección) se resuelve con esta pieza, pero el valor por defecto lo decide el equipo de logopedia.
- **Complejidad:** Media.
- **Dependencias:** EV-04. Valores clínicos: CLI-01.
- **Riesgos:**
  - Exceso de opciones para la persona usuaria: hay que separar el modo profesional del modo de práctica.
  - Accesibilidad del panel (WCAG 2.2 AA).
  - El avance automático de 2,2 s puede requerir ajuste por el criterio 2.2.1.

### EV-07 · Dificultad adaptativa

- **Existe:** reglas implícitas y no simétricas (H-07).
- **Propuesta:** un módulo de reglas configurable, con varias estrategias:
  - `fija`: lo que hace Pares mínimos.
  - `sube-tras-n-aciertos`: Memoria auditiva, con n = 3.
  - `escalera`: n aciertos para subir y m errores para bajar, con límites y nivel mínimo.
  
  Cada actividad declara su estrategia y sus parámetros. Por defecto se replica el comportamiento actual, incluido el «sube tras cada acierto» de Identificación y Comprensión, hasta que el equipo valide otra cosa. Cada cambio de nivel se registra con su motivo (EV-08).
- **Complejidad:** Media.
- **Dependencias:** EV-04 y EV-08. Validación clínica obligatoria para cambiar los valores.
- **Riesgos:**
  - Una adaptación mal calibrada puede frustrar a la persona o sobrestimar su rendimiento.
  - Si el sistema empezara a tomar decisiones sobre la intervención, crecería el riesgo regulatorio (ver la sección 6).

### EV-08 · Registro temporal de resultados sin datos personales

- **Existe:** marcadores en memoria, en cuatro actividades.
- **Propuesta:** un registro de sesión en el dispositivo, sin ningún identificador personal: ni nombre, ni correo, ni id de paciente. Por cada ensayo guarda:
  - actividad y versión del banco;
  - nivel;
  - id del estímulo;
  - respuesta y si es correcta;
  - tiempo de respuesta (ms) y número de repeticiones;
  - ruido y apoyos activos;
  - marca de tiempo relativa al inicio de la sesión.
  
  Se guarda en `sessionStorage`, o en memoria, y se borra al cerrar la pestaña. Incluye un resumen visible, exportación a CSV o JSON para que el profesional la incorpore a su propio sistema, y un botón «Borrar sesión».
- **Complejidad:** Media.
- **Dependencias:** EV-04.
- **Riesgos** (orientativo, no sustituye el asesoramiento profesional):
  - En cuanto un resultado se asocia a una persona identificable, aunque sea fuera de la herramienta, es un dato de salud.
  - Hay que evitar campos de texto libre y no guardar datos de forma persistente sin una base jurídica definida.
  - La exportación descarga un archivo en el equipo: debe avisarse.

### EV-09 · Incorporación de nuevos juegos

- **Existe:** añadir un juego exige tocar unos diez puntos del código: datos, `rehabCopy`, renderizador, los dos manejadores, `checkAnswer`, reinicio, controles, HTML de pestañas y CSS.
- **Propuesta:** un registro de actividades (`activities/index.js`). Un juego nuevo serían:
  1. un módulo que cumple el contrato de EV-04;
  2. su banco JSON;
  3. su ficha en el registro;
  4. CSS opcional.
  
  Las pestañas y la línea de tiempo se generan desde el registro. Se acompaña de una lista de comprobación de alta: validación clínica, WCAG 2.2 AA, pruebas EV-01, licencias de audio y documentación.
- **Complejidad:** Baja una vez hecho EV-04.
- **Dependencias:** EV-04 y EV-05.
- **Riesgos:** sin un gobierno de contenidos, el catálogo puede crecer sin validación clínica. Conviene que cada actividad tenga una persona responsable clínica.

### EV-10 · FUNCAUDIO como PWA

- **Existe:** web estática con unos 14,4 MB de sonidos y 3 imágenes publicadas.
- **Propuesta:**
  - `manifest.webmanifest`: nombre, iconos, `display: standalone`, idioma `es` y colores de marca.
  - Service worker con precaché del armazón (HTML, CSS, JS y JSON) y caché bajo demanda de los sonidos, con versión por despliegue y aviso de actualización accesible.
  - ~~Corregir H-05~~: resuelto con M-06. Queda pendiente TEC-07 (voces sintéticas locales sin conexión).
  - Página sin conexión.
- **Complejidad:** Media.
- **Dependencias:** EV-02 y EV-05. Iconos y nombre aprobados por Funcasor.
- **Riesgos:**
  - Sin conexión, la voz del navegador depende del sistema: algunas voces de Android y de otros dispositivos necesitan red. Las grabaciones reales (CLI-02 y `audioSrc`) resuelven esto.
  - Particularidades de iOS: desbloqueo del audio por gesto y límites de almacenamiento.
  - Versiones antiguas en caché: hace falta una estrategia de actualización.
  - Al instalarse, crece la expectativa de «aplicación sanitaria» (sección 6).

### EV-11 · Escalabilidad hacia una plataforma con backend

- **Existe:** nada en servidor, salvo Netlify Forms.
- **Propuesta por fases**, solo si el proyecto lo justifica:
  1. **Estático configurable (EV-01 a EV-10).** Cubre la práctica guiada y el seguimiento en la sesión sin tratar datos personales.
  2. **Área profesional.** Autenticación de profesionales, programas de ejercicios asignables (configuraciones de EV-06 compartibles) y bancos de estímulos gestionados.
  3. **Seguimiento.** Perfiles seudonimizados, histórico de sesiones (EV-08 persistente) e informes de evolución.
  
  Las piezas técnicas serían:
  - API propia o funciones *serverless*.
  - Base de datos alojada en la UE, con cifrado en tránsito y en reposo.
  - Roles (administración, profesional, persona usuaria o familia), registro de auditoría y copias de seguridad.
  - Accesibilidad del área privada y pruebas automatizadas.
  
  La elección de tecnología se decidirá en el documento maestro, según el equipo de mantenimiento, el coste y los requisitos de seguridad.
- **Complejidad:** Alta.
- **Dependencias:** EV-04, EV-06 y EV-08. Además:
  - Una evaluación de impacto en protección de datos (EIPD).
  - Base jurídica, contratos de encargo de tratamiento y política de privacidad, aportados por Funcasor y su asesoría (relacionado con LEG-01).
  - Análisis regulatorio.
- **Riesgos:**
  - Datos de salud (art. 9 del RGPD) y su seguridad.
  - Posible calificación como producto sanitario si se evalúa o monitoriza.
  - Coste y responsable de mantenimiento a largo plazo.
  - Dependencia del proveedor.
  - Brechas de seguridad.

## 5. Resumen de propuestas

| Id | Propuesta | Complejidad | Depende de | Riesgo principal | Fase |
|---|---|---|---|---|---|
| EV-01 | Pruebas automáticas | Media | M-03 | Audio real no comprobable automáticamente | F0 |
| EV-02 | Modularización ES | Media | EV-01 | Regresiones y caché | F1 |
| EV-03 | Componentes comunes | Baja-Media | EV-02 | Diferencias de texto | F1 |
| EV-05 | Bancos JSON y léxico | Media | EV-02, CLI-03 | Errores de migración | F1 |
| EV-04 | Motor de actividades | Alta | EV-01, EV-02, EV-05 | Regresión funcional | F2 |
| EV-06 | Configuración unificada | Media | EV-04, CLI-01 | Complejidad para la persona usuaria | F2 |
| EV-08 | Registro temporal anónimo | Media | EV-04 | Datos de salud si se identifican | F2 |
| EV-07 | Dificultad adaptativa | Media | EV-04, EV-08, validación clínica | Calibración clínica | F3 |
| EV-09 | Alta de juegos nuevos | Baja | EV-04, EV-05 | Gobierno de contenidos | F3 |
| EV-10 | PWA | Media | EV-02, EV-05 | Voces sin conexión y actualización | F3 |
| EV-11 | Backend | Alta | EV-04, EV-06, EV-08, EIPD, análisis legal | RGPD art. 9 y producto sanitario | F4 |

Fases:

- **F0:** red de seguridad.
- **F1:** reorganización sin cambios funcionales.
- **F2:** motor y configuración.
- **F3:** funciones de plataforma.
- **F4:** servicio con backend.

La auditoría WCAG 2.2 AA actual se hace sobre la versión vigente. Cada fase posterior debe pasar las mismas pruebas de accesibilidad antes de publicarse.

## 6. Riesgos transversales

- **Clínicos.** Cambiar estímulos, niveles, criterios de avance o apoyos altera la intervención. Todo valor clínico debe ser un parámetro con un valor por defecto validado y documentado (tareas `CLI`).
- **Protección de datos** (orientativo). Mientras FUNCAUDIO no guarde datos que identifiquen a nadie, el riesgo es bajo. Un área de seguimiento implicaría tratar datos de salud: EIPD, base jurídica, medidas de seguridad reforzadas y alojamiento en la UE. La información legal debe aportarla Funcasor con su asesoría.
- **Regulatorios** (orientativo). Una herramienta de práctica con fines de entrenamiento tiene un perfil distinto al de un software que evalúa o monitoriza la audición para tomar decisiones clínicas, que podría considerarse producto sanitario según el Reglamento (UE) 2017/745. Conviene definir la finalidad prevista en el documento maestro y consultar con especialistas antes de la fase F4, o antes de EV-07 si la adaptación se presentara como evaluación.
- **Calidad del estímulo.** La voz sintética y los sonidos de Ling sintetizados limitan la validez del estímulo (H-06 y CLI-02). Una plataforma especializada debería disponer de grabaciones propias, calibradas en nivel y con licencia clara.
- **Accesibilidad.** Todo componente nuevo (panel profesional, PWA, área privada) entra en el alcance de WCAG 2.2 AA y de la validación con NVDA.
- **Mantenimiento.** Se necesita un responsable técnico y otro clínico del banco de estímulos, y un proceso de versiones para los bancos JSON y la aplicación.

## 7. Decisiones para el documento maestro v2.0

1. ~~Finalidad prevista de FUNCAUDIO.~~ **Decidida el 02/12/2026:** entrenamiento y rehabilitación auditiva, con resultados temporales, sin evaluación diagnóstica y sin datos personales. Si se quiere ampliar a seguimiento o evaluación, se necesitará una decisión nueva.
2. Alcance de v2.0: recomiendo F0 a F2, con F3 opcional y F4 fuera de v2.0 hasta tener el análisis legal y la EIPD.
3. Responsables clínicos del banco de estímulos y de los parámetros por defecto (CLI-01, CLI-02 y CLI-03).
4. Plan de grabación de estímulos: voces reales, calibración de nivel y licencias.
5. Política de datos de la plataforma, aportada por Funcasor (LEG-01 y siguientes).
6. Criterios de aceptación de cada fase: pruebas EV-01 en verde, WCAG 2.2 AA y validación clínica.

---

Relacionado:

- [`seguimiento-wcag22.md`](seguimiento-wcag22.md): incidencias y tareas `TEC`, `LEG` y `CLI`.
- [`modificaciones-accesibles.md`](modificaciones-accesibles.md): modificaciones aplicadas.
- [`../ESTADO.md`](../ESTADO.md): estado del proyecto.
