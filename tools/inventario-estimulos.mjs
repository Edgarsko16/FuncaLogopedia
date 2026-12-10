/**
 * Herramienta de desarrollo (M-07, fase de estudio): inventaria los conceptos
 * terapéuticos de public/script.js sin modificarlo y genera:
 *   docs/banco-estimulos/inventario-conceptos.csv  (una fila por concepto)
 *   docs/banco-estimulos/inventario-conceptos.json (borrador para el banco)
 *
 * Uso: node tools/inventario-estimulos.mjs [ruta-registro-enlogopedia.json]
 *
 * El segundo argumento es opcional: si se indica el registro de imágenes de
 * EnLogopedia, se marca qué conceptos ya tienen una fotografía verificada allí.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const code = await fs.readFile(path.join(ROOT, "public", "script.js"), "utf8");

// Extrae un objeto o array literal de datos por su nombre, sin ejecutar el script.
function grab(name) {
  const start = code.search(new RegExp(`const ${name} = [\\[{]`));
  if (start < 0) throw new Error(`No se encuentra ${name}`);
  let i = code.indexOf("=", start) + 1;
  while (code[i] === " ") i += 1;
  const open = code[i];
  const close = open === "{" ? "}" : "]";
  let depth = 0;
  let j = i;
  for (; j < code.length; j += 1) {
    if (code[j] === open) depth += 1;
    else if (code[j] === close && --depth === 0) break;
  }
  return Function(`return ${code.slice(i, j + 1)}`)();
}

const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

const data = {
  ling: grab("lingSounds"),
  pairs: grab("minimalPairVisuals"),
  pairExercises: grab("minimalPairExercises"),
  ident: grab("identificationTargets"),
  comp: grab("comprehensionTargets"),
  memSounds: grab("auditoryMemorySoundVisuals"),
  memWords: grab("auditoryMemoryWordVisuals"),
  memoryWords: grab("memoryWords"),
  soundFiles: grab("everydaySoundFiles"),
  soundNames: grab("soundNames")
};

const concepts = new Map();
function add(label, emoji, game, sourceKey, extra = {}) {
  const id = normalize(label);
  if (!concepts.has(id)) {
    concepts.set(id, { id, etiqueta: label, emojis: new Set(), juegos: new Set(), claves: new Set(), ...extra });
  }
  const c = concepts.get(id);
  if (emoji) c.emojis.add(emoji);
  c.juegos.add(game);
  c.claves.add(sourceKey);
  Object.assign(c, extra);
  return c;
}

const usedPairWords = new Set(data.pairExercises.flatMap((e) => e.options));
for (const [key, v] of Object.entries(data.pairs)) {
  if (usedPairWords.has(key)) add(v.label, v.symbol, "Pares mínimos", `minimalPairVisuals.${key}`);
}
for (const [key, v] of Object.entries(data.ident)) add(v.label, v.symbol, "Identificación", `identificationTargets.${key}`);
for (const [key, v] of Object.entries(data.comp)) {
  if (v.symbol) add(v.label, v.symbol, "Comprensión", `comprehensionTargets.${key}`);
}
for (const [key, v] of Object.entries(data.memSounds)) {
  const file = data.soundFiles[key]?.src;
  add(v.label, v.symbol, "Memoria auditiva (sonidos)", `auditoryMemorySoundVisuals.${key}`, { audio: file });
  add(data.soundNames[key], null, "Reconocimiento (solo audio y texto)", `soundNames.${key}`, { audio: file });
}
for (const [key, v] of Object.entries(data.memWords)) {
  add(v.label, v.symbol, "Memoria auditiva (palabras)", `auditoryMemoryWordVisuals.${key}`);
  if (data.memoryWords.includes(key)) add(v.label, v.symbol, "Memory", `memoryWords.${key}`);
}
for (const [key, v] of Object.entries(data.ling)) {
  add(v.hint, v.symbol, "Sonidos de Ling (apoyo)", `lingSounds.${key}`, { tipo: "apoyo", fonema: v.phoneme });
}

// Hallazgos del estudio inicial (docs/estudio-banco-estimulos.md).
const BE = {
  "BE-01": ["mesa"],
  "BE-02": ["mesa", "plato", "vino", "cata", "masa", "pan", "gasa", "cura", "pajaro", "pajaros"],
  "BE-03": ["moto", "motocicleta"],
  "BE-04": ["pajaro", "pajaros"],
  "BE-05": ["cama", "cuna"],
  "BE-06": ["pala"],
  "BE-07": ["bala"],
  "BE-08": ["presa"],
  "BE-09": ["foto"],
  "BE-10": ["barco"],
  "BE-11": ["saco"],
  "BE-12": ["plaga", "coro", "cloro", "cota", "paga"],
  "BE-13": ["pisa", "prisa", "basta", "pena"],
  "BE-14": ["pata", "pelo", "velo", "capa", "codo", "tapa", "mata", "rama", "pito", "palo", "copa"]
};

// Propuesta de representación (a validar por el equipo de logopedia, CLI-04).
const ILLUSTRATION = new Set(["plaga", "coro", "cota", "paga", "pisa", "prisa", "basta", "pena", "fila", "beso", "cana", "velo", "aplausos"]);
const CLINICAL_REVIEW = new Set(["bala", "presa", "saco", "cata", "cloro"]);
const BODY = new Set(["boca", "codo", "pelo", "pata"]);
const CATEGORY = {
  animales: ["perro", "gato", "pato", "pez", "pajaro", "pajaros", "rata", "llama", "foca", "toro", "raton", "buho", "serpiente"],
  alimentos: ["taza", "sopa", "vino", "pasa", "masa", "pan", "pera", "manzana", "taco", "lata", "fresa", "copa", "cata", "plato"],
  transporte: ["coche", "moto", "motocicleta", "barco", "avion", "ambulancia"],
  casa: ["casa", "mesa", "cama", "cuna", "puerta", "reloj", "telefono", "timbre", "llave", "libro", "foto", "tapa", "pila", "cloro", "lata"],
  naturaleza: ["luna", "pino", "rama", "mata", "flor", "lluvia", "agua", "palo", "costa"],
  ropa: ["bota", "bata", "capa", "velo", "saco"],
  cuerpo: ["pelo", "boca", "codo", "pata", "cana", "beso"],
  objetos: ["pelota", "pala", "bala", "pesa", "peso", "pito", "gasa", "cura", "mapa", "carta", "cota", "presa", "coro", "plaga", "paga"],
  acciones: ["pisa", "prisa", "basta", "pena", "fila", "aplausos", "silencio", "que-rico"]
};
const categoryOf = (id) => Object.entries(CATEGORY).find(([, ids]) => ids.includes(id))?.[0] ?? "otros";

let enlogopedia = new Set();
if (process.argv[2]) {
  const registry = JSON.parse(await fs.readFile(process.argv[2], "utf8"));
  const entries = Array.isArray(registry) ? registry : registry.entradas ?? Object.values(registry);
  enlogopedia = new Set(entries.filter((e) => e.estado === "verificada").map((e) => e.clave.replace(/s$/, "")));
}

const rows = [...concepts.values()].sort((a, b) => a.id.localeCompare(b.id)).map((c) => {
  const be = Object.entries(BE).filter(([, ids]) => ids.includes(c.id)).map(([k]) => k);
  const representacion = c.tipo === "apoyo"
    ? "ilustración (apoyo de Ling)"
    : CLINICAL_REVIEW.has(c.id) ? "revisión clínica"
    : ILLUSTRATION.has(c.id) ? "ilustración"
    : BODY.has(c.id) ? "foto sin persona identificable"
    : "foto";
  return {
    id: c.id,
    etiqueta: c.etiqueta,
    tipo: c.tipo ?? "estimulo",
    categoria: c.tipo === "apoyo" ? "ling" : categoryOf(c.id),
    juegos: [...c.juegos],
    emojis: [...c.emojis],
    claves: [...c.claves],
    audio: c.audio ?? null,
    representacion,
    enEnLogopedia: enlogopedia.has(c.id.replace(/s$/, "")),
    hallazgos: be
  };
});

const outDir = path.join(ROOT, "docs", "banco-estimulos");
await fs.mkdir(outDir, { recursive: true });
const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const header = ["id", "etiqueta", "tipo", "categoria", "juegos", "emojis_actuales", "audio", "representacion_propuesta", "foto_en_enlogopedia", "hallazgos", "claves_en_script"];
const csv = [header.join(";"), ...rows.map((r) => [r.id, r.etiqueta, r.tipo, r.categoria, r.juegos.join(" | "), r.emojis.join(" "), r.audio, r.representacion, r.enEnLogopedia ? "sí" : "no", r.hallazgos.join(" "), r.claves.join(" | ")].map(cell).join(";"))].join("\n");
await fs.writeFile(path.join(outDir, "inventario-conceptos.csv"), "﻿" + csv + "\n", "utf8");
await fs.writeFile(path.join(outDir, "inventario-conceptos.json"), JSON.stringify(rows, null, 2) + "\n", "utf8");

const count = (fn) => rows.filter(fn).length;
console.log(`Conceptos: ${rows.length} (estímulos ${count((r) => r.tipo === "estimulo")}, apoyos de Ling ${count((r) => r.tipo === "apoyo")})`);
console.log(`Con hallazgos BE: ${count((r) => r.hallazgos.length)}. Con foto ya verificada en EnLogopedia: ${count((r) => r.enEnLogopedia)}`);
for (const kind of ["foto", "foto sin persona identificable", "ilustración", "ilustración (apoyo de Ling)", "revisión clínica"]) {
  console.log(`  ${kind}: ${count((r) => r.representacion === kind)}`);
}
console.log(`Sin categoría: ${rows.filter((r) => r.categoria === "otros").map((r) => r.id).join(", ") || "ninguno"}`);
