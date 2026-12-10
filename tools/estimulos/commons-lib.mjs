/**
 * Utilidades comunes para trabajar con la API de Wikimedia Commons (M-08).
 * Ritmo respetuoso con la API pública, reintentos y User-Agent genérico del
 * proyecto, sin datos personales.
 */
export const API = "https://commons.wikimedia.org/w/api.php";
export const UA = "FuncaudioPrototype/0.1 (offline auditory training web; image licence verification)";

// Licencias admitidas (campo extmetadata.License). Todas permiten uso comercial y
// modificación (recorte y conversión a WebP). CC BY y CC BY-SA exigen atribución;
// CC BY-SA, además, que las versiones modificadas mantengan la misma licencia.
export const ALLOWED_LICENSES = [/^cc0$/, /^pd$/, /^cc-by-\d(\.\d)?$/, /^cc-by-sa-\d(\.\d)?$/];

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Lee un JSON tolerando la marca BOM que añaden algunos editores de Windows. */
export async function readJson(file, fallback) {
  const { readFile } = await import("node:fs/promises");
  try {
    return JSON.parse((await readFile(file, "utf8")).replace(/^﻿/, ""));
  } catch (error) {
    if (fallback !== undefined && error.code === "ENOENT") return fallback;
    throw error;
  }
}
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (text) => text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
  if (entity[0] === "#") {
    const hex = entity[1].toLowerCase() === "x";
    return String.fromCodePoint(hex ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
  }
  return ENTITIES[entity.toLowerCase()] ?? match;
});
export const strip = (html = "") => decode(String(html).replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();

/**
 * Autoría utilizable para la atribución. Commons a veces deja en «Artist» un enlace,
 * «Own work» o nada; en ese caso se usa el campo «Attribution» de la licencia y, si
 * tampoco existe, la persona que subió el archivo. Conviene revisarla siempre a mano.
 */
export function authorFrom(meta, uploader) {
  const artist = strip(meta.Artist?.value);
  const unusable = !artist || /^own work\.?$/i.test(artist) || /^https?:\/\//i.test(artist);
  if (!unusable) return artist;
  return strip(meta.Attribution?.value) || (uploader ? `${uploader} (Wikimedia Commons)` : "") || strip(meta.Credit?.value) || "Autor no indicado";
}

export async function apiGet(params) {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    await sleep(800);
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return res.json();
    console.warn(`HTTP ${res.status}, reintentando...`);
    await sleep(5000 * (attempt + 1));
  }
  throw new Error(`Fallo en la API: ${url}`);
}

export async function fetchBuffer(url) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    await sleep(600);
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    await sleep(5000 * (attempt + 1));
  }
  throw new Error(`No se pudo descargar ${url}`);
}

/** Metadatos y licencia vigentes de un archivo de Commons. */
export async function fileInfo(title, width = 800) {
  const data = await apiGet({ action: "query", titles: title, prop: "imageinfo", iiprop: "url|size|mime|user|extmetadata", iiurlwidth: String(width) });
  const ii = data?.query?.pages?.[0]?.imageinfo?.[0];
  if (!ii) throw new Error(`No existe en Commons: ${title}`);
  const m = ii.extmetadata ?? {};
  const license = (m.License?.value ?? "").toLowerCase();
  let licenseUrl = strip(m.LicenseUrl?.value);
  if (!licenseUrl && license === "cc0") licenseUrl = "https://creativecommons.org/publicdomain/zero/1.0/";
  if (!licenseUrl && license === "pd") licenseUrl = "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain";
  return {
    url: ii.thumburl ?? ii.url,
    mime: ii.mime,
    descriptionUrl: ii.descriptionurl,
    license,
    licenseShortName: strip(m.LicenseShortName?.value) || license,
    licenseUrl,
    artist: authorFrom(m, ii.user),
    restrictions: strip(m.Restrictions?.value),
    allowed: ALLOWED_LICENSES.some((re) => re.test(license))
  };
}
