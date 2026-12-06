// node pick.mjs <dirLote> '{"id":[indice,"observación"]}'  → añade a seleccion-m08.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const [dir, picksJson] = process.argv.slice(2);
// fileURLToPath decodifica los espacios de la ruta («Proyecto Funcasor»); sin ello, la
// selección no se encontraba y se habría sobrescrito con una lista vacía.
const root = path.dirname(fileURLToPath(import.meta.url));
const bank = JSON.parse(fs.readFileSync("datos/estimulos.json", "utf8").replace(/^\uFEFF/, ""));
const cand = JSON.parse(fs.readFileSync(path.join(dir, "candidates.json"), "utf8"));
const selFile = path.join(root, "seleccion-m08.json");
if (!fs.existsSync(selFile)) throw new Error(`No existe ${selFile}`);
const sel = JSON.parse(fs.readFileSync(selFile, "utf8"));
for (const [id, [i, obs]] of Object.entries(JSON.parse(picksJson))) {
  const c = cand[id][i], k = bank.conceptos[id];
  if (!k) throw new Error("concepto desconocido " + id);
  const item = { id, etiqueta: k.etiqueta, categoria: k.categoria, tipo: /svg|png/.test(c.mime) && !/jpeg/.test(c.mime) && c.mime.includes("svg") ? "ilustracion" : "foto", procedencia: "busqueda-commons", title: c.title, observaciones: obs };
  const j = sel.findIndex((s) => s.id === id); if (j >= 0) sel[j] = item; else sel.push(item);
  console.log(id, "|", c.title, "|", c.licenseShortName, "|", c.width + "x" + c.height, "|", c.description.slice(0, 80));
}
fs.writeFileSync(selFile, JSON.stringify(sel, null, 1));
console.log("Total seleccionadas:", sel.length);
