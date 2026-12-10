// M-09.1 · Pruebas de la cabecera flotante (no se publica).
// Uso: node recursos/m09-trabajo/cabecera.cjs <ruta-proyecto> [carpeta-capturas]
// Con el servidor local en http://127.0.0.1:5173/ (o FUNCAUDIO_URL).
// Comprueba, a 320, 390, 768, 1024, 1280 y 1920 px:
//  - sin desbordamiento horizontal y la píldora dentro de la pantalla;
//  - en escritorio, enlaces y botón principal visibles; en estrecho, botón «Menú»;
//  - menú: aria-expanded, apertura, Escape devuelve el foco, Tab recorre los enlaces,
//    clic en enlace cierra, clic fuera cierra;
//  - sombra al desplazarse (is-scrolled) y aria-current de la sección visible;
//  - foco no tapado por la cabecera al tabular por toda la página (2.4.11) y
//    al pulsar «Empezar ejercicios» el título de juegos queda visible debajo de la cabecera.
const path = require("path");
const fs = require("fs");
const root = process.argv[2];
const OUT = process.argv[3];
const { chromium } = require(path.join(root, "node_modules", "playwright"));
const URL = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";
const WIDTHS = [320, 390, 768, 1024, 1280, 1920];

(async () => {
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  const res = { anchos: {}, problemas: [] };
  const fail = (m) => res.problemas.push(m);
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const errores = [];
    page.on("pageerror", (e) => errores.push(e.message));
    await page.goto(URL, { waitUntil: "networkidle" });
    const r = {};
    r.overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (r.overflow > 0) fail(`${width}: desbordamiento ${r.overflow}px`);
    const bar = await page.locator(".site-header-bar").boundingBox();
    r.pildora = { x: Math.round(bar.x), y: Math.round(bar.y), w: Math.round(bar.width), h: Math.round(bar.height) };
    if (bar.x < 0 || bar.x + bar.width > width) fail(`${width}: píldora fuera de la pantalla`);
    const toggleVisible = await page.locator(".menu-toggle").isVisible();
    r.modo = toggleVisible ? "menú" : "escritorio";
    if (OUT) await page.screenshot({ path: path.join(OUT, `cabecera-${width}.png`), clip: { x: 0, y: 0, width, height: 140 } });
    if (!toggleVisible) {
      const vis = await page.evaluate(() => [...document.querySelectorAll(".nav-list a, .nav-cta")].map((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && b.right <= innerWidth && getComputedStyle(a).visibility !== "hidden"; }));
      r.enlacesVisibles = vis.filter(Boolean).length;
      if (r.enlacesVisibles !== 5) fail(`${width}: enlaces visibles ${r.enlacesVisibles}/5`);
      // Ningún enlace se monta sobre otro ni sobre la marca
      r.solapes = await page.evaluate(() => { const els = [document.querySelector(".brand"), ...document.querySelectorAll(".nav-list a, .nav-cta")].map((e) => e.getBoundingClientRect()); let n = 0; for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) { const a = els[i], b = els[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) n++; } return n; });
      if (r.solapes) fail(`${width}: ${r.solapes} solapes en la cabecera`);
    } else {
      const t = page.locator(".menu-toggle");
      r.inicial = await t.getAttribute("aria-expanded");
      if (await page.locator(".nav-links").isVisible()) fail(`${width}: el menú está visible cerrado`);
      await t.focus();
      await page.keyboard.press("Enter");
      r.abierto = await t.getAttribute("aria-expanded");
      r.panelVisible = await page.locator(".nav-links").isVisible();
      const panel = await page.locator(".nav-links").boundingBox();
      if (panel.y + panel.height > 800 || panel.x < 0 || panel.x + panel.width > width) fail(`${width}: el panel no cabe`);
      await page.waitForTimeout(400);
      if (OUT) await page.screenshot({ path: path.join(OUT, `cabecera-menu-${width}.png`) });
      // Tab entra en los enlaces del panel
      await page.keyboard.press("Tab");
      r.focoTrasTab = await page.evaluate(() => document.activeElement.textContent.trim());
      const tamaños = await page.evaluate(() => [...document.querySelectorAll(".nav-links a")].map((a) => Math.round(a.getBoundingClientRect().height)));
      r.alturaEnlaces = Math.min(...tamaños);
      if (r.alturaEnlaces < 44) fail(`${width}: enlaces del menú de ${r.alturaEnlaces}px`);
      // Escape cierra y devuelve el foco
      await page.keyboard.press("Escape");
      r.trasEscape = { expanded: await t.getAttribute("aria-expanded"), foco: await page.evaluate(() => document.activeElement.className) };
      if (r.trasEscape.expanded !== "false" || r.trasEscape.foco !== "menu-toggle") fail(`${width}: Escape no cierra o no devuelve el foco`);
      // Clic en enlace cierra y navega
      await t.click();
      await page.click(".nav-links a[href='#islas']");
      await page.waitForTimeout(700);
      r.trasEnlace = await t.getAttribute("aria-expanded");
      if (r.trasEnlace !== "false") fail(`${width}: el enlace no cierra el menú`);
      // Clic fuera cierra
      await t.click();
      await page.mouse.click(width / 2, 700);
      r.trasClicFuera = await t.getAttribute("aria-expanded");
      if (r.trasClicFuera !== "false") fail(`${width}: el clic fuera no cierra el menú`);
      r.scrollBloqueado = await page.evaluate(() => document.documentElement.classList.contains("menu-open"));
      if (r.scrollBloqueado) fail(`${width}: queda la clase menu-open`);
      await page.evaluate(() => scrollTo(0, 0));
    }
    // Sombra al desplazarse
    await page.evaluate(() => scrollTo(0, 600));
    await page.waitForTimeout(150);
    r.sombra = await page.evaluate(() => document.querySelector(".site-header").classList.contains("is-scrolled"));
    if (!r.sombra) fail(`${width}: sin is-scrolled al desplazarse`);
    // «Empezar ejercicios» lleva a los juegos sin que la cabecera tape el título
    await page.evaluate(() => scrollTo(0, 0));
    if (r.modo === "menú") await page.click(".menu-toggle");
    await page.click(".nav-cta");
    await page.waitForTimeout(1200);
    r.juegos = await page.evaluate(() => { const h = document.querySelector("#juegos .section-heading").getBoundingClientRect(); const c = document.querySelector(".site-header-bar").getBoundingClientRect(); return { tituloTop: Math.round(h.top), cabeceraBottom: Math.round(c.bottom) }; });
    if (r.juegos.tituloTop < r.juegos.cabeceraBottom) fail(`${width}: la cabecera tapa el título de juegos`);
    await page.waitForTimeout(400);
    r.ariaCurrent = await page.evaluate(() => { const a = document.querySelector(".nav-list a[aria-current='true']"); return a ? a.getAttribute("href") : null; });
    if (r.ariaCurrent !== "#juegos") fail(`${width}: aria-current ${r.ariaCurrent}`);
    // Foco no tapado: tabular por toda la página
    // Desplazamiento instantáneo para medir la posición final del elemento enfocado
    await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
    await page.evaluate(() => { scrollTo(0, 0); document.activeElement && document.activeElement.blur(); });
    let tapados = 0, total = 0;
    for (let i = 0; i < 160; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(30);
      const o = await page.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        // La cabecera y el enlace de salto (fijo, por encima de la cabecera) no cuentan
        if (e.closest(".site-header") || e.classList.contains("skip-link")) return { skip: true };
        const b = e.getBoundingClientRect(); const c = document.querySelector(".site-header-bar").getBoundingClientRect();
        // 2.4.11: tapado si queda entero dentro de la franja de la cabecera
        const dentro = b.top >= c.top - 1 && b.bottom <= c.bottom + 1 && b.left < c.right && b.right > c.left;
        return { tapado: dentro, txt: (e.textContent || e.id || e.tagName).trim().slice(0, 30) };
      });
      if (!o || o.skip) continue;
      total++;
      if (o.tapado) { tapados++; if (tapados < 4) fail(`${width}: foco tapado en «${o.txt}»`); }
    }
    r.foco = { recorridos: total, tapados };
    r.errores = errores;
    if (errores.length) fail(`${width}: errores JS ${errores.join(" | ")}`);
    res.anchos[width] = r;
    await page.close();
  }
  // Movimiento reducido: sin animación del panel
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, reducedMotion: "reduce" });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.click(".menu-toggle");
  res.reducido = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && (a.effect.getComputedTiming().duration || 0) > 1).length);
  await page.close();
  // Sin JavaScript: la navegación sigue accesible
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
  const p2 = await ctx.newPage();
  await p2.goto(URL, { waitUntil: "load" });
  res.sinJS = { enlacesVisibles: await p2.locator(".nav-list a:visible, .nav-cta:visible").count(), botonMenu: await p2.locator(".menu-toggle").isVisible(), overflow: await p2.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth) };
  if (OUT) await p2.screenshot({ path: path.join(OUT, "cabecera-sinjs-390.png"), clip: { x: 0, y: 0, width: 390, height: 300 } });
  if (res.sinJS.enlacesVisibles !== 5 || res.sinJS.botonMenu) fail("sin JS: navegación incompleta");
  await browser.close();
  console.log(JSON.stringify(res, null, 1));
})();
