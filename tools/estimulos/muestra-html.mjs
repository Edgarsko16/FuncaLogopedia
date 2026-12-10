/**
 * Herramienta de desarrollo (M-08): genera recursos/muestra-estimulos/index.html a partir
 * de registro.json, con la comparación emoji/imagen, una maqueta de integración en los
 * juegos (clases reales de public/styles.css) y los créditos de cada imagen.
 *
 * Uso: node tools/estimulos/muestra-html.mjs
 * Para verla: node tools/serve.mjs . 5174  →  http://127.0.0.1:5174/recursos/muestra-estimulos/
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "./commons-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const DIR = path.join(ROOT, "recursos", "muestra-estimulos");
const registry = await readJson(path.join(DIR, "registro.json"));
const byId = Object.fromEntries(registry.map((e) => [e.id, e]));

// Emoji actual y hallazgo del estudio para cada concepto de la muestra.
const CURRENT = {
  perro: ["🐕", ""],
  taza: ["☕", ""],
  mesa: ["🪑 / 🍽️", "BE-01: la mesa se mostraba como una silla o un plato."],
  cama: ["🛌", "BE-05: la cama se mostraba como una persona acostada."],
  cuna: ["🛏️", "BE-05: la cuna se mostraba como una cama."],
  barco: ["⛵", "BE-10: sigue siendo un velero. Esta foto no resuelve el hallazgo."],
  moto: ["🏍️", "BE-03: falta decidir «moto» o «motocicleta»."],
  pala: ["⛏️", "BE-06: antes era un pico."],
  sopa: ["🍲", ""],
  pino: ["🌲", ""],
  telefono: ["☎️", ""],
  fila: ["🚶‍♀️🚶", "BE-13: concepto poco fotografiable; se propone ilustración."]
};

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const img = (id, alt = "") => {
  const e = byId[id];
  return `<img class="stimulus-image" src="${esc(e.archivo)}" width="${e.ancho}" height="${e.alto}" alt="${esc(alt)}" loading="eager" decoding="async">`;
};
const kb = (b) => `${Math.round(b / 1024)} KB`;

const comparison = registry.map((e) => {
  const [emoji, finding] = CURRENT[e.id] ?? ["", ""];
  const warn = /NO resuelve|no resuelve|falta decidir/i.test(finding + e.observaciones);
  return `
      <li class="sample-card${warn ? " is-warning" : ""}">
        <h3>${esc(e.etiqueta)} <span class="sample-type">${e.tipo === "ilustracion" ? "Ilustración" : "Foto"}</span></h3>
        <div class="sample-compare">
          <div><span class="sample-emoji" aria-hidden="true">${emoji}</span><span class="sample-caption">Ahora (emoji)</span></div>
          <div>${img(e.id, `${e.tipo === "ilustracion" ? "Ilustración" : "Foto"} propuesta para «${e.etiqueta}»`)}<span class="sample-caption">Propuesta · ${kb(e.bytes)}</span></div>
        </div>
        ${finding ? `<p class="sample-finding">${esc(finding)}</p>` : ""}
        <p class="sample-credit">${esc(e.autor)} · <a href="${esc(e.url)}">${esc(e.licencia)}</a> · ${e.procedencia === "enlogopedia" ? "reutilizada de EnLogopedia" : "búsqueda en Commons"}</p>
      </li>`;
}).join("");

const identification = ["perro", "telefono", "taza"].map((id) => `
          <button type="button" class="identification-target" aria-label="${esc(byId[id].etiqueta)}">
            <span class="target-symbol" aria-hidden="true">${img(id)}</span>
            <strong class="identification-label">${esc(byId[id].etiqueta)}</strong>
          </button>`).join("");

const pairs = ["cama", "cuna"].map((id) => `
          <button type="button" class="minimal-pair-target" aria-label="${esc(byId[id].etiqueta)}">
            <span class="minimal-pair-symbol" aria-hidden="true">${img(id)}</span>
            <strong class="minimal-pair-label">${esc(byId[id].etiqueta)}</strong>
          </button>`).join("");

const memory = ["mesa", "sopa", "pino"].map((id, i) => `
          <button type="button" class="memory-card is-flipped" aria-label="Carta ${i + 1}: ${esc(byId[id].etiqueta.toLowerCase())}">
            <span class="memory-card-symbol" aria-hidden="true">${img(id)}</span><span class="memory-card-caption" aria-hidden="true">${esc(byId[id].etiqueta)}</span>
          </button>`).join("") + `
          <button type="button" class="memory-card" aria-label="Carta 4, boca abajo"><span class="memory-card-back" aria-hidden="true">?</span></button>`;

const credits = registry.map((e) => `
          <tr>
            <th scope="row">${esc(e.etiqueta)}</th>
            <td>${esc(e.autor)}</td>
            <td><a href="${esc(e.urlLicencia)}">${esc(e.licencia)}</a></td>
            <td><a href="${esc(e.url)}">${esc(e.commonsTitle.replace(/^File:/, ""))}</a></td>
            <td>${esc(e.modificaciones)}</td>
          </tr>`).join("");

const total = registry.reduce((sum, e) => sum + e.bytes, 0);

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Muestra de estímulos M-08</title>
  <link rel="stylesheet" href="../../public/styles.css">
  <style>
    /* Estilos propios de esta página de revisión; no forman parte de la web. */
    .sample-page { max-width: 1100px; margin: 0 auto; padding: 24px 16px 64px; }
    .sample-note { padding: 14px 18px; border-left: 4px solid var(--blue, #3761c9); background: #f3f6fd; border-radius: 8px; }
    .sample-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; padding: 0; list-style: none; }
    .sample-card { padding: 14px; border: 2px solid rgba(55, 97, 201, 0.2); border-radius: 14px; background: #fff; }
    .sample-card.is-warning { border-color: #a35a00; }
    .sample-card h3 { margin: 0 0 10px; font-size: 1.1rem; display: flex; justify-content: space-between; gap: 8px; }
    .sample-type { font-size: 0.8rem; font-weight: 600; color: #3a4a6b; }
    .sample-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; text-align: center; }
    .sample-emoji { display: grid; place-items: center; height: 96px; font-size: 3rem; }
    .sample-caption { display: block; margin-top: 6px; font-size: 0.8rem; color: #3a4a6b; }
    .sample-finding { margin: 10px 0 0; font-size: 0.9rem; color: #7a3f00; }
    .sample-credit { margin: 8px 0 0; font-size: 0.8rem; color: #3a4a6b; overflow-wrap: anywhere; }
    .mock { margin-top: 18px; padding: 18px; border-radius: 16px; background: #fff; border: 1px solid rgba(55, 97, 201, 0.2); }
    .mock h3 { margin-top: 0; }
    .mock-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 16px; }
    .mock-row.memory { grid-template-columns: repeat(4, minmax(70px, 1fr)); max-width: 520px; }
    .credits-wrap { overflow-x: auto; }
    .credits { border-collapse: collapse; width: 100%; font-size: 0.85rem; }
    .credits th, .credits td { padding: 8px; border-bottom: 1px solid #d7deec; text-align: left; vertical-align: top; }
    /* Propuesta de CSS para M-08: la imagen ocupa el lugar del emoji sin cambiar el botón. */
    .stimulus-image { display: block; width: clamp(96px, 22vw, 150px); height: auto; aspect-ratio: 1; object-fit: contain; border-radius: 10px; background: #fff; }
    .sample-compare .stimulus-image { width: 96px; margin: 0 auto; }
    .memory-card .stimulus-image { width: clamp(56px, 14vw, 96px); }
  </style>
</head>
<body>
  <main class="sample-page">
    <h1>Muestra de estímulos para M-08</h1>
    <p class="sample-note">Página de revisión interna, no publicada. Ni las imágenes ni las palabras tienen todavía la validación del equipo de logopedia. La maqueta usa las clases reales de los juegos, pero no reproduce ejercicios reales ni cambia su lógica. ${registry.length} imágenes, ${kb(total)} en total.</p>

    <h2>Antes y después</h2>
    <p>Las tarjetas con borde ocre señalan un hallazgo que la imagen no resuelve o que depende de una decisión clínica.</p>
    <ul class="sample-grid">${comparison}
    </ul>

    <h2>Propuesta de integración en los juegos</h2>
    <p>La imagen sustituye al emoji dentro del mismo botón. El nombre accesible del botón no cambia y la imagen lleva <code>alt=""</code>, igual que hoy el emoji lleva <code>aria-hidden</code>.</p>
    <section class="mock" aria-labelledby="mock-ident">
      <h3 id="mock-ident">Identificación (opciones del conjunto cerrado)</h3>
      <div class="mock-row">${identification}
      </div>
    </section>
    <section class="mock" aria-labelledby="mock-pairs">
      <h3 id="mock-pairs">Pares mínimos (formato de tarjeta; «cama» y «cuna» resuelven BE-05)</h3>
      <div class="minimal-pair-options">${pairs}
      </div>
    </section>
    <section class="mock" aria-labelledby="mock-memory">
      <h3 id="mock-memory">Memory (cartas en modo imagen y palabra)</h3>
      <div class="mock-row memory">${memory}
      </div>
    </section>

    <h2>Créditos y procedencia</h2>
    <div class="credits-wrap">
      <table class="credits">
        <caption class="sr-only">Autoría, licencia y procedencia de cada imagen</caption>
        <thead><tr><th scope="col">Concepto</th><th scope="col">Autoría</th><th scope="col">Licencia</th><th scope="col">Archivo en Wikimedia Commons</th><th scope="col">Modificaciones</th></tr></thead>
        <tbody>${credits}
        </tbody>
      </table>
    </div>
  </main>
</body>
</html>
`;
await fs.writeFile(path.join(DIR, "index.html"), html, "utf8");
console.log(`Generada ${path.relative(ROOT, path.join(DIR, "index.html"))} con ${registry.length} imágenes (${kb(total)}).`);
