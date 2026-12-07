// M-09 · Comprobaciones preventivas de accesibilidad (no es la auditoría formal WCAG 2.2 AA).
// Uso: node recursos/m09-trabajo/accesibilidad.cjs <ruta-proyecto>
// Con el servidor local en http://127.0.0.1:5173/.
// - axe-core (etiquetas wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) en la portada y en
//   los nueve juegos tras reproducir el estímulo, a 1280 y 390 px, y en creditos.html;
// - HTML_CodeSniffer (WCAG2AA, solo errores) en las mismas vistas;
// - comprobaciones propias: tamaño de objetivo >= 24 px (2.5.8), foco visible al tabular,
//   foco no tapado por la cabecera fija (2.4.11), reflow a 320 px y texto al 200 %.
const path = require("path");
const fs = require("fs");
const root = process.argv[2];
const { chromium } = require(path.join(root, "node_modules", "playwright"));
const { AxeBuilder } = require(path.join(root, "node_modules", "@axe-core", "playwright"));
const HTMLCS = fs.readFileSync(path.join(root, "node_modules", "html_codesniffer", "build", "HTMLCS.js"), "utf8");
const URL = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";
const GAMES = ["deteccion", "discriminacion", "identificacion", "reconocimiento", "comprension", "ling", "pares-minimos", "memoria-auditiva", "memory"];
const INIT = `speechSynthesis.speak = function(u){ setTimeout(() => { u.onstart && u.onstart(); u.dispatchEvent(new Event("start")); }, 20); setTimeout(() => { u.onend && u.onend(); u.dispatchEvent(new Event("end")); }, 150); };`;

async function axe(page, vista, out) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  for (const v of r.violations) out.push({ vista, regla: v.id, impacto: v.impact, nodos: v.nodes.slice(0, 4).map((n) => n.target.join(" ")) });
  return r.incomplete.length;
}

async function htmlcs(page, vista, out) {
  await page.addScriptTag({ content: HTMLCS });
  // HTMLCS 2.5.1 falla con campos <input> sin atributo type; se anota como fallo de la herramienta.
  const msgs = await page.evaluate(() => new Promise((res) => {
    window.HTMLCS.process("WCAG2AA", document, () => {
      res(window.HTMLCS.getMessages().filter((m) => m.type === 1).map((m) => ({ code: m.code, msg: m.msg.slice(0, 140), el: (m.element.outerHTML || "").slice(0, 120) })));
    });
  })).catch((e) => [{ code: "FALLO-HTMLCS", msg: e.message.split(/\r?\n/)[0], el: "" }]);
  for (const m of msgs) out.push({ vista, ...m });
}

async function targets(page, vista, out) {
  const small = await page.evaluate(() => [...document.querySelectorAll("a[href], button, select, input, textarea, [tabindex='0']")]
    .filter((e) => e.offsetParent !== null && !e.closest(".honeypot"))
    .map((e) => { const r = e.getBoundingClientRect(); return { e, w: r.width, h: r.height }; })
    // Los enlaces dentro de un párrafo están exentos (2.5.8, excepción «en línea»).
    .filter(({ e, w, h }) => (w < 24 || h < 24) && !(e.tagName === "A" && e.closest("p, li, td")))
    .map(({ e, w, h }) => `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}.${[...e.classList].join(".")} ${Math.round(w)}x${Math.round(h)}`));
  for (const s of small) out.push({ vista, objetivo: s });
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const axeOut = [], csOut = [], small = [], foco = [];
  let incompletos = 0;
  for (const width of [1280, 390]) {
    const page = await (await browser.newContext({ viewport: { width, height: 900 } })).newPage();
    await page.addInitScript(INIT);
    await page.goto(URL, { waitUntil: "networkidle" });
    incompletos += await axe(page, `portada-${width}`, axeOut);
    await targets(page, `portada-${width}`, small);
    for (const g of GAMES) {
      await page.click(`.game-tab[data-game="${g}"]`);
      await page.waitForTimeout(150);
      if (g === "memory") {
        await page.locator("[data-memory-card]").nth(0).click(); await page.waitForTimeout(200);
      } else {
        await page.click("#game-actions [data-play]");
        await page.waitForFunction(() => /Puedes repetirlo|intentarlo de nuevo|No se pudo/.test(document.querySelector("#playback-status").textContent), null, { timeout: 20000 }).catch(() => {});
      }
      await page.waitForTimeout(200);
      incompletos += await axe(page, `${g}-${width}`, axeOut);
      await targets(page, `${g}-${width}`, small);
    }
    await htmlcs(page, `portada+memory-${width}`, csOut);

    // Foco: recorre la página con el tabulador y comprueba que cada elemento enfocado
    // tiene contorno visible y no queda bajo la cabecera fija.
    await page.goto(URL, { waitUntil: "networkidle" });
    for (let i = 0; i < 70; i++) {
      await page.keyboard.press("Tab");
      const f = await page.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
        const header = document.querySelector(".site-header"); const hs = getComputedStyle(header);
        const hb = hs.position === "sticky" || hs.position === "fixed" ? header.getBoundingClientRect().bottom : 0;
        const tapado = e.closest(".site-header") || e.classList.contains("skip-link") ? false : r.bottom <= hb + 2;
        const visible = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2;
        return { el: `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""} ${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30)}`, visible, tapado };
      });
      if (f && (!f.visible || f.tapado)) foco.push({ width, ...f });
    }
    await page.close();
  }
  // Créditos
  const cp = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await cp.goto(URL + "creditos.html", { waitUntil: "networkidle" });
  incompletos += await axe(cp, "creditos", axeOut);
  await htmlcs(cp, "creditos", csOut);
  await cp.close();

  // Reflow a 320 px y texto al 200 %
  const rp = await browser.newPage({ viewport: { width: 320, height: 640 } });
  await rp.goto(URL, { waitUntil: "networkidle" });
  const reflow320 = await rp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await rp.addStyleTag({ content: "html{font-size:200%!important}" });
  await rp.setViewportSize({ width: 640, height: 900 });
  const texto200 = await rp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await rp.close();

  // Movimiento reducido: no debe quedar ninguna animación en marcha
  const mp = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await mp.goto(URL, { waitUntil: "networkidle" });
  const animaciones = await mp.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
  await mp.close();

  await browser.close();
  console.log(JSON.stringify({ axe: { violaciones: axeOut, revisionManual: incompletos }, htmlcs: csOut, objetivosPequenos: [...new Set(small.map((s) => s.objetivo))], foco, reflow320, texto200, animacionesConMovimientoReducido: animaciones }, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
