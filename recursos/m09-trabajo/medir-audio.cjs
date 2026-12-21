const { chromium, firefox } = require("playwright");
const target = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";

(async () => {
  const browser = process.env.CHANNEL === "firefox"
    ? await firefox.launch()
    : await chromium.launch({ channel: process.env.CHANNEL || "chrome" });
  try {
    for (const wait of [false, true]) {
      const results = [];
      for (let run = 0; run < 3; run++) {
        const context = await browser.newContext();
        try {
          const page = await context.newPage();
          await page.addInitScript(() => {
            window.measure = {};
            const start = AudioBufferSourceNode.prototype.start;
            AudioBufferSourceNode.prototype.start = function (...args) {
              if (this.context instanceof AudioContext && window.measure.click) {
                window.measure.source = performance.now();
              }
              return start.apply(this, args);
            };
            window.addEventListener("click", event => {
              if (event.target.closest("[data-play]")) window.measure.click = performance.now();
            }, true);
          });
          await page.goto(target);
          await page.locator('.game-tab[data-game="reconocimiento"]').click();
          if (wait) {
            const status = await page.locator("#asset-ready").count();
            if (status) await page.waitForFunction(() => document.querySelector("#asset-ready").dataset.ready === "true");
            else await page.waitForTimeout(1000);
          }
          await page.locator("[data-play]").click();
          await page.waitForFunction(() => window.measure.source);
          results.push(await page.evaluate(() => ({
            firstStartMs: Math.round(measure.source - measure.click),
            preparedMs: Number(document.querySelector("#asset-ready")?.dataset.elapsed) || null
          })));
        } finally {
          await context.close();
        }
      }
      console.log(JSON.stringify({ wait, results }));
    }
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
