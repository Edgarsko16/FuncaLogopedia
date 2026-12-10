# Formulario de solicitud de cita (desactivado)

Desactivado el 10/12/2026 para publicar FUNCAUDIO como versión experimental sin recoger datos personales. Esta carpeta no se publica (Netlify solo publica `public/`).

## Por qué está desactivado

- **LEG-01:** el formulario recoge datos personales (nombre, correo o teléfono, isla, motivo y mensaje) sin la información básica de privacidad: responsable, finalidad, base jurídica, conservación y derechos. Esa información la debe aportar o confirmar Funcasor.
- **TEC-03:** falta confirmar en el panel de Netlify el receptor de los envíos y hacer un envío de prueba autorizado.

## Qué se conserva y dónde

| Parte | Ubicación |
|---|---|
| HTML del formulario (con los atributos de Netlify Forms) | `formulario.html`, en esta carpeta |
| Validación accesible (M-01) | Sigue en `public/script.js`, con `contactForm?.` para que no falle si no hay formulario. Copia de referencia en `validacion.js` |
| Estilos (`.contact-form`, `.form-field`, `.field-error`, `.privacy-field`, `.honeypot`…) | Siguen en `public/styles.css`, sin uso mientras no haya formulario |

## Cómo recuperarlo

Solo cuando LEG-01 y TEC-03 estén resueltos y con la aprobación del responsable:

1. En `public/index.html`, sección `#contacto`, sustituir el bloque `<div class="contact-next">…</div>` (y su comentario) por el contenido de `formulario.html`.
2. Añadir la información de privacidad aportada por Funcasor y enlazarla desde la casilla de aceptación (revisar su presentación accesible: 3.3.2 y 1.3.1).
3. Activar la detección de formularios en el panel de Netlify y comprobar el receptor.
4. Repetir la batería de juegos y `recursos/m09-trabajo/accesibilidad.cjs` (el formulario se audita en la portada).
5. Hacer un envío de prueba solo con aprobación y datos ficticios.
