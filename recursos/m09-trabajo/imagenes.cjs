// M-09/M-08.1 · Comprueba que todas las imágenes aptas cargan sin conexión, que si fallan
// vuelve el emoji y que no hay saltos de diseño (CLS). Uso: node imagenes.cjs <ruta-proyecto>
const path = require("path");
const { chromium } = require(path.join(process.argv[2], "node_modules", "playwright"));
const URL = "http://127.0.0.1:5173/";
const GAMES = ["identificacion", "comprension", "ling", "pares-minimos", "memoria-auditiva"];
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = {};
  // 1. Todas las imágenes del banco, sin conexión externa
  let page = await browser.newPage();
  await page.route("**/*", (r) => r.request().url().startsWith(URL) ? r.continue() : r.abort("internetdisconnected"));
  await page.goto(URL, { waitUntil: "networkidle" });
  out.imagenes = await page.evaluate(async () => {
    const srcs = [...new Set(Object.values(window.FUNCAUDIO_ESTIMULOS.conceptos).map((c) => c.imagen && c.imagen.src).filter(Boolean))];
    const res = await Promise.all(srcs.map((s) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth > 0); i.onerror = () => ok(false); i.src = s; })));
    return { total: srcs.length, cargadas: res.filter(Boolean).length };
  });
  // 2. CLS al cambiar de juego y reproducir
  await page.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); });
  for (const g of GAMES) { await page.click(`.game-tab[data-game="${g}"]`); await page.waitForTimeout(400); }
  out.cls = await page.evaluate(() => Math.round(window.__cls * 1000) / 1000);
  await page.close();
  // 3. Todas las imágenes fallan: vuelve el emoji
  page = await browser.newPage();
  const errores = [];
  page.on("pageerror", (e) => errores.push(e.message));
  await page.route("**/images/estimulos/**", (r) => r.abort("failed"));
  await page.goto(URL, { waitUntil: "load" });
  out.fallo = {};
  for (const g of GAMES) {
    await page.click(`.game-tab[data-game="${g}"]`); await page.waitForTimeout(500);
    out.fallo[g] = await page.evaluate(() => {
      const s = [...document.querySelectorAll("#game-stage .target-symbol, #game-stage .minimal-pair-symbol, #game-stage .auditory-memory-symbol, #game-stage .ling-symbol")];
      return { simbolos: s.length, conImagen: s.filter((e) => e.querySelector("img")).length, vacios: s.filter((e) => !e.textContent.trim() && !e.querySelector("img")).length };
    });
  }
  out.erroresJS = errores;
  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
