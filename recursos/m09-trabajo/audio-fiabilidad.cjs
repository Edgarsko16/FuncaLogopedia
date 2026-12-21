const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    await page.addInitScript(() => {
      window.testVoices = [];
      window.voiceFails = false;
      speechSynthesis.getVoices = () => window.testVoices;
      speechSynthesis.speak = utterance => queueMicrotask(() => {
        utterance.dispatchEvent(window.voiceFails
          ? new SpeechSynthesisErrorEvent("error", { error: "audio-hardware" })
          : new Event("end"));
      });
    });
    await page.goto(process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/");
    assert.equal(await page.evaluate(() => audioContext), null);
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => hasPlayedStimulus && audioContext.state === "running");
    await page.evaluate(async () => {
      await audioContext.suspend();
      window.resumeOriginal = audioContext.resume.bind(audioContext);
      audioContext.resume = () => Promise.reject(new Error("Fallo simulado"));
    });
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => !isStimulusPlaying);
    assert.equal(await page.evaluate(() => canAnswer()), false);
    await page.evaluate(() => { audioContext.resume = window.resumeOriginal; });
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => hasPlayedStimulus);
    assert.equal(await page.evaluate(() => canAnswer()), true);
    await page.locator("[data-play]").click();
    await page.evaluate(() => audioContext.suspend());
    await page.waitForFunction(() => !isStimulusPlaying);
    assert.equal(await page.evaluate(() => canAnswer()), false);
    await page.evaluate(() => audioContext.close());
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => hasPlayedStimulus && audioContext.state === "running");
    await page.locator("#noise-level").selectOption({ index: 1 });
    await page.evaluate(() => { getNoiseBuffer = () => Promise.reject(new Error("Fallo de ruido simulado")); });
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => !isStimulusPlaying);
    assert.equal(await page.evaluate(() => canAnswer()), false);
    assert.match(await page.locator("#feedback").textContent(), /ruido de fondo/);
    await page.locator("#noise-level").selectOption({ index: 0 });
    await page.locator("[data-play]").click();
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, value: true });
      document.dispatchEvent(new Event("visibilitychange"));
      delete document.hidden;
    });
    await page.waitForFunction(() => !isStimulusPlaying);
    assert.equal(await page.evaluate(() => canAnswer()), false);
    await page.locator("[data-play]").click();
    await page.waitForFunction(() => hasPlayedStimulus);
    await page.evaluate(() => {
      playCurrentStimulus(gameActions.querySelector("[data-play]"));
      setGame("discriminacion");
    });
    assert.equal(await page.evaluate(() => isStimulusPlaying || hasPlayedStimulus), false);
    await page.locator("[data-play]").click();
    await page.locator("#reset-game").click();
    assert.equal(await page.evaluate(() => isStimulusPlaying || hasPlayedStimulus), false);
    assert.equal(await page.locator("#spanish-voice option").count(), 1);
    await page.evaluate(() => {
      window.testVoices = [{ voiceURI: "local", name: "Voz de prueba", lang: "es-ES", localService: true }];
      speechSynthesis.dispatchEvent(new Event("voiceschanged"));
    });
    assert.equal(await page.locator("#spanish-voice option").count(), 2);
    await page.evaluate(() => {
      window.testVoices = [];
      speechSynthesis.dispatchEvent(new Event("voiceschanged"));
    });
    await page.locator('.game-tab[data-game="memory"]').click();
    await page.locator("[data-memory-game-mode]").selectOption("listening");
    await page.evaluate(() => { window.voiceFails = true; });
    const cards = page.locator("[data-memory-card]");
    await cards.nth(0).click();
    await page.locator("#retry-memory-voice").waitFor();
    await cards.nth(1).click();
    assert.deepEqual(await page.evaluate(() => [memoryGameState.moves, memoryGameState.flipped.length, pendingListeningCard.index]), [0, 0, 0]);
    await page.evaluate(() => { window.voiceFails = false; });
    await page.locator("#retry-memory-voice").click();
    await page.waitForFunction(() => memoryGameState.flipped.length === 1);
    assert.deepEqual(await page.evaluate(() => [memoryGameState.moves, ...memoryGameState.flipped]), [0, 0]);
    await cards.nth(1).click();
    await page.waitForFunction(() => memoryGameState.moves === 1);
    assert.equal(await page.evaluate(() => pendingListeningCard), null);
    console.log("Primera reproducción real en Web Audio; suspensión, recuperación, catálogo de voces y reintento de Memory verificados. El habla fue simulada.");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
