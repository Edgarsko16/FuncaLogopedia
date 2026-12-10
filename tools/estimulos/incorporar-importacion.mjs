/**
 * Herramienta de desarrollo (M-08): incorpora al banco las imágenes importadas con
 * commons-importar.mjs.
 *
 * Uso:
 *   node tools/estimulos/incorporar-importacion.mjs <carpeta-importacion> <decisiones.json>
 *
 * <carpeta-importacion> contiene registro.json e imagenes/<categoria>/<id>.webp.
 * <decisiones.json> es un objeto { "<id>": { "estado": "apta" | "pendiente", "motivo": "..." } }
 * con la revisión técnica de cada imagen tras verla. Si una imagen importada no aparece en
 * las decisiones, entra como "pendiente". Admite "autor" para corregir una autoría mal
 * recogida de Commons (un enlace, «Own work», entidades HTML...).
 *
 * Para cada imagen:
 *  - si es "apta", la copia a public/images/estimulos/<categoria>/<id>.webp; si está
 *    "pendiente", a recursos/estimulos-pendientes/<categoria>/<id>.webp, para no publicar
 *    imágenes que no se usan (TEC-05). Al aprobarla, basta con volver a ejecutar esta
 *    herramienta con la decisión "apta";
 *  - rellena conceptos.<id>.imagen y su crédito IMG-<id> en datos/estimulos.json;
 *  - fija revisionTecnica según la decisión.
 * Nunca cambia validacionClinica: esa decisión es del equipo de logopedia.
 * Después hay que ejecutar generar-banco.mjs para validar y regenerar los derivados.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "./commons-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const [importDir, decisionsFile] = process.argv.slice(2);
if (!importDir || !decisionsFile) {
  console.error("Uso: node tools/estimulos/incorporar-importacion.mjs <carpeta-importacion> <decisiones.json>");
  process.exit(1);
}

const bankFile = path.join(ROOT, "datos", "estimulos.json");
const bank = await readJson(bankFile);
const registry = await readJson(path.join(importDir, "registro.json"));
const decisions = await readJson(decisionsFile);
const licenceNeedsAttribution = (name) => /^cc by/i.test(name);
const summary = { apta: [], pendiente: [] };

for (const entry of registry) {
  const concept = bank.conceptos[entry.id];
  if (!concept) {
    console.warn(`Se omite ${entry.id}: no existe en el banco.`);
    continue;
  }
  const src = `images/estimulos/${entry.categoria}/${entry.id}.webp`;
  const decision = decisions[entry.id] ?? { estado: "pendiente", motivo: "Sin revisión técnica registrada." };
  const publicFile = path.join(ROOT, "public", src);
  const pendingFile = path.join(ROOT, "recursos", "estimulos-pendientes", entry.categoria, `${entry.id}.webp`);
  const target = decision.estado === "apta" ? publicFile : pendingFile;
  await fs.rm(decision.estado === "apta" ? pendingFile : publicFile, { force: true });
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.copyFile(path.join(importDir, entry.archivo), target);

  const creditKey = `IMG-${entry.id}`;
  bank.creditos[creditKey] = {
    tipo: "imagen",
    concepto: entry.id,
    archivo: src,
    titulo: entry.commonsTitle,
    // La decisión puede corregir la autoría cuando los metadatos de Commons no sirven.
    autor: decision.autor ?? entry.autor,
    fuente: entry.fuente,
    url: entry.url,
    licencia: entry.licencia,
    urlLicencia: entry.urlLicencia,
    atribucionObligatoria: licenceNeedsAttribution(entry.licencia),
    fechaConsulta: entry.fechaConsulta,
    modificaciones: entry.modificaciones,
    procedencia: entry.procedencia,
    origen: entry.origen,
    restricciones: entry.restricciones ?? "",
    observaciones: entry.observaciones ?? ""
  };
  concept.imagen = {
    src,
    ancho: entry.ancho,
    alto: entry.alto,
    bytes: entry.bytes,
    tipo: entry.tipo === "ilustracion" ? "ilustracion" : "foto",
    credito: creditKey
  };
  concept.revisionTecnica = { estado: decision.estado, motivo: decision.motivo ?? "" };
  summary[decision.estado === "apta" ? "apta" : "pendiente"].push(entry.id);
}

bank.actualizado = new Date().toISOString().slice(0, 10).split("-").reverse().join("/");
await fs.writeFile(bankFile, JSON.stringify(bank, null, 2) + "\n", "utf8");
console.log(`Aptas (${summary.apta.length}): ${summary.apta.join(", ")}`);
console.log(`Pendientes (${summary.pendiente.length}): ${summary.pendiente.join(", ")}`);
