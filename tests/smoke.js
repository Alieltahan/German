/* Smoke test: opens index.html in headless Chromium, renders every screen of every pack
   and plays one real quiz round by clicking. Run:  node tests/smoke.js
   Needs Playwright (npm i -D playwright). Exits with code 1 on any page error. */
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));

  const report = await page.evaluate(() => {
    const bad = [];
    let packs = 0;
    for (const L of KL.data.levels) {
      for (const p of L.packs) {
        try {
          KL.screens.levelMenu(L); KL.screens.packMenu(L, p);
          KL.screens.learn(L, p, 0); KL.screens.learn(L, p, p.w.length - 1);
          KL.screens.game(L, p);
          if (p.dialogs) KL.screens.talk(L, p);
          if (p.story) { KL.screens.readStory(L, p); KL.screens.storyQuiz(L, p); }
          if (p.w.length < 3) bad.push(p.id + ': fewer than 3 words');
          packs++;
        } catch (e) { bad.push(p.id + ': ' + e.message); }
      }
    }
    return { levels: KL.data.levels.length, packs, bad };
  });
  console.log(JSON.stringify(report));

  /* real click-through: map -> level 1 -> first pack -> quiz round */
  await page.evaluate(() => { KL.nav.go('home'); });
  await page.click('.level[data-n="1"]');
  await page.click('.pack');
  await page.click('#play');
  for (let i = 0; i < 6; i++) { await page.click('.opt'); await page.waitForTimeout(1800); }
  const done = await page.textContent('.res h1');
  console.log('round finished:', done.trim());

  /* parents' corner: empty state, weak words, practice round, reset */
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  await page.click('#parents');
  if (await page.$('#review')) errors.push('review button shown without any answers');
  await page.evaluate(() => {
    ['Hallo!', 'Super!', 'Danke!', 'Wirf!'].forEach((de) => {
      KL.core.store.recordWord(de, false);
      KL.core.store.recordWord(de, false);
    });
    KL.core.store.recordWord('Ja', true);
    KL.nav.go('parent');
  });
  const weakCount = (await page.$$('.line')).length;
  if (weakCount !== 4) errors.push('expected 4 weak words, got ' + weakCount);
  await page.click('#review');
  for (let i = 0; i < 4; i++) { await page.click('.opt'); await page.waitForTimeout(1800); }
  if (await page.$('#lrn')) errors.push('learn button should not show after a practice round');
  const stars = await page.evaluate(() => KL.core.store.totalStars());
  if (stars !== 0) errors.push('practice round must not award pack stars');
  await page.click('#mn');
  await page.click('#reset');
  await page.click('#yes');
  const left = await page.evaluate(() => Object.keys(KL.core.store.words()).length);
  if (left !== 0) errors.push('reset did not clear word stats');
  console.log('parents corner ok');

  await browser.close();
  if (errors.length || report.bad.length) { console.error(errors, report.bad); process.exit(1); }
})();
