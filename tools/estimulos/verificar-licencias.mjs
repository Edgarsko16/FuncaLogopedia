/**
 * Herramienta de desarrollo (M-08): vuelve a consultar en Wikimedia Commons la licencia de
 * todas las imágenes del banco y la compara con la registrada en datos/estimulos.json.
 * No modifica nada. Uso: node tools/estimulos/verificar-licencias.mjs
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fileInfo } from "./commons-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const bank = JSON.parse((await fs.readFile(path.join(ROOT, "datos", "estimulos.json"), "utf8")).replace(/^\uFEFF/, ""));
const problems = [];
let checked = 0;
for (const [id, c] of Object.entries(bank.conceptos)) {
  if (!c.imagen) continue;
  const cr = bank.creditos[c.imagen.credito];
  try {
    const info = await fileInfo(cr.titulo, 320);
    checked += 1;
    if (!info.allowed) problems.push(`${id}: licencia ya no admitida (${info.license})`);
    else if (info.licenseShortName !== cr.licencia) problems.push(`${id}: licencia distinta (registrada ${cr.licencia}, Commons ${info.licenseShortName})`);
  } catch (error) {
    problems.push(`${id}: ${error.message}`);
  }
}
console.log(`Licencias consultadas: ${checked}.`);
console.log(problems.length ? `PROBLEMAS (${problems.length}):\n- ${problems.join("\n- ")}` : "Todas coinciden con el registro y siguen admitidas.");
process.exit(problems.length ? 1 : 0);
