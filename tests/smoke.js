/* Smoke test: opens index.html in headless Chromium, renders every screen of every pack
   and plays one real quiz round by clicking. Run:  node tests/smoke.js
   Needs Playwright (npm i -D playwright). Exits with code 1 on any page error. */
const fs = require('fs');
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
          if (!p.story) p.w.forEach((w) => { if (!w.ph || !w.en || !w.emoji) bad.push(p.id + ': incomplete card ' + w.de); });
          (p.dialogs || []).forEach((d) => {
            const all = [d.ans, ...d.bad];
            if (d.bad.length !== 2 || new Set(all).size !== 3) bad.push(p.id + ': dialogue options ' + d.ctx);
          });
          packs++;
        } catch (e) { bad.push(p.id + ': ' + e.message); }
      }
    }
    const ids = KL.data.allPacks.map((p) => p.id);
    if (new Set(ids).size !== ids.length) bad.push('duplicate pack ids');
    const seen = {};
    KL.data.allPacks.forEach((p) => { if (!p.story) p.w.forEach((w) => { (seen[w.de] = seen[w.de] || []).push(p.id); }); });
    Object.entries(seen).forEach(([de, packsWith]) => { if (packsWith.length > 1) bad.push('word in several packs: ' + de + ' ' + packsWith); });
    return { levels: KL.data.levels.length, packs, bad };
  });
  console.log(JSON.stringify(report));

  /* every drawn picture used by a word exists and really loads on a flashcard */
  const imgWords = await page.evaluate(() => KL.data.allPacks.flatMap((p) => p.w
    .map((w, i) => ({ pack: p.id, i, img: w.img })).filter((x) => x.img)));
  for (const x of imgWords) {
    if (!fs.existsSync(path.resolve(__dirname, '..', 'assets', 'img', x.img))) errors.push('missing file ' + x.img);
    await page.evaluate((x) => {
      const p = KL.data.findPack(x.pack);
      KL.screens.learn(KL.data.levels[0], p, x.i);
    }, x);
    await page.waitForSelector('.fc .pic');
    const ok = await page.$eval('.fc .pic', (img) => img.complete && img.naturalWidth > 0);
    if (!ok) errors.push('picture did not load: ' + x.img);
  }
  console.log('pictures ok:', imgWords.length);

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

  /* printable sticker chart: one row per pack, three circles each, one badge box per level */
  await page.evaluate(() => { KL.core.store.award('greet', 3); });
  await page.goto('file://' + path.resolve(__dirname, '..', 'stickers.html'));
  const chart = await page.evaluate(() => ({
    rows: document.querySelectorAll('.row-pack').length,
    dots: document.querySelectorAll('.dot').length,
    won: document.querySelectorAll('.dot.won').length,
    badges: document.querySelectorAll('.badge-box').length,
    packs: KL.data.allPacks.length
  }));
  if (chart.rows !== chart.packs || chart.dots !== chart.packs * 3 || chart.badges !== 5 || chart.won !== 3) {
    errors.push('sticker chart wrong: ' + JSON.stringify(chart));
  }
  console.log('sticker chart ok', JSON.stringify(chart));

  await browser.close();
  if (errors.length || report.bad.length) { console.error(errors, report.bad); process.exit(1); }
})();
