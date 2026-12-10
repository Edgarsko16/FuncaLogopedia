// M-09 · Capturas comparativas del diseño (no se publica).
// Uso: node recursos/m09-trabajo/capturas.cjs <ruta-proyecto> <antes|despues>
// Requiere el servidor local en http://127.0.0.1:5173/ (npm run serve).
// Genera, en recursos/m09-trabajo/capturas/<fase>/:
//  - pagina-<ancho>.png: página completa a 320, 390, 768, 1024, 1280 y 1920 px;
//  - juego-<id>-<ancho>.png: el panel de cada juego tras reproducir el estímulo, a 390, 768 y 1280 px;
//  - creditos-<ancho>.png: la página de créditos a 390 y 1280 px.
// La voz sintética se simula para que las capturas sean estables.
const path = require("path");
const fs = require("fs");
const { chromium } = require(path.join(process.argv[2], "node_modules", "playwright"));
const fase = process.argv[3] || "antes";
const OUT = path.join(process.argv[2], "recursos", "m09-trabajo", "capturas", fase);
const URL = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";
const GAMES = ["deteccion", "discriminacion", "identificacion", "reconocimiento", "comprension", "ling", "pares-minimos", "memoria-auditiva", "memory"];
const PAGE_WIDTHS = [320, 390, 768, 1024, 1280, 1920];
const GAME_WIDTHS = [390, 768, 1280];
const INIT = `speechSynthesis.speak = function(u){ setTimeout(() => { u.onstart && u.onstart(); u.dispatchEvent(new Event("start")); }, 20); setTimeout(() => { u.onend && u.onend(); u.dispatchEvent(new Event("end")); }, 200); };`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome", args: ["--autoplay-policy=no-user-gesture-required"] });
  const problemas = [];
  for (const width of PAGE_WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on("pageerror", (e) => problemas.push(`${width}: ${e.message}`));
    await page.addInitScript(INIT);
    await page.goto(URL, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "*{animation-play-state:paused!important;scroll-behavior:auto!important}" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) problemas.push(`${width}: desbordamiento horizontal de ${overflow}px`);
    await page.screenshot({ path: path.join(OUT, `pagina-${width}.png`), fullPage: true });
    await page.close();
  }
  for (const width of GAME_WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.addInitScript(INIT);
    await page.goto(URL, { waitUntil: "networkidle" });
    for (const g of GAMES) {
      await page.click(`.game-tab[data-game="${g}"]`);
      await page.waitForTimeout(200);
      if (g === "memory") {
        const cards = page.locator("[data-memory-card]");
        await cards.nth(0).click(); await page.waitForTimeout(300); await cards.nth(1).click(); await page.waitForTimeout(300);
      } else {
        await page.click("#game-actions [data-play]");
        await page.waitForFunction(() => /Puedes repetirlo|intentarlo de nuevo|No se pudo/.test(document.querySelector("#playback-status").textContent), null, { timeout: 30000 }).catch(() => {});
      }
      await page.waitForTimeout(400);
      // En las capturas por elemento, Playwright pinta los elementos fijos (enlace de salto y
      // cabecera) sobre el panel; en el navegador real no se ven. Se ocultan solo aquí.
      await page.addStyleTag({ content: ".skip-link,.site-header{visibility:hidden!important}" });
      await page.locator(".game-shell").screenshot({ path: path.join(OUT, `juego-${g}-${width}.png`) });
    }
    await page.close();
  }
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(URL + "creditos.html", { waitUntil: "networkidle" });
    await page.screenshot({ path: path.join(OUT, `creditos-${width}.png`), fullPage: true });
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify({ fase, carpeta: OUT, archivos: fs.readdirSync(OUT).length, problemas }, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
