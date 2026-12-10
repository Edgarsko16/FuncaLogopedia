/**
 * Herramienta de desarrollo (M-08): busca imágenes candidatas en Wikimedia Commons
 * con licencia admitida y genera hojas de contactos numeradas para revisarlas a ojo.
 * Adaptada de la metodología de EnLogopedia (scripts/commons-search.mjs).
 *
 * Uso:
 *   node tools/estimulos/commons-buscar.mjs <conceptos.json> <carpeta-salida>
 *
 * <conceptos.json> es un array de { "id": "cuna", "queries": ["crib"], "ilustracion": false }.
 * - Una consulta que empieza por `incategory:` se envía tal cual (categorías de Commons,
 *   más precisas que la búsqueda libre).
 * - Con "ilustracion": true se admiten SVG y PNG y no se exige un ancho mínimo.
 *
 * Salida: candidates.json (metadatos y licencia) y sheet-<n>.png (hojas de contactos).
 * Las hojas son material de trabajo: no se publican ni se versionan.
 *
 * IMPORTANTE: esta herramienta solo preselecciona. Una persona revisa cada imagen
 * (concepto claro, sin marcas, sin personas reconocibles) y el equipo de logopedia
 * la valida antes de incorporarla con tools/estimulos/commons-importar.mjs.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ALLOWED_LICENSES, apiGet, fetchBuffer, readJson, sleep, strip } from "./commons-lib.mjs";

const PER_CONCEPT = 6;
const MIN_WIDTH = 900;

async function search(query) {
  const data = await apiGet({
    action: "query",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: query,
    gsrlimit: "25",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "320"
  });
  return (data?.query?.pages ?? []).sort((a, b) => a.index - b.index);
}

function toCandidate(page, illustration) {
  const ii = page.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata ?? {};
  const license = (m.License?.value ?? "").toLowerCase();
  if (!ALLOWED_LICENSES.some((re) => re.test(license))) return null;
  const mimes = illustration ? /image\/(svg\+xml|png)/ : /image\/(jpeg|png)/;
  if (!mimes.test(ii.mime)) return null;
  if (!illustration && ii.width < MIN_WIDTH) return null;
  return {
    title: page.title,
    width: ii.width,
    height: ii.height,
    mime: ii.mime,
    thumb: ii.thumburl,
    descriptionUrl: ii.descriptionurl,
    license,
    licenseShortName: strip(m.LicenseShortName?.value),
    licenseUrl: strip(m.LicenseUrl?.value),
    artist: strip(m.Artist?.value),
    credit: strip(m.Credit?.value),
    restrictions: strip(m.Restrictions?.value),
    description: strip(m.ImageDescription?.value).slice(0, 200)
  };
}

function label(text, w, h, size, color = "#fff") {
  const safe = text.replace(/[<>&]/g, "");
  return Buffer.from(
    `<svg width="${w}" height="${h}"><rect width="100%" height="100%" fill="#000" opacity="0.7"/>` +
      `<text x="4" y="${size + 2}" font-size="${size}" font-family="Arial" fill="${color}">${safe}</text></svg>`
  );
}

async function buildSheets(result, outDir) {
  const W = 260, H = 195, LABEL = 120, ROWS_PER_SHEET = 5;
  const ids = Object.keys(result);
  for (let s = 0; s * ROWS_PER_SHEET < ids.length; s += 1) {
    const rows = ids.slice(s * ROWS_PER_SHEET, (s + 1) * ROWS_PER_SHEET);
    const composites = [];
    for (const [r, id] of rows.entries()) {
      composites.push({ input: label(id, LABEL, H, 18), left: 0, top: r * H });
      for (const [i, c] of result[id].entries()) {
        try {
          await sleep(300);
          const img = await sharp(await fetchBuffer(c.thumb)).resize(W - 6, H - 6, { fit: "contain", background: "#fff" }).png().toBuffer();
          composites.push({ input: img, left: LABEL + i * W + 3, top: r * H + 3 });
          composites.push({ input: label(String(i), 30, 26, 20, "#ff0"), left: LABEL + i * W + 4, top: r * H + 4 });
        } catch (error) {
          console.warn("No se pudo descargar la miniatura", c.title, error.message);
        }
      }
    }
    await sharp({ create: { width: LABEL + PER_CONCEPT * W, height: rows.length * H, channels: 3, background: "#111" } })
      .composite(composites)
      .png()
      .toFile(path.join(outDir, `sheet-${s}.png`));
  }
}

const [conceptsFile, outDir] = process.argv.slice(2);
if (!conceptsFile || !outDir) {
  console.error("Uso: node tools/estimulos/commons-buscar.mjs <conceptos.json> <carpeta-salida>");
  process.exit(1);
}
const concepts = await readJson(conceptsFile);
await fs.mkdir(outDir, { recursive: true });
const cacheFile = path.join(outDir, "candidates.json");
// Reanudación: los conceptos que ya tienen candidatas no se vuelven a buscar.
const result = await readJson(cacheFile, {});

for (const concept of concepts) {
  if (result[concept.id]?.length) continue;
  const seen = new Set();
  const list = [];
  for (const q of concept.queries) {
    const variants = concept.ilustracion || q.startsWith("incategory:") ? [q] : [`${q} incategory:Quality_images`, `${q} filetype:bitmap`];
    for (const variant of variants) {
      if (list.length >= PER_CONCEPT) break;
      for (const page of await search(variant)) {
        if (seen.has(page.title)) continue;
        seen.add(page.title);
        const candidate = toCandidate(page, concept.ilustracion);
        if (candidate) list.push(candidate);
        if (list.length >= PER_CONCEPT) break;
      }
    }
  }
  result[concept.id] = list;
  console.log(`${concept.id}: ${list.length} candidatas`);
  await fs.writeFile(cacheFile, JSON.stringify(result, null, 2));
}
await buildSheets(result, outDir);
