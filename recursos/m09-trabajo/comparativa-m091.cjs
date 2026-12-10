// M-09.1 · Genera comparativa-m091.html con las capturas antes y después (no se publica).
// Uso: node recursos/m09-trabajo/comparativa-m091.cjs
// Antes: capturas/m091-antes (M-09, bf7d782). Después: capturas/m091-despues.
// Cabecera: capturas/m091-cabecera (cabecera.cjs).
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const GAMES = [["deteccion", "Detección"], ["discriminacion", "Discriminación"], ["identificacion", "Identificación"], ["reconocimiento", "Reconocimiento"], ["comprension", "Comprensión"], ["ling", "Sonidos de Ling"], ["pares-minimos", "Pares mínimos"], ["memoria-auditiva", "Memoria auditiva"], ["memory", "Memory"]];
const pair = (file, title) => `<section><h3>${title}</h3><div class="pair"><figure><figcaption>Antes (M-09, bf7d782)</figcaption><a href="capturas/m091-antes/${file}"><img src="capturas/m091-antes/${file}" alt="Antes: ${title}" loading="lazy"></a></figure><figure><figcaption>Después (M-09.1)</figcaption><a href="capturas/m091-despues/${file}"><img src="capturas/m091-despues/${file}" alt="Después: ${title}" loading="lazy"></a></figure></div></section>`;
const single = (file, title) => `<figure><figcaption>${title}</figcaption><a href="capturas/m091-cabecera/${file}"><img src="capturas/m091-cabecera/${file}" alt="${title}" loading="lazy"></a></figure>`;
let body = `<h1>M-09.1 · Capturas antes y después</h1><p>Página interna (no se publica). «Antes» es M-09 (<code>bf7d782</code>); «después», M-09.1. Generada con <code>capturas.cjs</code> y <code>cabecera.cjs</code>. Pulsa una captura para verla a tamaño real.</p>
<nav aria-label="Secciones"><a href="#cabecera">Cabecera</a><a href="#pagina">Página</a><a href="#juegos-1280">Juegos 1280</a><a href="#juegos-768">Juegos 768</a><a href="#juegos-390">Juegos 390</a><a href="#creditos">Créditos</a></nav>
<h2 id="cabecera">Cabecera flotante</h2><div class="grid">`;
for (const w of [320, 390, 768, 1024, 1280, 1920]) body += single(`cabecera-${w}.png`, `Cabecera a ${w} px`);
for (const w of [320, 390, 768]) body += single(`cabecera-menu-${w}.png`, `Menú abierto a ${w} px`);
body += single("cabecera-sinjs-390.png", "Sin JavaScript a 390 px") + `</div><h2 id="pagina">Página completa</h2>`;
for (const w of [320, 390, 768, 1024, 1280, 1920]) body += pair(`pagina-${w}.png`, `Página a ${w} px`);
for (const w of [1280, 768, 390]) {
  body += `<h2 id="juegos-${w}">Juegos a ${w} px</h2>`;
  for (const [id, name] of GAMES) body += pair(`juego-${id}-${w}.png`, `${name} · ${w} px`);
}
body += `<h2 id="creditos">Créditos</h2>` + pair("creditos-1280.png", "Créditos a 1280 px") + pair("creditos-390.png", "Créditos a 390 px");
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>M-09.1 · Capturas antes y después</title><style>body{margin:0;font-family:"Segoe UI",Arial,sans-serif;color:#17212d;background:#f4f7f8}main{max-width:1500px;margin:0 auto;padding:24px 16px 64px}nav a{margin-right:12px;color:#2f5bb6}h2{margin-top:48px;border-bottom:2px solid #dfe7ec;padding-bottom:8px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:16px;align-items:start}figure{margin:0;background:#fff;border:1px solid #dfe7ec;border-radius:12px;padding:10px}figcaption{font-weight:700;margin-bottom:8px}img{display:block;width:100%;height:auto;border-radius:6px}:focus-visible{outline:3px solid #b82266;outline-offset:2px}</style></head><body><main>${body}</main></body></html>`;
fs.writeFileSync(path.join(dir, "comparativa-m091.html"), html);
console.log("comparativa-m091.html generada");
