// Uso: node juegos.cjs <ruta-proyecto> <modo>
// modo: "online" (normal), "offline" (sin internet: navigator.onLine=false y solo 127.0.0.1),
//       "fallo" (sin internet y además los sonidos locales fallan).
const path = require("path");
const { chromium } = require(path.join(process.argv[2], "node_modules", "playwright"));
const modo = process.argv[3] || "online";
const URL = process.env.URL_BASE || "http://127.0.0.1:5173/"; // URL_BASE permite probar la preview de Netlify
const GAMES = ["deteccion", "discriminacion", "identificacion", "reconocimiento", "comprension", "ling", "pares-minimos", "memoria-auditiva", "memory"];

const INIT = `
window.__log = [];
const O = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function(...a){ __log.push("osc"); return O.apply(this,a); };
const B = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function(...a){ __log.push("buffer:" + (this.buffer ? this.buffer.duration.toFixed(1) : "?")); return B.apply(this,a); };
const X = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function(m,u,...r){ __log.push("xhr:" + u); return X.call(this,m,u,...r); };
speechSynthesis.speak = function(u){ __log.push("voz:" + u.text); setTimeout(() => { u.onstart && u.onstart(); u.dispatchEvent(new Event("start")); }, 20); setTimeout(() => { u.onend && u.onend(); u.dispatchEvent(new Event("end")); }, 300); };
${modo !== "online" ? `Object.defineProperty(Navigator.prototype, "onLine", { get: () => false });` : ""}
`;

(async () => {
  const browser = await chromium.launch({ channel: "chrome", args: ["--autoplay-policy=no-user-gesture-required"] });
  const page = await browser.newPage();
  const errores = [], externas = [], fallidas = [];
  let bloquearSonidos = true;
  page.on("pageerror", (e) => errores.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errores.push("console: " + m.text()); });
  await page.addInitScript(INIT);
  await page.route("**/*", (route) => {
    const u = route.request().url();
    if (!u.startsWith(URL)) { externas.push(u); return modo === "online" ? route.continue() : route.abort("internetdisconnected"); }
    if (modo === "fallo" && bloquearSonidos && /\/sounds\//.test(u)) { fallidas.push(u); return route.abort("failed"); }
    return route.continue();
  });
  await page.goto(URL, { waitUntil: "load" });
  const resultados = {};

  for (const g of GAMES) {
    await page.click(`.game-tab[data-game="${g}"]`);
    await page.waitForTimeout(250);
    await page.evaluate(() => { window.__log.length = 0; });
    const r = {};
    if (g === "memory") {
      const cards = page.locator("[data-memory-card]");
      await cards.nth(0).click(); await page.waitForTimeout(400); await cards.nth(1).click(); await page.waitForTimeout(1800);
      r.marcador = await page.locator("#memory-game-score").textContent();
    } else {
      // En Memoria auditiva se usa el modo de sonidos para probar los archivos locales.
      if (g === "memoria-auditiva") {
        const sel = page.locator("[data-memory-mode]");
        if (await sel.count()) { await sel.selectOption("sounds").catch(() => {}); await page.waitForTimeout(250); await page.evaluate(() => { window.__log.length = 0; }); }
      }
      await page.click("#game-actions [data-play]");
      const answerSel = { identificacion: "[data-sequence-answer]", comprension: "[data-sequence-answer]", "memoria-auditiva": "[data-memory-answer]", ling: "#game-stage [data-answer]", "pares-minimos": "#game-stage [data-answer]" }[g] || "#game-actions [data-answer]";
      const listo = await page.waitForFunction((s) => {
        const st = document.querySelector("#playback-status").textContent;
        return /Puedes repetirlo|intentarlo de nuevo|No se pudo/.test(st);
      }, answerSel, { timeout: 30000 }).then(() => true).catch(() => false);
      r.estadoAudio = await page.locator("#playback-status").textContent();
      r.feedbackTrasAudio = await page.locator("#feedback").textContent();
      r.respuestasHabilitadas = await page.locator(answerSel).evaluateAll((els) => els.filter((e) => !e.disabled && e.getAttribute("aria-disabled") !== "true").length);
      if (listo && /Puedes repetirlo/.test(r.estadoAudio)) {
        for (let i = 0; i < 6; i++) {
          const fb = await page.locator("#feedback").textContent();
          if (i > 0 && fb && !/Ahora selecciona|Reproduciendo/.test(fb)) break;
          const el = page.locator(answerSel).first();
          await el.click({ timeout: 2000 }).catch(() => {});
          await page.waitForTimeout(150);
          if (g === "memoria-auditiva") {
            const conf = page.locator("[data-memory-confirm]");
            if (await conf.isEnabled().catch(() => false)) { await conf.click(); await page.waitForTimeout(200); break; }
          }
        }
        r.feedbackRespuesta = await page.locator("#feedback").textContent();
      }
    }
    await page.waitForTimeout(300);
    r.visuales = await page.evaluate(() => {
      const scope = [document.querySelector("#game-stage"), document.querySelector("#game-actions")].filter(Boolean);
      const imgs = scope.flatMap((s) => [...s.querySelectorAll("img.stimulus-image")]);
      const emojis = scope.flatMap((s) => [...s.querySelectorAll(".target-symbol, .minimal-pair-symbol, .auditory-memory-symbol, .ling-symbol, .memory-card-symbol")]).filter((e) => !e.querySelector("img"));
      return { imagenes: imgs.length, rotas: imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute("src")), conEmoji: emojis.length, altNoVacio: imgs.filter((i) => i.getAttribute("alt") !== "").length };
    });
    r.audio = await page.evaluate(() => {
      const l = window.__log; const c = (p) => l.filter((x) => x.startsWith(p)).length;
      return { osciladores: c("osc"), buffers: l.filter((x) => x.startsWith("buffer")), voz: c("voz"), xhr: l.filter((x) => x.startsWith("xhr")) };
    });
    resultados[g] = r;
  }
  let recuperacion = null;
  if (modo === "fallo") {
    // El archivo vuelve a estar disponible: al pulsar de nuevo, se reproduce el sonido real.
    bloquearSonidos = false;
    await page.click(`.game-tab[data-game="reconocimiento"]`);
    await page.waitForTimeout(250);
    await page.evaluate(() => { window.__log.length = 0; });
    await page.click("#game-actions [data-play]");
    await page.waitForFunction(() => /Puedes repetirlo|intentarlo de nuevo/.test(document.querySelector("#playback-status").textContent), null, { timeout: 30000 });
    recuperacion = { estado: await page.locator("#playback-status").textContent(), log: await page.evaluate(() => window.__log) };
  }
  await page.waitForTimeout(2500);
  console.log(JSON.stringify({ modo, onLine: await page.evaluate(() => navigator.onLine), resultados, recuperacion, errores, peticionesExternas: [...new Set(externas)], sonidosForzadosAFallar: fallidas.length }, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
