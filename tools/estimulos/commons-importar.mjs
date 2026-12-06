/**
 * Herramienta de desarrollo (M-08): incorpora las imágenes elegidas tras revisar las
 * hojas de contactos. Adaptada de EnLogopedia (scripts/commons-download.mjs).
 *
 * Uso:
 *   node tools/estimulos/commons-importar.mjs <seleccion.json> <carpeta-destino>
 *
 * <seleccion.json> es un array de:
 *   { "id": "cuna", "etiqueta": "Cuna", "categoria": "casa", "tipo": "foto" | "ilustracion",
 *     "title": "File:....jpg", "observaciones": "...", "procedencia": "busqueda-commons" | "enlogopedia" }
 *
 * Para cada imagen:
 *  - vuelve a consultar la licencia en Commons; si no es CC0, dominio público, CC BY o
 *    CC BY-SA, la descarta y lo anota (no se usan imágenes sin licencia verificable);
 *  - descarga una miniatura de 800 px, la reduce a 480 px como máximo y la guarda en WebP
 *    (calidad 76) en <carpeta-destino>/imagenes/<categoria>/<id>.webp;
 *  - registra autoría, licencia, URL de origen y de licencia, fecha y observaciones en
 *    <carpeta-destino>/registro.json y en registro.csv (legible para revisión legal).
 *
 * Las imágenes entran con validación clínica "pendiente": las valida el equipo de logopedia.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { fetchBuffer, fileInfo, readJson } from "./commons-lib.mjs";

const MAX_SIDE = 480;
const QUALITY = 76;
const today = () => new Date().toISOString().slice(0, 10).split("-").reverse().join("/");

const [selectionFile, outDir] = process.argv.slice(2);
if (!selectionFile || !outDir) {
  console.error("Uso: node tools/estimulos/commons-importar.mjs <seleccion.json> <carpeta-destino>");
  process.exit(1);
}
const selection = await readJson(selectionFile);
const registryFile = path.join(outDir, "registro.json");
const registry = await readJson(registryFile, []);
const report = { incorporadas: [], rechazadasLicencia: [], fallidas: [] };

for (const item of selection) {
  let info;
  try {
    info = await fileInfo(item.title, 800);
  } catch (error) {
    report.fallidas.push(`${item.id}: ${error.message}`);
    continue;
  }
  if (!info.allowed) {
    report.rechazadasLicencia.push(`${item.id}: licencia no admitida (${info.license || "desconocida"})`);
    continue;
  }
  const archivo = `imagenes/${item.categoria}/${item.id}.webp`;
  const target = path.join(outDir, archivo);
  await fs.mkdir(path.dirname(target), { recursive: true });
  let meta;
  try {
    meta = await sharp(await fetchBuffer(info.url))
      .rotate()
      .resize(MAX_SIDE, MAX_SIDE, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .webp({ quality: QUALITY })
      .toFile(target);
  } catch (error) {
    report.fallidas.push(`${item.id}: ${error.message}`);
    continue;
  }
  const entry = {
    id: item.id,
    etiqueta: item.etiqueta,
    categoria: item.categoria,
    tipo: item.tipo,
    archivo,
    ancho: meta.width,
    alto: meta.height,
    bytes: meta.size,
    origen: "commons",
    procedencia: item.procedencia,
    autor: info.artist,
    fuente: "Wikimedia Commons",
    url: info.descriptionUrl,
    licencia: info.licenseShortName,
    urlLicencia: info.licenseUrl,
    restricciones: info.restrictions,
    fechaConsulta: today(),
    modificaciones: `Reducida a ${meta.width} × ${meta.height} px, fondo blanco y conversión a WebP (calidad ${QUALITY}).`,
    observaciones: item.observaciones ?? "",
    commonsTitle: item.title,
    validacionClinica: { estado: "pendiente", fecha: null }
  };
  const index = registry.findIndex((e) => e.id === item.id);
  if (index >= 0) registry[index] = entry;
  else registry.push(entry);
  report.incorporadas.push(`${archivo} [${entry.licencia}] ${Math.round(meta.size / 1024)} KB`);
}

await fs.writeFile(registryFile, JSON.stringify(registry, null, 2) + "\n", "utf8");
const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const cols = ["id", "etiqueta", "tipo", "archivo", "autor", "fuente", "url", "licencia", "urlLicencia", "fechaConsulta", "modificaciones", "observaciones"];
const csv = [cols.join(";"), ...registry.map((e) => cols.map((c) => cell(e[c])).join(";"))].join("\n");
await fs.writeFile(path.join(outDir, "registro.csv"), "﻿" + csv + "\n", "utf8");

console.log(`Incorporadas: ${report.incorporadas.length}`);
report.incorporadas.forEach((line) => console.log(`  OK ${line}`));
if (report.rechazadasLicencia.length) console.log("LICENCIA NO ADMITIDA:\n- " + report.rechazadasLicencia.join("\n- "));
if (report.fallidas.length) console.log("FALLIDAS:\n- " + report.fallidas.join("\n- "));
