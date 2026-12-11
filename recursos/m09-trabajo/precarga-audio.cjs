const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const url = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const requests = new Map();
    let corrupt = true;
    await page.route("**/sounds/**", async route => {
      const path = new URL(route.request().url()).pathname;
      requests.set(path, (requests.get(path) || 0) + 1);
      if (path.endsWith("dog-bark.mp3") && corrupt) {
        await route.fulfill({ contentType: "audio/mpeg", body: "corrupt" });
        return;
      }
      await new Promise(resolve => setTimeout(resolve, 120));
      await route.continue();
    });
    await page.goto(url);
    assert.equal(await page.evaluate(() => audioContext), null);
    await page.waitForFunction(() => document.querySelector("#asset-ready").dataset.ready === "false");
    assert.equal(requests.size, 12);
    assert.ok([...requests.values()].every(count => count === 1));
    await page.locator('.game-tab[data-game="reconocimiento"]').click();
    await page.evaluate(() => { currentAnswer = "dog"; });
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => !isStimulusPlaying);
    assert.equal(await page.evaluate(() => canAnswer()), false);
    corrupt = false;
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => canAnswer());
    const afterRetry = requests.get("/sounds/dog-bark.mp3");
    assert.equal(afterRetry, 3);
    await context.setOffline(true);
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => canAnswer());
    assert.equal(requests.get("/sounds/dog-bark.mp3"), afterRetry);

    await page.locator('.game-tab[data-game="memoria-auditiva"]').click();
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => canAnswer());
    await context.setOffline(false);
    await page.reload();
    await page.waitForFunction(() => document.querySelector("#asset-ready").dataset.ready === "true");
    const decoded = await page.evaluate(async () => {
      const buffers = await Promise.all(Object.values(soundCache));
      return buffers.reduce((sum, buffer) => sum + buffer.length * buffer.numberOfChannels * 4, 0);
    });
    console.log(JSON.stringify({ cachedFiles: requests.size, decodedBytes: decoded }));

    await page.evaluate(() => {
      const names = ["Helena", "Laura", "Pablo"];
      window.fakeVoices = names.map(name => ({
        voiceURI: name, name, lang: "es-ES", localService: true
      }));
      speechSynthesis.getVoices = () => window.fakeVoices;
      Object.defineProperty(SpeechSynthesisUtterance.prototype, "voice", {
        set(voice) { window.testSpokenVoice = voice.name; }
      });
      speechSynthesis.speak = utterance => queueMicrotask(() => utterance.dispatchEvent(new Event("end")));
      speechSynthesis.dispatchEvent(new Event("voiceschanged"));
    });
    await page.locator('.audio-setup summary').click();
    for (const voice of ["Helena", "Laura", "Pablo"]) {
      await page.locator("#spanish-voice").selectOption(voice);
      await page.locator("#test-voice").click();
      assert.equal(await page.evaluate(() => window.testSpokenVoice), voice);
    }
    await page.evaluate(() => {
      window.fakeVoices = window.fakeVoices.filter(voice => voice.name !== "Pablo");
      speechSynthesis.dispatchEvent(new Event("voiceschanged"));
    });
    assert.equal(await page.locator("#spanish-voice").inputValue(), "Pablo");
    assert.match(await page.locator("#voice-catalog").textContent(), /Pablo/);
    await page.evaluate(() => { window.testSpokenVoice = null; });
    await page.locator("#test-voice").click();
    assert.equal(await page.evaluate(() => window.testSpokenVoice), null);
    assert.match(await page.locator("#voice-ready").textContent(), /ya no está disponible/);
    console.log("Precarga lenta simulada, decodificación fallida y recuperación, uso sin red, recarga y cambio de voz verificados.");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
