const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const url = process.env.FUNCAUDIO_URL || "http://127.0.0.1:5173/";

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    await page.goto(url);
    await page.clock.install({ time: 0 });
    await page.clock.pauseAt(10000);
    const feedback = page.locator("#feedback");
    const next = page.locator("#next-exercise");
    const hide = page.locator("#hide-memory-cards");
    const answerLing = () => page.evaluate(() => {
      hasPlayedStimulus = true;
      updateGameControls();
      const answer = gameStage.querySelector(`[data-answer="${currentAnswer}"]`);
      answer.focus();
      answer.click();
      checkAnswer(currentAnswer);
      return [lingState.correct, lingState.attempts];
    });
    await page.locator('.game-tab[data-game="ling"]').click();
    assert.equal(await page.locator("#advance-delay").inputValue(), "manual");
    assert.deepEqual(await answerLing(), [1, 1]);
    assert.equal(await next.isVisible(), true);
    assert.equal(await next.evaluate(e => e === document.activeElement), true);
    await page.clock.runFor(12000);
    assert.match(await feedback.textContent(), /Correcto/);
    await next.press("Enter");
    assert.equal(await feedback.textContent(), "");
    assert.equal(await page.locator("[data-play]").evaluate(e => e === document.activeElement), true);
    for (const [index, delay] of [2200, 5000, 10000].entries()) {
      await page.locator("#advance-delay").selectOption(String(delay));
      assert.deepEqual(await answerLing(), [index + 2, index + 2]);
      await page.clock.runFor(delay - 1);
      assert.match(await feedback.textContent(), /Correcto/);
      await page.clock.runFor(1);
      assert.equal(await feedback.textContent(), "");
    }
    await page.locator("#advance-delay").selectOption("2200");
    await answerLing();
    await page.clock.runFor(1000);
    await page.locator("#advance-delay").selectOption("5000");
    await page.clock.runFor(4999);
    assert.match(await feedback.textContent(), /Correcto/);
    await page.clock.runFor(1);
    assert.equal(await feedback.textContent(), "");
    await answerLing();
    await page.locator("#reset-game").click();
    const resetVersion = await page.evaluate(() => renderVersion);
    await page.clock.runFor(6000);
    assert.equal(await page.evaluate(() => renderVersion), resetVersion);
    assert.match(await page.locator("#ling-score").textContent(), /Aciertos: 0/);
    await answerLing();
    await page.locator('.game-tab[data-game="memory"]').click();
    await page.clock.runFor(11000);
    assert.equal(await page.locator("#memory-game-score").isVisible(), true);
    await page.locator('.game-tab[data-game="comprension"]').click();
    assert.deepEqual(await page.evaluate(() => {
      exerciseLevels.comprension = 4;
      renderGame();
      hasPlayedStimulus = true;
      currentSequence = [...currentAnswer];
      checkSequenceAnswer();
      checkSequenceAnswer();
      return [currentTaskLevel, exerciseLevels.comprension];
    }), [4, 5]);
    await page.clock.runFor(10000);
    assert.equal(await page.locator('[data-exercise-level="comprension"]').inputValue(), "5");
    await page.evaluate(() => {
      hasPlayedStimulus = true;
      currentSequence = [...currentAnswer];
      checkSequenceAnswer();
    });
    await page.locator('[data-exercise-level="comprension"]').selectOption("2");
    const levelVersion = await page.evaluate(() => renderVersion);
    await page.clock.runFor(11000);
    assert.equal(await page.evaluate(() => renderVersion), levelVersion);
    assert.equal(await page.locator('[data-exercise-level="comprension"]').inputValue(), "2");
    await page.locator('.game-tab[data-game="memory"]').click();
    const flipMismatch = async (mode, delay) => {
      await page.evaluate(mode => {
        memoryGameState.mode = mode;
        memoryGameState.speakOnFlip = false;
        renderGame();
        const second = memoryGameState.cards.findIndex(card => card.word !== memoryGameState.cards[0].word);
        // El arnés de plazos parte de pistas ya validadas en modo escucha.
        // La reproducción y el reintento de esa modalidad tienen su propia batería.
        revealMemoryCard(0);
        revealMemoryCard(second);
        flipMemoryCard(memoryGameState.cards.findIndex((_, i) => i !== 0 && i !== second));
      }, mode);
      const cards = page.locator(".memory-card.is-flipped");
      assert.equal(await cards.count(), 2);
      assert.match(await page.locator("#memory-game-score").textContent(), /Movimientos: 1/);
      if (delay === "manual") {
        await page.clock.runFor(12000);
        assert.equal(await cards.count(), 2);
        await hide.press("Enter");
        assert.equal(await page.locator(":focus").getAttribute("class"), "memory-card");
      } else {
        await page.clock.runFor(delay - 1);
        assert.equal(await cards.count(), 2);
        await page.clock.runFor(1);
      }
      assert.equal(await cards.count(), 0);
      assert.match(await feedback.textContent(), /No son pareja/);
    };
    await flipMismatch("image-word", 1400);
    await flipMismatch("listening", 2000);
    for (const delay of [3000, 5000, 10000, "manual"]) {
      await page.locator("#memory-exposure").selectOption(String(delay));
      await flipMismatch("image-word", delay);
    }
    await page.evaluate(() => {
      renderGame();
      flipMemoryCard(0);
      flipMemoryCard(memoryGameState.cards.findIndex((card, i) => i > 0 && card.word === memoryGameState.cards[0].word));
    });
    assert.equal(await page.locator(".memory-card.is-matched").count(), 2);
    assert.match(await page.locator("#memory-game-score").textContent(), /Parejas: 1\/3 · Movimientos: 1/);
    assert.equal(await hide.isVisible(), false);
    await page.reload();
    const games = await page.locator(".game-tab").evaluateAll(es => es.map(e => e.dataset.game));
    for (const width of [320, 390, 768, 1024, 1280, 1920]) {
      for (const forcedColors of ["none", "active"]) {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ forcedColors, reducedMotion: "reduce" });
        await page.goto(url);
        await page.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
        for (const game of games) {
          await page.locator(`.game-tab[data-game="${game}"]`).click();
          const overflow = await page.locator(".game-shell").evaluate(shell => {
            return [...shell.querySelectorAll("button,select")].filter(e => e.getClientRects().length)
              .filter(e => { const r = e.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1; })
              .map(e => e.textContent.trim().slice(0, 40));
          });
          assert.deepEqual(overflow, [], `${game}, ${width}px, forced-colors ${forcedColors}`);
          const outside = await page.evaluate(() => {
            if (document.documentElement.scrollWidth <= innerWidth) return [];
            return [...document.querySelectorAll("body *")]
              .filter(e => e.getBoundingClientRect().right > innerWidth + 1)
              .slice(0, 10).map(e => e.id || e.getAttribute("class") || e.tagName);
          });
          assert.deepEqual(outside, [], `${game}, ${width}px`);
        }
      }
    }
    await page.locator('.phase[data-game="comprension"]').press("Enter");
    assert.equal(await page.locator(":focus").getAttribute("id"), "game-title");
    console.log("Temporizadores, puntuación, bloqueo de cartas, foco y espaciado: correctos.");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
