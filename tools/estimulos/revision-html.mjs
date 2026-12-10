/**
 * Herramienta de desarrollo (M-08): genera la página interna de revisión visual de todo el
 * banco de estímulos, recursos/revision-estimulos/index.html (no se publica).
 *
 * Muestra cada concepto con su emoji, su imagen (si tiene), el origen, la licencia, la
 * revisión técnica, la validación clínica y los hallazgos BE. Sirve al equipo de logopedia
 * para CLI-04 y al responsable del proyecto para revisar M-08.
 *
 * Uso: node tools/estimulos/revision-html.mjs
 * Para verla: node tools/serve.mjs . 5174  →  http://127.0.0.1:5174/recursos/revision-estimulos/
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "./commons-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "recursos", "revision-estimulos");
const bank = await readJson(path.join(ROOT, "datos", "estimulos.json"));

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const GAMES = {
  lingSounds: "Ling", minimalPairVisuals: "Pares mínimos", identificationTargets: "Identificación",
  comprehensionTargets: "Comprensión", auditoryMemorySoundVisuals: "Memoria (sonidos) y Reconocimiento",
  auditoryMemoryWordVisuals: "Memoria (palabras) y Memory"
};
const gamesOf = {};
for (const [structure, uses] of Object.entries(bank.usos)) {
  for (const use of Object.values(uses)) (gamesOf[use.concepto] ??= new Set()).add(GAMES[structure]);
}

const GROUPS = [
  ["apta", "En los juegos (revisión técnica apta)", "Se muestran en los juegos. La validación clínica sigue pendiente del equipo de logopedia."],
  ["pendiente", "Con imagen, pendientes de decisión", "Hay imagen importada, pero conviene revisarla o hace falta una decisión clínica. Los juegos siguen mostrando el emoji."],
  ["sin-imagen", "Sin imagen", "Sin candidata válida o pendientes de revisión clínica antes de buscarla. Los juegos siguen mostrando el emoji."]
];

const card = (id, c) => {
  const cr = c.imagen ? bank.creditos[c.imagen.credito] : null;
  // Las imágenes aptas están publicadas; las pendientes esperan en recursos/estimulos-pendientes/.
  const imagePath = c.imagen && (c.revisionTecnica.estado === "apta"
    ? `public/${c.imagen.src}`
    : c.imagen.src.replace("images/estimulos/", "recursos/estimulos-pendientes/"));
  const media = c.imagen
    ? `<img class="review-image" src="../../${esc(imagePath)}" width="${c.imagen.ancho}" height="${c.imagen.alto}" alt="${esc(`${c.imagen.tipo === "ilustracion" ? "Ilustración" : "Foto"} de «${c.etiqueta}»`)}" loading="lazy" decoding="async">`
    : `<span class="review-placeholder">Sin imagen</span>`;
  const origin = cr ? (cr.procedencia === "enlogopedia" ? "Reutilizada de EnLogopedia" : "Búsqueda en Wikimedia Commons") : "—";
  return `
      <li class="review-card review-card--${c.revisionTecnica.estado}">
        <h3>${esc(c.etiqueta)} <code>${esc(id)}</code></h3>
        <div class="review-compare">
          <div><span class="review-emoji" aria-hidden="true">${esc(c.emoji)}</span><span class="review-caption">Emoji</span></div>
          <div>${media}<span class="review-caption">${c.imagen ? `${c.imagen.tipo === "ilustracion" ? "Ilustración" : "Foto"} · ${Math.round((c.imagen.bytes ?? 0) / 1024)} KB` : "&nbsp;"}</span></div>
        </div>
        <dl class="review-meta">
          <div><dt>Juegos</dt><dd>${esc([...(gamesOf[id] ?? [])].join(", "))}</dd></div>
          <div><dt>Revisión técnica</dt><dd>${esc(c.revisionTecnica.estado)}${c.revisionTecnica.motivo ? ` · ${esc(c.revisionTecnica.motivo)}` : ""}</dd></div>
          <div><dt>Validación clínica</dt><dd>${esc(c.validacionClinica.estado)}</dd></div>
          ${c.hallazgos?.length ? `<div><dt>Hallazgos</dt><dd>${esc(c.hallazgos.join(", "))}</dd></div>` : ""}
          ${cr ? `<div><dt>Origen</dt><dd>${esc(origin)}</dd></div>
          <div><dt>Autoría</dt><dd>${esc(cr.autor)}</dd></div>
          <div><dt>Licencia</dt><dd><a href="${esc(cr.urlLicencia)}">${esc(cr.licencia)}</a> · <a href="${esc(cr.url)}">archivo original</a></dd></div>
          ${cr.observaciones ? `<div><dt>Notas</dt><dd>${esc(cr.observaciones)}</dd></div>` : ""}` : ""}
        </dl>
      </li>`;
};

const concepts = Object.entries(bank.conceptos).sort(([, a], [, b]) => a.etiqueta.localeCompare(b.etiqueta, "es"));
const count = (estado) => concepts.filter(([, c]) => c.revisionTecnica.estado === estado).length;
const sections = GROUPS.map(([estado, title, text]) => {
  const items = concepts.filter(([, c]) => c.revisionTecnica.estado === estado);
  return `
    <section aria-labelledby="g-${estado}">
      <h2 id="g-${estado}">${esc(title)} (${items.length})</h2>
      <p>${esc(text)}</p>
      <ul class="review-grid">${items.map(([id, c]) => card(id, c)).join("")}
      </ul>
    </section>`;
}).join("");
const totalBytes = concepts.reduce((s, [, c]) => s + (c.revisionTecnica.estado === "apta" ? c.imagen.bytes ?? 0 : 0), 0);

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Revisión de estímulos</title>
  <style>
    :root { --ink: #17212d; --muted: #4d5966; --line: #d6dee5; --ok: #17736f; --warn: #9a5b0f; --none: #5d6978; --focus: #b82266; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; color: var(--ink); background: #f4f7f8; line-height: 1.5; }
    main { max-width: 1200px; margin: 0 auto; padding: 24px 16px 64px; }
    a { color: #2f5bb6; }
    :focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
    .review-summary { display: flex; flex-wrap: wrap; gap: 12px; padding: 0; list-style: none; }
    .review-summary li { padding: 10px 16px; border-radius: 10px; background: #fff; border: 1px solid var(--line); }
    .review-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; padding: 0; list-style: none; }
    .review-card { padding: 14px; border: 1px solid var(--line); border-top: 6px solid var(--none); border-radius: 12px; background: #fff; }
    .review-card--apta { border-top-color: var(--ok); }
    .review-card--pendiente { border-top-color: var(--warn); }
    .review-card h3 { margin: 0 0 10px; font-size: 1.05rem; display: flex; justify-content: space-between; gap: 8px; }
    .review-card code { font-size: 0.8rem; color: var(--muted); }
    .review-compare { display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px; align-items: end; text-align: center; }
    .review-emoji { display: grid; place-items: center; height: 120px; font-size: 3rem; }
    .review-image { display: block; width: 100%; max-width: 160px; height: auto; aspect-ratio: 1; object-fit: contain; margin: 0 auto; border-radius: 10px; background: #fff; border: 1px solid var(--line); }
    .review-placeholder { display: grid; place-items: center; height: 120px; border: 2px dashed var(--line); border-radius: 10px; color: var(--muted); }
    .review-caption { display: block; margin-top: 4px; font-size: 0.8rem; color: var(--muted); }
    .review-meta { margin: 12px 0 0; font-size: 0.85rem; }
    .review-meta div { display: grid; grid-template-columns: 9.5em 1fr; gap: 6px; padding: 3px 0; border-top: 1px solid #edf1f4; }
    .review-meta dt { color: var(--muted); }
    .review-meta dd { margin: 0; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <main>
    <h1>Revisión visual del banco de estímulos</h1>
    <p>Página interna de FUNCAUDIO (M-08), no se publica. Generada el ${esc(new Date().toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" }))} desde <code>datos/estimulos.json</code> con <code>tools/estimulos/revision-html.mjs</code>.</p>
    <p>La imagen se muestra entera sobre fondo blanco, igual que en los juegos. Ninguna imagen está validada clínicamente: la validación es del equipo de logopedia (CLI-04).</p>
    <ul class="review-summary">
      <li><strong>${concepts.length}</strong> conceptos</li>
      <li><strong>${count("apta")}</strong> en los juegos (${Math.round(totalBytes / 1024)} KB en total)</li>
      <li><strong>${count("pendiente")}</strong> con imagen pendiente</li>
      <li><strong>${count("sin-imagen")}</strong> sin imagen</li>
    </ul>${sections}
  </main>
</body>
</html>
`;
await fs.mkdir(OUT, { recursive: true });
await fs.writeFile(path.join(OUT, "index.html"), html, "utf8");
console.log(`Generada recursos/revision-estimulos/index.html: ${count("apta")} aptas, ${count("pendiente")} pendientes, ${count("sin-imagen")} sin imagen.`);
