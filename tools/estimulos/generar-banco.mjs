/**
 * Herramienta de desarrollo (M-07): valida el banco unificado de estímulos y genera los
 * archivos que dependen de él.
 *
 * Fuente única: datos/estimulos.json (no se publica).
 *
 * Genera:
 *   public/estimulos-datos.js                  datos que leen los juegos (window.FUNCAUDIO_ESTIMULOS)
 *   public/creditos.html                       créditos públicos de las imágenes que exigen atribución
 *   docs/banco-estimulos/inventario-conceptos.csv   inventario legible del banco
 *   docs/licencias/imagenes-estimulos.csv      registro de autoría y licencias (todas las imágenes)
 *
 * Uso: node tools/estimulos/generar-banco.mjs [--comprobar]
 *   --comprobar  solo valida; no escribe nada (útil antes de un commit).
 *
 * Reglas:
 *  - Solo las imágenes con revisión técnica "apta" llegan a los juegos; el resto conserva el emoji.
 *  - La validación clínica la decide el equipo de logopedia; esta herramienta nunca la cambia.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ALLOWED_LICENSES } from "./commons-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const onlyCheck = process.argv.includes("--comprobar");
const bank = JSON.parse((await fs.readFile(path.join(ROOT, "datos", "estimulos.json"), "utf8")).replace(/^﻿/, ""));
const script = await fs.readFile(path.join(ROOT, "public", "script.js"), "utf8");
const errors = [];
const warnings = [];

// ---------------------------------------------------------------- utilidades
function grab(name) {
  const start = script.search(new RegExp(`const ${name} = [\\[{]`));
  if (start < 0) return null;
  let i = script.indexOf("=", start) + 1;
  while (script[i] === " ") i += 1;
  const open = script[i], close = open === "{" ? "}" : "]";
  let depth = 0, j = i;
  for (; j < script.length; j += 1) {
    if (script[j] === open) depth += 1;
    else if (script[j] === close && --depth === 0) break;
  }
  return Function(`return ${script.slice(i, j + 1)}`)();
}
const exists = (file) => fs.stat(file).then(() => true, () => false);
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const licenseKey = (name) => String(name ?? "").toLowerCase().replace(/^public domain$/, "pd").replace(/^cc0( 1\.0)?$/, "cc0").replace(/^cc (by(-sa)?) (\d(\.\d)?)$/, "cc-$1-$3").replace(/\s+/g, "-");

// ---------------------------------------------------------------- validación del banco
const ESTADOS_TEC = Object.keys(bank.estados.revisionTecnica);
const ESTADOS_CLI = Object.keys(bank.estados.validacionClinica);
for (const [id, c] of Object.entries(bank.conceptos)) {
  if (!/^[a-z0-9-]+$/.test(id)) errors.push(`Id no válido: ${id}`);
  if (!c.etiqueta) errors.push(`${id}: sin etiqueta`);
  if (!bank.categorias.includes(c.categoria)) errors.push(`${id}: categoría desconocida (${c.categoria})`);
  if (!ESTADOS_TEC.includes(c.revisionTecnica?.estado)) errors.push(`${id}: revisión técnica no válida`);
  if (!ESTADOS_CLI.includes(c.validacionClinica?.estado)) errors.push(`${id}: validación clínica no válida`);
  if (c.revisionTecnica?.estado === "apta" && !c.imagen) errors.push(`${id}: marcado como apto sin imagen`);
  if (c.imagen) {
    // Solo se publican las imágenes aptas; las pendientes esperan en recursos/ (TEC-05).
    const publicFile = path.join(ROOT, "public", c.imagen.src);
    const pendingFile = path.join(ROOT, c.imagen.src.replace(/^images\/estimulos\//, "recursos/estimulos-pendientes/"));
    const isApt = c.revisionTecnica?.estado === "apta";
    const file = isApt ? publicFile : pendingFile;
    if (!(await exists(file))) errors.push(`${id}: no existe ${path.relative(ROOT, file).replace(/\\/g, "/")}`);
    if (!isApt && (await exists(publicFile))) errors.push(`${id}: imagen no apta publicada en public/${c.imagen.src}`);
    if (!c.imagen.ancho || !c.imagen.alto) errors.push(`${id}: imagen sin dimensiones`);
    const credit = bank.creditos[c.imagen.credito];
    if (!credit) errors.push(`${id}: imagen sin crédito registrado (${c.imagen.credito})`);
    else {
      for (const field of ["autor", "fuente", "url", "licencia", "fechaConsulta", "modificaciones"]) {
        if (!credit[field]) errors.push(`${id}: crédito ${c.imagen.credito} sin «${field}»`);
      }
      if (credit.origen === "commons" && !ALLOWED_LICENSES.some((re) => re.test(licenseKey(credit.licencia)))) {
        errors.push(`${id}: licencia no admitida (${credit.licencia})`);
      }
    }
  }
  if (c.audio) {
    if (!(await exists(path.join(ROOT, "public", c.audio.src)))) errors.push(`${id}: no existe public/${c.audio.src}`);
    if (!bank.creditos[c.audio.credito]) errors.push(`${id}: audio sin crédito registrado`);
  }
}
for (const [structure, uses] of Object.entries(bank.usos)) {
  for (const [key, use] of Object.entries(uses)) {
    if (!bank.conceptos[use.concepto]) errors.push(`${structure}.${key}: concepto inexistente (${use.concepto})`);
  }
}

// ---------------------------------------------------------------- coherencia con los ejercicios
const visualOf = (structure, key) => {
  const use = bank.usos[structure]?.[key];
  if (!use) return null;
  const c = bank.conceptos[use.concepto];
  return c.revisionTecnica.estado === "apta" ? `img:${c.imagen.src}` : `emoji:${use.emoji ?? c.emoji}`;
};
function checkSet(label, structure, keys, { allowMissing = [] } = {}) {
  const seen = new Map();
  for (const key of keys) {
    if (allowMissing.includes(key)) continue;
    const visual = visualOf(structure, key);
    if (!visual) { errors.push(`${label}: «${key}» no está en usos.${structure}`); continue; }
    if (seen.has(visual)) errors.push(`${label}: «${key}» y «${seen.get(visual)}» se verían igual (${visual})`);
    seen.set(visual, key);
  }
}
const shapes = ["blue-circle", "red-square", "yellow-triangle"];
for (const t of grab("identificationTasks") ?? []) checkSet(`Identificación ${t.id}`, "identificationTargets", t.options);
(grab("comprehensionTasks") ?? []).forEach((t, i) => checkSet(`Comprensión #${i + 1}`, "comprehensionTargets", t.options, { allowMissing: shapes }));
for (const e of grab("minimalPairExercises") ?? []) checkSet(`Pares mínimos ${e.id}`, "minimalPairVisuals", e.options);
for (const t of grab("auditoryMemoryInstructionTasks") ?? []) checkSet(`Memoria (instrucciones) ${t.id}`, "auditoryMemoryWordVisuals", t.options);
checkSet("Memoria auditiva (sonidos)", "auditoryMemorySoundVisuals", Object.keys(bank.usos.auditoryMemorySoundVisuals));
checkSet("Memoria auditiva (palabras)", "auditoryMemoryWordVisuals", Object.keys(bank.usos.auditoryMemoryWordVisuals));
checkSet("Memory", "auditoryMemoryWordVisuals", grab("memoryWords") ?? []);
checkSet("Sonidos de Ling", "lingSounds", Object.keys(bank.usos.lingSounds));

for (const [key, use] of Object.entries(bank.usos.auditoryMemorySoundVisuals)) {
  if (!bank.conceptos[use.concepto]?.audio) errors.push(`Sonido «${key}» sin audio en el banco`);
}

if (errors.length) {
  console.error(`ERRORES (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

// ---------------------------------------------------------------- resumen
const concepts = Object.entries(bank.conceptos);
const count = (fn) => concepts.filter(([, c]) => fn(c)).length;
console.log(`Banco válido: ${concepts.length} conceptos, ${Object.values(bank.usos).reduce((s, u) => s + Object.keys(u).length, 0)} usos.`);
console.log(`Revisión técnica: apta ${count((c) => c.revisionTecnica.estado === "apta")}, pendiente ${count((c) => c.revisionTecnica.estado === "pendiente")}, sin imagen ${count((c) => c.revisionTecnica.estado === "sin-imagen")}.`);
console.log(`Validación clínica: validada ${count((c) => c.validacionClinica.estado === "validada")}, pendiente ${count((c) => c.validacionClinica.estado === "pendiente")}, rechazada ${count((c) => c.validacionClinica.estado === "rechazada")}.`);
if (warnings.length) console.log(`AVISOS:\n- ${warnings.join("\n- ")}`);
if (onlyCheck) process.exit(0);

// ---------------------------------------------------------------- public/estimulos-datos.js
const publicConcepts = {};
for (const [id, c] of concepts) {
  const entry = { etiqueta: c.etiqueta, emoji: c.emoji };
  if (c.revisionTecnica.estado === "apta") {
    entry.imagen = { src: c.imagen.src, ancho: c.imagen.ancho, alto: c.imagen.alto, tipo: c.imagen.tipo };
  }
  if (c.audio) entry.audio = c.audio.src;
  publicConcepts[id] = entry;
}
const publicData = { version: bank.version, conceptos: publicConcepts, usos: bank.usos };
await fs.writeFile(
  path.join(ROOT, "public", "estimulos-datos.js"),
  `// Archivo generado por tools/estimulos/generar-banco.mjs a partir de datos/estimulos.json.\n` +
    `// No lo edites a mano: cambia el banco y vuelve a generarlo.\n` +
    `window.FUNCAUDIO_ESTIMULOS = ${JSON.stringify(publicData, null, 1)};\n`,
  "utf8"
);

// ---------------------------------------------------------------- inventario y registro de licencias
const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const gamesOf = {};
const gameNames = {
  lingSounds: "Sonidos de Ling", minimalPairVisuals: "Pares mínimos", identificationTargets: "Identificación",
  comprehensionTargets: "Comprensión", auditoryMemorySoundVisuals: "Memoria auditiva (sonidos) y Reconocimiento",
  auditoryMemoryWordVisuals: "Memoria auditiva (palabras) y Memory"
};
for (const [structure, uses] of Object.entries(bank.usos)) {
  for (const use of Object.values(uses)) (gamesOf[use.concepto] ??= new Set()).add(gameNames[structure]);
}
const invHeader = ["id", "etiqueta", "tipo", "categoria", "juegos", "emoji", "imagen", "tipo_imagen", "procedencia", "revision_tecnica", "motivo", "validacion_clinica", "audio", "hallazgos"];
const invRows = concepts.map(([id, c]) => {
  const credit = c.imagen ? bank.creditos[c.imagen.credito] : null;
  return [id, c.etiqueta, c.tipo, c.categoria, [...(gamesOf[id] ?? [])].join(" | "), c.emoji, c.imagen?.src, c.imagen?.tipo, credit?.procedencia, c.revisionTecnica.estado, c.revisionTecnica.motivo, c.validacionClinica.estado, c.audio?.src, (c.hallazgos ?? []).join(" ")].map(cell).join(";");
});
await fs.mkdir(path.join(ROOT, "docs", "banco-estimulos"), { recursive: true });
await fs.writeFile(path.join(ROOT, "docs", "banco-estimulos", "inventario-conceptos.csv"), "﻿" + [invHeader.join(";"), ...invRows].join("\n") + "\n", "utf8");

const imageCredits = Object.entries(bank.creditos).filter(([, cr]) => cr.tipo === "imagen");
const licHeader = ["credito", "concepto", "archivo", "titulo_origen", "autor", "fuente", "url", "licencia", "url_licencia", "atribucion_obligatoria", "fecha_consulta", "modificaciones", "procedencia", "en_uso"];
const usedCredits = new Set(concepts.filter(([, c]) => c.imagen).map(([, c]) => c.imagen.credito));
const licRows = imageCredits.map(([key, cr]) => [key, cr.concepto, cr.archivo, cr.titulo, cr.autor, cr.fuente, cr.url, cr.licencia, cr.urlLicencia, cr.atribucionObligatoria ? "sí" : "no", cr.fechaConsulta, cr.modificaciones, cr.procedencia, usedCredits.has(key) ? "sí" : "no"].map(cell).join(";"));
await fs.mkdir(path.join(ROOT, "docs", "licencias"), { recursive: true });
await fs.writeFile(path.join(ROOT, "docs", "licencias", "imagenes-estimulos.csv"), "﻿" + [licHeader.join(";"), ...licRows].join("\n") + "\n", "utf8");

// ---------------------------------------------------------------- public/creditos.html
// Solo se listan las imágenes que se muestran en los juegos (revisión técnica "apta").
const shown = concepts
  .filter(([, c]) => c.revisionTecnica.estado === "apta")
  .map(([id, c]) => ({ id, c, cr: bank.creditos[c.imagen.credito] }))
  .sort((a, b) => a.c.etiqueta.localeCompare(b.c.etiqueta, "es"));
const attributed = shown.filter(({ cr }) => cr.atribucionObligatoria);
const other = shown.filter(({ cr }) => !cr.atribucionObligatoria);
const row = ({ c, cr }) => `
            <tr>
              <th scope="row">${esc(c.etiqueta)}</th>
              <td>${esc(cr.autor)}</td>
              <td><a href="${esc(cr.url)}">${esc(cr.titulo.replace(/^File:/, ""))}</a> (${esc(cr.fuente)})</td>
              <td>${cr.urlLicencia ? `<a href="${esc(cr.urlLicencia)}">${esc(cr.licencia)}</a>` : esc(cr.licencia)}</td>
              <td>${esc(cr.modificaciones)}</td>
            </tr>`;
const table = (rows, caption) => `
        <div class="credits-table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}">
          <table class="credits-table">
            <caption>${esc(caption)}</caption>
            <thead>
              <tr><th scope="col">Imagen</th><th scope="col">Autoría</th><th scope="col">Archivo original</th><th scope="col">Licencia</th><th scope="col">Cambios</th></tr>
            </thead>
            <tbody>${rows.map(row).join("")}
            </tbody>
          </table>
        </div>`;
const creditsHtml = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Créditos de las imágenes | Logopedia Funcasor</title>
  <meta name="description" content="Autoría y licencias de las fotografías e ilustraciones que se usan en los ejercicios de entrenamiento auditivo.">
  <link rel="icon" href="images/favicon-funcasor-f.svg" type="image/svg+xml" sizes="any">
  <link rel="preload" href="fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="styles.css">
</head>
<body class="credits-page">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="credits-header">
    <a class="brand" href="index.html">
      <img src="images/515017161_1158667262955738_3849744391132527867_n.jpg" alt="" class="brand-mark" width="993" height="993">
      <span class="brand-text"><span class="sr-only">Inicio: </span>Logopedia Funcasor <small>Rehabilitación auditiva</small></span>
    </a>
    <a class="credits-back" href="index.html#juegos">← Volver a los juegos</a>
  </header>
  <main id="contenido" tabindex="-1" class="credits-section">
    <p class="eyebrow">Licencias y autoría</p>
    <h1>Créditos de las imágenes</h1>
    <p>Las fotografías e ilustraciones de los ejercicios proceden de Wikimedia Commons. Se usan con licencias que permiten reutilizarlas y modificarlas: dominio público, CC0, CC BY y CC BY-SA. Las licencias CC BY y CC BY-SA exigen citar la autoría y la licencia; las imágenes adaptadas con licencia CC BY-SA se comparten con la misma licencia.</p>
    <p>Todas las imágenes se han reducido y convertido al formato WebP para que los ejercicios carguen rápido y funcionen sin conexión. Los sonidos cotidianos proceden de Mixkit y su licencia no exige atribución.</p>
    <ul class="credits-summary">
      <li><strong>${shown.length}</strong> imágenes en los ejercicios</li>
      <li><strong>${attributed.length}</strong> con atribución obligatoria</li>
      <li><strong>${other.length}</strong> de dominio público o CC0</li>
    </ul>
    <h2>Imágenes con atribución obligatoria</h2>${attributed.length ? table(attributed, "Imágenes con licencia CC BY o CC BY-SA") : "\n    <p>Ninguna.</p>"}
    <h2>Imágenes de dominio público o CC0</h2>
    <p>No exigen atribución; se indican igualmente para acreditar su procedencia.</p>${other.length ? table(other, "Imágenes de dominio público o CC0") : "\n    <p>Ninguna.</p>"}
    <h2>Tipografías</h2>
    <p>Los textos usan Plus Jakarta Sans (The Plus Jakarta Sans Project Authors) y Public Sans (The Public Sans Project Authors), con licencia <a href="https://openfontlicense.org/">SIL Open Font License 1.1</a>. Se sirven desde este sitio, sin servicios externos; el texto de cada licencia acompaña a los archivos: <a href="fonts/OFL-plus-jakarta-sans.txt">licencia de Plus Jakarta Sans</a> y <a href="fonts/OFL-public-sans.txt">licencia de Public Sans</a>.</p>
    <p><a href="index.html#juegos">Volver a los juegos</a></p>
  </main>
  <footer class="credits-footer">
    <p>© 2026 Funcasor. Todos los derechos reservados.</p>
  </footer>
</body>
</html>
`;
// Sin imágenes en uso no hace falta página de créditos (los sonidos no exigen atribución).
if (shown.length) await fs.writeFile(path.join(ROOT, "public", "creditos.html"), creditsHtml, "utf8");
console.log(`Generados: public/estimulos-datos.js, public/creditos.html (${attributed.length} con atribución, ${other.length} sin obligación), docs/banco-estimulos/inventario-conceptos.csv y docs/licencias/imagenes-estimulos.csv.`);
