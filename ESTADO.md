# Estado del proyecto FUNCAUDIO

Actualizado: 02/12/2026
Fase: actuaciones previas a la auditoría WCAG 2.2 AA. M-01 a M-05 están publicadas en la preview del PR 6 y M-06 está aplicada en local, sin commit. La auditoría completa no ha empezado.

## Resumen

FUNCAUDIO es la web estática del Servicio de Logopedia de Funcasor. Incluye información por islas, un formulario de solicitud de cita y nueve ejercicios de entrenamiento auditivo.

Ya están aplicadas las modificaciones M-01 a M-05:

- la corrección del error del formulario;
- el servidor local y la configuración de la vista previa;
- las herramientas de auditoría;
- la reorganización de la documentación;
- la publicación exclusiva de `public/`.

M-06 (independencia de conexión para los audios) está aplicada y verificada en local, pendiente de commit. El estudio inicial del banco unificado de estímulos está en [`docs/estudio-banco-estimulos.md`](docs/estudio-banco-estimulos.md).

La web funciona con la nueva estructura en local y en la preview de Netlify. Antes de publicar falta, sobre todo, la información de privacidad del formulario (LEG-01).

## Estructura del repositorio

| Ruta | Contenido | ¿Se publica? |
|---|---|---|
| `public/` | Web: `index.html`, `styles.css`, `script.js`, `images/`, `sounds/`, `robots.txt`, `sitemap.xml` | Sí, es lo único que publica Netlify |
| `docs/` | Seguimiento WCAG, registro de modificaciones, licencias y documentación histórica | No |
| `recursos/imagenes-sin-uso/` | `islas-canarias.png` e `islas-canarias-source.png`, conservadas sin publicar | No |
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
| M-06 y estudio de estímulos | En el árbol de trabajo, sin commit, pendientes de aprobación. |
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

**Legales** (las debe aportar o confirmar Funcasor; no se redacta contenido legal propio)

- LEG-01: información de privacidad del formulario. Bloquea la publicación.
- LEG-02: símbolo de AENOR.

**Mejoras clínicas** (requieren decisión del equipo de logopedia; no se toca la lógica terapéutica)

- CLI-01: apoyos visuales configurables en Detección.
- CLI-02: grabaciones de voz real para Ling.
- CLI-03: validación de textos e iconos con personas usuarias.
- CLI-04: revisión clínica del banco de estímulos (BE-01 a BE-14) y elección entre emoji, fotografía o pictograma.

## Decisiones pendientes

1. Aprobar el commit y el push de M-06 y del estudio de estímulos a `integracion-local-remoto`.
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
