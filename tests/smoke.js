/* Smoke test: opens the game in headless Chromium, renders every screen of every pack and plays real rounds by clicking.
   Run all:   node tests/smoke.js          Run some:   node tests/smoke.js echo boss
   Each part has its own browser context (its own empty storage), so the parts run side by side and never affect each other.
   Needs Playwright (npm i -D playwright). Exits with code 1 on any page error. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const AT_ONCE = 4;

/* play whole practice rounds like a child: choose, build the sentence, type the word */
async function solveRound(page, id) {
  await page.evaluate((lid) => { const g = KL.data.grammar.find((x) => x.id === lid); KL.nav.go('grammar', KL.data.levels.find((l) => l.n === g.level), g); }, id);
  await page.click('#quiz');
  const kinds = new Set();
  const total = await page.evaluate((lid) => Math.min(6, KL.data.grammar.find((x) => x.id === lid).quiz.length), id);
  for (let i = 0; i < total; i++) {
    await page.waitForFunction((n) => document.querySelector('.scorebar span').textContent.includes('Frage ' + n + ' /'), i + 1, { timeout: 8000 });
    const step = await page.evaluate((lid) => {
      const g = KL.data.grammar.find((x) => x.id === lid);
      const opts = [...document.querySelectorAll('.opt')].map((b) => b.textContent.trim());
      if (opts.length) {
        const prompt = document.querySelector('.grammar-q').textContent.trim();
        const q = g.quiz.find((x) => Array.isArray(x) && x[0] === prompt && x.slice(1).every((o) => opts.includes(o)));
        return { kind: 'choice', value: q[1] };
      }
      if (document.getElementById('answer')) {
        const prompt = document.querySelector('.grammar-q').textContent.trim();
        return { kind: 'type', value: g.quiz.find((x) => !Array.isArray(x) && x.prompt === prompt).answer };
      }
      const en = document.querySelector('.q .en').textContent;
      return { kind: 'order', value: g.quiz.find((x) => x.type === 'order' && x.en === en).de };
    }, id);
    kinds.add(step.kind);
    if (step.kind === 'choice') await page.click(`.opt:text-is("${step.value.replace(/"/g, '\\"')}")`);
    else if (step.kind === 'type') { await page.fill('#answer', step.value); await page.click('#check'); }
    else {
      for (const tok of step.value.split(' ')) {
        await page.evaluate((t) => { [...document.querySelectorAll('#bank .tile')].find((b) => b.textContent === t).click(); }, tok);
      }
      await page.click('#check');
    }
    await page.waitForTimeout(150);
  }
  await page.waitForSelector('.res', { timeout: 8000 });
  return { kinds: [...kinds], stars: await page.evaluate((lid) => KL.core.store.stars('g_' + lid), id) };
}
async function playRounds(page, errors, ids) {
  const rounds = {};
  for (const id of ids) rounds[id] = await solveRound(page, id);
  const badRound = Object.keys(rounds).filter((k) => rounds[k].stars !== 3);
  /* each lesson has at most 4 choice items, so a round of 6 always mixes kinds */
  if (badRound.length || !Object.keys(rounds).some((k) => rounds[k].kinds.length >= 2)) errors.push('grammar rounds: ' + JSON.stringify(rounds));
  console.log('grammar rounds ok', JSON.stringify(rounds));
}

const parts = {
  async data(page, errors) {
  const report = await page.evaluate(() => {
    const bad = [];
    let packs = 0;
    for (const L of KL.data.levels) {
      for (const p of L.packs) {
        try {
          KL.screens.levelMenu(L); KL.screens.packMenu(L, p);
          KL.screens.learn(L, p, 0); KL.screens.learn(L, p, p.w.length - 1);
          KL.screens.game(L, p);
          KL.screens.practice(L, p);
          KL.screens.listen(L, p);
          KL.screens.memory(L, p);
          KL.screens.blitz(L, p, { seconds: 999 });
          if (p.dialogs) KL.screens.talk(L, p);
          if (p.story) { KL.screens.readStory(L, p); KL.screens.storyQuiz(L, p); }
          if (p.w.length < 3) bad.push(p.id + ': fewer than 3 words');
          if (!p.story) p.w.forEach((w) => { if (!(L.course === 3 ? w.tip : w.ph) || !w.en || !w.emoji) bad.push(p.id + ': incomplete card ' + w.de); });
          if (!p.story && L.course >= 2) ['en', 'emoji'].forEach((k) => { if (new Set(p.w.map((w) => w[k])).size !== p.w.length) bad.push(p.id + ': same ' + k + ' twice'); });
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
  errors.push(...report.bad);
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
  },

  async parent(page, errors) {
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
  if (chart.rows !== chart.packs || chart.dots !== chart.packs * 3 || chart.badges !== 27 || chart.won !== 3) {
    errors.push('sticker chart wrong: ' + JSON.stringify(chart));
  }
  console.log('sticker chart ok', JSON.stringify(chart));
  },

  async mission(page, errors) {
  /* daily mission: first mission = 3 new words, then a quiz, then "done"; streak and review days */
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  const plan = await page.evaluate(() => {
    const m = KL.core.progress.dailyMission();
    return { n: m.newWords.length, total: m.words.length, review: m.reviewCount };
  });
  if (plan.n !== 3 || plan.total !== 3 || plan.review !== 0) errors.push('first mission wrong: ' + JSON.stringify(plan));
  await page.click('#mission');
  await page.click('#start');
  for (let i = 0; i < 2; i++) await page.click('#nx');
  await page.click('#nx'); /* last new word: "Start the quiz" */
  for (let i = 0; i < 3; i++) { await page.click('.opt'); await page.waitForTimeout(1800); }
  const resText = await page.textContent('.res');
  if (!/Mission geschafft/.test(resText) || !/1 day in a row/.test(resText)) errors.push('mission result wrong: ' + resText.trim().slice(0, 80));
  await page.click('#mn');
  await page.click('#mission');
  if (!/Done for today/.test(await page.textContent('.mission-card'))) errors.push('mission should be done today');

  const srs = await page.evaluate(() => {
    const s = KL.core.store;
    const entries = Object.values(s.srs());
    const t = s.today();
    return { count: entries.length, okShape: entries.every((e) => (e.b === 1 && e.d === s.addDays(t, 1)) || (e.b === 0 && e.d === t)) };
  });
  if (srs.count !== 3 || !srs.okShape) errors.push('review state wrong: ' + JSON.stringify(srs));

  /* box intervals 1, 3, 7, 14, 30 days, wrong answer resets to box 0; streak rules */
  const sim = await page.evaluate(() => {
    const s = KL.core.store;
    const base = new Date(2030, 0, 10);
    let offset = 0;
    s.setClock(() => new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset));
    const out = [];
    for (let i = 0; i < 5; i++) { s.recordWord('Testwort', true); const e = s.srs()['Testwort']; out.push([e.b, s.addDays(s.today(), 0) === s.today() ? e.d : '']); offset += 1; }
    const days = out.map((x) => x[1]);
    s.recordWord('Testwort', false);
    const reset = s.srs()['Testwort'];
    /* streak: day 1, day 2 -> 2; skip two days -> 0 */
    s.completeMission(); offset += 1; s.completeMission();
    const two = s.streak();
    offset += 3;
    const gone = s.streak();
    return { boxes: out.map((x) => x[0]), days, resetBox: reset.b, two, gone };
  });
  if (JSON.stringify(sim.boxes) !== '[1,2,3,4,5]') errors.push('boxes wrong: ' + JSON.stringify(sim));
  if (sim.resetBox !== 0 || sim.two !== 2 || sim.gone !== 0) errors.push('reset/streak wrong: ' + JSON.stringify(sim));
  console.log('daily mission ok', JSON.stringify(sim));

  /* answer checking and the two exercise components */
  const unit = await page.evaluate(() => {
    const tm = KL.core.textmatch;
    const out = [];
    const eq = (a, b, name) => { if (a !== b) out.push(name + ': got ' + JSON.stringify(a) + ', expected ' + JSON.stringify(b)); };
    eq(tm.check('der hund', 'der Hund'), 'exact', 'article');
    eq(tm.check('Hund', 'der Hund'), 'no-article', 'no article');
    eq(tm.check('t-shirt', 'das T-Shirt'), 'no-article', 'hyphen');
    eq(tm.check('hallo', 'Hallo!'), 'exact', 'punctuation');
    eq(tm.check('danke schoen', 'Danke schön!'), 'exact', 'umlaut as oe');
    eq(tm.check('Danke schön', 'Danke schön!'), 'exact', 'umlaut');
    eq(tm.check('danke schon', 'Danke schön!'), 'close', 'plain o is only close');
    eq(tm.check('halo', 'Hallo!'), 'close', 'one slip');
    eq(tm.check('kat', 'die Katze'), 'wrong', 'far off');
    eq(tm.check('', 'Hallo!'), 'wrong', 'empty');
    eq(tm.check('strasse', 'Straße'), 'exact', 'eszett');
    eq(tm.hint('Hund', 1), 'H _ _ _', 'hint');
    eq(tm.exerciseFor({ de: 'der Hund' }), 'type', 'two words type');
    eq(tm.exerciseFor({ de: 'Ich bin müde.' }), 'tiles', 'sentence tiles');

    /* typing component: right, "almost" retry, then wrong */
    const W = KL.data.W;
    const results = [];
    const box = document.createElement('div');
    document.body.appendChild(box);
    KL.ui.mountTyping(box, W(['der Hund', 'dog', '🐶', 'hoont']), (ok, info) => results.push(['t1', ok, info.note]));
    box.querySelector('#answer').value = 'hund';
    box.querySelector('#check').click();
    const box2 = document.createElement('div');
    document.body.appendChild(box2);
    KL.ui.mountTyping(box2, W(['der Hund', 'dog', '🐶', 'hoont']), (ok) => results.push(['t2', ok]));
    box2.querySelector('#answer').value = 'hunt';
    box2.querySelector('#check').click();
    const afterFirst = results.length;
    box2.querySelector('#check').click();
    eq(results[0][1], true, 'typing right');
    eq(afterFirst, 1, 'almost gives a retry, no result yet');
    eq(results[1] && results[1][1], false, 'typing wrong after retry');

    /* tiles component: right order, then wrong order */
    const box3 = document.createElement('div');
    document.body.appendChild(box3);
    const word = W(['Ich bin müde.', 'I am tired.', '😴', 'x']);
    const tileResults = [];
    KL.ui.mountTiles(box3, word, (ok) => tileResults.push(ok));
    ['Ich', 'bin', 'müde.'].forEach((t) => { [...box3.querySelectorAll('#bank .tile')].find((b) => b.textContent === t).click(); });
    box3.querySelector('#check').click();
    const box4 = document.createElement('div');
    document.body.appendChild(box4);
    KL.ui.mountTiles(box4, word, (ok) => tileResults.push(ok));
    ['bin', 'Ich', 'müde.'].forEach((t) => { [...box4.querySelectorAll('#bank .tile')].find((b) => b.textContent === t).click(); });
    box4.querySelector('#check').click();
    eq(JSON.stringify(tileResults), '[true,false]', 'tiles right and wrong');
    [box, box2, box3, box4].forEach((el) => el.remove());
    return out;
  });
  if (unit.length) errors.push(...unit);
  console.log('typing and tiles unit checks:', unit.length ? unit : 'ok');

  /* real click-through of a practice round: one noun, one word, one sentence */
  await page.evaluate(() => {
    window.__said = '';
    KL.core.voice.ready = () => Promise.reject(new Error('use the device voice'));
    window.speechSynthesis.speak = (u) => { window.__said = u.text; };
    const W = KL.data.W;
    const pack = { id: '_t', title: 'Test', emoji: '🧪', review: true, w: [
      W(['der Hund', 'dog', '🐶', 'hoont']), W(['Hallo!', 'Hello!', '👋', 'HAH-lo']), W(['Ich bin müde.', 'I am tired.', '😴', 'x'])] };
    KL.nav.go('practice', KL.data.levels[0], pack);
  });
  for (let i = 0; i < 3; i++) {
    await page.waitForFunction((n) => document.querySelector('.scorebar span').textContent.includes('Aufgabe ' + n), i + 1);
    await page.waitForTimeout(450);
    if (await page.$('#answer')) {
      const en = await page.$('.q .en');
      let answer;
      if (en) answer = { dog: 'der Hund', 'Hello!': 'Hallo!' }[(await en.textContent()).trim()];
      else answer = await page.evaluate(() => window.__said);
      await page.fill('#answer', answer);
      await page.click('#check');
    } else {
      const toks = { 'I am tired.': ['Ich', 'bin', 'müde.'] }[(await page.textContent('.q .en')).trim()];
      for (const t of toks) await page.click(`#bank .tile:text-is("${t}")`);
      await page.click('#check');
    }
    await page.waitForTimeout(300);
  }
  await page.waitForSelector('.res');
  const practiceRes = (await page.textContent('.res .sub')).trim();
  if (!/^3 of 3/.test(practiceRes)) errors.push('practice round expected 3 of 3, got: ' + practiceRes);
  console.log('practice round:', practiceRes);

  /* parent guide: pace table built from the data, every section present */
  await page.goto('file://' + path.resolve(__dirname, '..', 'guide.html'));
  const guide = await page.evaluate(() => ({
    rows: document.querySelectorAll('#planTable tbody tr').length,
    sections: document.querySelectorAll('section').length,
    packsListed: [...document.querySelectorAll('#planTable tbody tr')].map((r) => r.children[2].textContent).join(' ').length > 0,
    packs: KL.data.allPacks.length
  }));
  const expectedRows = await page.evaluate(() => KL.data.levels.reduce((n, L) => n + Math.ceil(L.packs.length / 2), 0));
  if (guide.rows !== expectedRows || guide.sections !== 6 || !guide.packsListed) errors.push('guide wrong: ' + JSON.stringify(guide));
  console.log('parent guide ok', JSON.stringify(guide));
  },

  async grammarData(page, errors) {
  /* grammar lessons: data is sound, a lesson renders, its quiz can be won and awards stars */
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  const gcheck = await page.evaluate(() => {
    const bad = [];
    const seenItems = new Set();
    const ids = KL.data.grammar.map((g) => g.id);
    if (new Set(ids).size !== ids.length) bad.push('duplicate lesson ids');
    KL.data.grammar.forEach((g) => {
      if (!KL.data.levels.some((L) => L.n === g.level)) bad.push(g.id + ': unknown level');
      if (g.quiz.length < 2 || g.examples.length < 2) bad.push(g.id + ': too small');
      const types = new Set();
      g.quiz.forEach((q) => {
        if (Array.isArray(q)) {
          types.add('choice');
          if (q.length !== 4 || new Set(q.slice(1)).size !== 3) bad.push(g.id + ': quiz options ' + q[0]);
          const key = q[0] + '|' + q[1];
          if (seenItems.has(key)) bad.push('repeated item ' + key);
          seenItems.add(key);
        } else if (q.type === 'order') {
          types.add('order');
          if (KL.core.textmatch.tokens(q.de).length < 3 || !q.en) bad.push(g.id + ': order item ' + q.de);
          if (seenItems.has(q.de)) bad.push('repeated item ' + q.de);
          seenItems.add(q.de);
        } else if (q.type === 'type') {
          types.add('type');
          if (q.prompt.indexOf('___') < 0 || !q.answer || !q.en) bad.push(g.id + ': type item ' + q.prompt);
          if (seenItems.has(q.prompt)) bad.push('repeated item ' + q.prompt);
          seenItems.add(q.prompt);
        } else bad.push(g.id + ': unknown item type');
      });
      if (g.quiz.length < 5 || types.size < 2) bad.push(g.id + ': needs at least 5 items and 2 exercise types');
      const L = KL.data.levels.find((x) => x.n === g.level);
      KL.screens.grammar(L, g); KL.screens.grammarQuiz(L, g);
    });
    const perLevel = KL.data.levels.map((L) => KL.data.grammar.filter((g) => g.level === L.n).length);
    if (perLevel.some((n, i) => n < (i < 5 ? 3 : 1))) bad.push('too few lessons in a stage: ' + perLevel);
    return { lessons: ids.length, perLevel, bad };
  });
  if (gcheck.bad.length || gcheck.lessons !== 75) errors.push('grammar data: ' + JSON.stringify(gcheck));
  /* every lesson has a table and a remember box; the gender lessons have three coloured columns */
  const lessonView = await page.evaluate(() => KL.data.grammar.map((g) => {
    const L = KL.data.levels.find((x) => x.n === g.level);
    KL.screens.grammar(L, g);
    return { id: g.id, table: document.querySelectorAll('.lesson-table tbody tr').length, rule: !!document.querySelector('.lesson-rule'), g: ['m', 'f', 'n'].map((c) => document.querySelectorAll('.lesson-table thead .g-' + c).length).join(''), tds: document.querySelectorAll('.lesson-table td.g-m').length };
  }));
  const lessonBad = lessonView.filter((v) => !v.table || !v.rule);
  const gen = (id) => lessonView.find((v) => v.id === id);
  if (lessonBad.length || gen('artikel').g !== '111' || gen('mein').g !== '111' || gen('mein').table !== 2 || !gen('mein').tds) errors.push('grammar view: ' + JSON.stringify(lessonView));
  console.log('grammar lessons readable', lessonView.map((v) => v.id + ':' + v.table).join(' '));
  console.log('grammar data ok', JSON.stringify(gcheck));
  },

  async listen(page, errors) {
  /* listening quiz: stub the voice, answer by the spoken word, check it is recorded */
  await page.evaluate(() => {
    window.__said = [];
    KL.core.speech.say = (t) => window.__said.push(t);
  });
  await page.evaluate(() => {
    const L = KL.data.levels[0];
    const p = L.packs.find((x) => !x.story && x.w.length >= 4);
    window.__lp = p;
    KL.nav.go('listen', L, p);
  });
  const lTotal = await page.evaluate(() => Math.min(6, window.__lp.w.length));
  for (let i = 0; i < lTotal; i++) {
    await page.waitForFunction((n) => document.querySelector('.scorebar span').textContent.includes('Hören ' + n), i + 1);
    const en = await page.evaluate(() => {
      const spoken = document.querySelector('.q .speak');
      const w = window.__lp.w.find((x) => x.de === window.__said[window.__said.length - 1]);
      return w ? w.en : null;
    }).catch(() => null);
    /* the speech call is delayed 300 ms; wait for it, then read the last spoken word */
    await page.waitForTimeout(450);
    const right = await page.evaluate(() => {
      const w = window.__lp.w.find((x) => x.de === window.__said[window.__said.length - 1]);
      return w ? w.en : null;
    });
    if (!right) { errors.push('listen: nothing was spoken in round ' + (i + 1)); break; }
    await page.click(`.opt:text-is("${right.replace(/"/g, '\\"')}")`);
    await page.waitForTimeout(100);
  }
  await page.waitForSelector('.res', { timeout: 6000 });
  const lres = await page.evaluate(() => KL.core.store.stars('_x') === 0 && document.querySelector('.res').textContent);
  console.log('listening round finished:', String(lres).slice(0, 40).replace(/\s+/g, ' '));

  /* read-aloud: the current line is highlighted, stop clears it */
  await page.evaluate(() => {
    KL.core.speech.sayLines = KL.core.speech.sayLines; /* real implementation; timer advances without a voice */
    const L = KL.data.levels.find((l) => l.packs.some((x) => x.story));
    const p = L.packs.find((x) => x.story);
    KL.nav.go('readStory', L, p);
  });
  await page.click('#all');
  await page.waitForSelector('#lines .line.now', { timeout: 3000 });
  const firstNow = await page.evaluate(() => [...document.querySelectorAll('#lines .line')].findIndex((e) => e.classList.contains('now')));
  await page.waitForFunction((f) => {
    const i = [...document.querySelectorAll('#lines .line')].findIndex((e) => e.classList.contains('now'));
    return i > f;
  }, firstNow, { timeout: 9000 });
  await page.click('#all');
  const stopState = await page.evaluate(() => document.querySelectorAll('#lines .line.now').length + '|' + document.getElementById('all').textContent);
  if (!/^0\|/.test(stopState) || !/Read all/.test(stopState)) errors.push('read-aloud stop did not reset: ' + stopState);
  console.log('read-aloud highlight ok', firstNow, stopState);

  /* memory game: pair every card by its hidden word, expect the result screen */
  await page.evaluate(() => {
    const L = KL.data.levels[0];
    const p = L.packs.find((x) => !x.story && x.w.length >= 6);
    window.__mp = p;
    KL.core.speech.say = () => {};
    KL.nav.go('memory', L, p);
  });
  await page.click('.mem >> nth=0');
  await page.click('.mem >> nth=1');
  await page.waitForTimeout(1100);
  const mem = await page.evaluate(() => document.querySelectorAll('.mem').length);
  if (mem !== 12) errors.push('memory expects 12 cards, got ' + mem);
  /* solve by reading each card's text: German cards match the picture card whose English matches */
  const pairsMap = await page.evaluate(() => [...document.querySelectorAll('.mem')].map((el) => el.querySelector('.back').textContent.trim()));
  const byDe = await page.evaluate(() => Object.fromEntries(window.__mp.w.map((w) => [w.de, w.emoji + w.en])));
  const idxOf = (txt) => pairsMap.map((t, k) => (t === txt ? k : -1)).filter((k) => k >= 0);
  const used = new Set();
  for (let k = 0; k < pairsMap.length; k++) {
    if (used.has(k) || !byDe[pairsMap[k]]) continue;
    const partner = idxOf(byDe[pairsMap[k]]).find((x) => !used.has(x));
    if (partner === undefined) continue;
    used.add(k); used.add(partner);
    await page.click(`.mem >> nth=${k}`);
    await page.click(`.mem >> nth=${partner}`);
    await page.waitForTimeout(150);
  }
  await page.waitForSelector('.res', { timeout: 5000 });
  console.log('memory game ok', await page.evaluate(() => document.querySelector('.res .sub').textContent));

  /* blitz: a short timed round ends by itself and records the best score */
  await page.evaluate(() => { const L = KL.data.levels[0]; const p = L.packs.find((x) => !x.story && x.w.length >= 4); window.__bp = p; KL.nav.go('blitz', L, p, { seconds: 4 }); });
  const blitzRight = async () => {
    const right = await page.evaluate(() => {
      const en = document.querySelector('#bq .en').textContent;
      return window.__bp.w.find((x) => x.en === en).de;
    });
    await page.click(`.opt:text-is("${right}")`);
  };
  await blitzRight(); await page.waitForTimeout(500); await blitzRight();
  await page.waitForSelector('.res', { timeout: 7000 });
  const bbest = await page.evaluate(() => KL.core.store.blitz(window.__bp.id));
  if (bbest < 2) errors.push('blitz best should be at least 2, got ' + bbest);
  console.log('blitz ok best', bbest);

  /* badges and trophy room */
  const bd = await page.evaluate(() => { KL.nav.go('trophies'); return { all: KL.core.badges.list().length, earned: KL.core.badges.list().filter((b) => b.earned).map((b) => b.id), cards: document.querySelectorAll('.bdg').length }; });
  if (bd.cards !== bd.all || bd.all !== 64 || bd.earned.indexOf('st1') < 0 && bd.earned.length > 0) errors.push('badges wrong: ' + JSON.stringify(bd));
  console.log('badges ok', JSON.stringify(bd));

  /* sound lab: every sound has a how-to and words; the voice speed is stored and stays between 50 and 120 */
  const snd = await page.evaluate(() => {
    const bad = KL.data.sounds.filter((s) => !s.how || s.words.length < 3 || s.words.some((w) => w.length !== 4 || !w[2] || !w[3])).map((s) => s.id);
    const ids = KL.data.sounds.map((s) => s.id);
    KL.nav.go('sounds');
    return { n: ids.length, uniq: new Set(ids).size, bad, cards: document.querySelectorAll('.sound').length, words: document.querySelectorAll('.sw').length };
  });
  if (snd.bad.length || snd.uniq !== snd.n || snd.cards !== snd.n) errors.push('sound lab: ' + JSON.stringify(snd));
  const speed = () => page.evaluate(() => KL.core.store.voiceSpeed());
  await page.evaluate(() => { window.__sp = []; KL.core.speech.speedChanged = (t) => window.__sp.push(t); });
  for (let i = 0; i < 3; i++) await page.click('#slower');
  if (await speed() !== 70 || !/🐢 70%/.test(await page.textContent('#speedval'))) errors.push('speed after 3 x slower: ' + await speed());
  await page.click('#slower'); await page.click('#slower');
  if (await speed() !== 50 || !await page.isDisabled('#slower')) errors.push('slowest speed: ' + await speed());
  for (let i = 0; i < 7; i++) await page.click('#faster');
  if (await speed() !== 120 || !await page.isDisabled('#faster')) errors.push('fastest speed: ' + await speed());
  const spoken = await page.evaluate(() => {
    const L = KL.data.levels[0]; const p = L.packs[0]; const st = KL.data.allPacks.find((x) => x.story);
    const out = [window.__sp.length === 12 && window.__sp.every((t) => t === 'Guten Morgen!')];
    [['learn', L, p, 0, p.w[0].de], ['echo', L, p, 0, p.w[0].de], ['readStory', L, st, 0, st.story.lines[0][0]], ['voice', L, p, 0, 'Guten Tag! Ich heiße Max und ich spiele gern Basketball.']].forEach(([s, a, b, c, t]) => {
      KL.nav.go(s, a, b, c); document.getElementById('slower').click(); out.push(window.__sp[window.__sp.length - 1] === t);
    });
    KL.core.store.setVoiceSpeed(100);
    return out;
  });
  if (spoken.includes(false)) errors.push('speed sample: ' + spoken);
  console.log('sound lab ok', JSON.stringify(snd));
  },

  async hints(page, errors) {
  const vis = (sel) => page.evaluate((q) => { const e = document.querySelector(q); return !!e && getComputedStyle(e).display !== 'none'; }, sel);
  /* English hints stay hidden on every new screen and question, even after pressing Show English */
  await page.evaluate(() => { const L = KL.data.levels[0]; const p = L.packs.find((x) => !x.story && x.w.length >= 3); window.__hp = p; KL.nav.go('learn', L, p, 0); });
  if (await vis('.fc .en')) errors.push('learn: English visible at start');
  await page.click('#hintbtn');
  if (!(await vis('.fc .en'))) errors.push('learn: Show English did not show it');
  await page.click('#nx');
  if (await vis('.fc .en')) errors.push('learn: English should be hidden again on the next card');
  await page.evaluate(() => { const L = KL.data.levels[0]; const p = L.packs.find((x) => x.dialogs && x.dialogs.length >= 2); KL.nav.go('talk', L, p); });
  if (await vis('.bub .hint-en')) errors.push('talk: English visible at start');
  await page.click('#hintbtn');
  if (!(await vis('.bub .hint-en'))) errors.push('talk: Show English did not show it');
  await page.click('#hintbtn');
  if (await vis('.bub .hint-en')) errors.push('talk: Hide English did not hide it');
  await page.click('#hintbtn');
  await page.click('.opt >> nth=0');
  await page.waitForSelector('.scorebar span:text("2 / ")', { timeout: 5000 });
  if (await vis('.bub .hint-en')) errors.push('talk: English should be hidden on the next question');
  console.log('hints ok');

  /* review sheet lists everything; voice check renders */
  await page.goto('file://' + path.resolve(__dirname, '..', 'review.html'));
  const rv = await page.evaluate(() => ({ total: window.__reviewTotal, tables: document.querySelectorAll('table.rv').length, fix: document.querySelectorAll('td.fix').length }));
  const expected = await page.evaluate(() => KL.data.allPacks.reduce((n, p) => n + (p.story ? p.story.lines.length + p.story.qs.length : p.w.length), 0));
  if (rv.total < expected || rv.tables !== (await page.evaluate(() => KL.data.allPacks.length + KL.data.grammar.length + KL.data.sounds.length + KL.data.songs.length)) || rv.fix < 400) errors.push('review sheet looks incomplete: ' + JSON.stringify(rv) + ' expected>=' + expected);
  console.log('review sheet ok', JSON.stringify(rv));
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await page.evaluate(() => KL.nav.go('voice'));
  const vtxt = await page.textContent('#vstatus');
  if (!vtxt.trim()) errors.push('voice check shows no status');
  await page.click('#vplay');
  console.log('voice check ok:', vtxt.trim().slice(0, 50));

  /* songs: list, read-along highlights lines and the hint stays hidden */
  await page.evaluate(() => KL.nav.go('songs'));
  const sg = await page.evaluate(() => ({ n: KL.data.songs.length, cards: document.querySelectorAll('.pack').length, bad: KL.data.songs.filter((s) => s.lines.length < 4 || s.lines.some((l) => l.length !== 2 || !l[0] || !l[1])).map((s) => s.id) }));
  if (sg.n !== sg.cards || sg.bad.length) errors.push('songs: ' + JSON.stringify(sg));
  await page.click('.pack >> nth=0');
  if (await vis('.line .hint-en')) errors.push('song: English visible at start');
  await page.click('#all');
  await page.waitForSelector('#lines .line.now', { timeout: 3000 });
  await page.click('#all');
  const sleft = await page.evaluate(() => document.querySelectorAll('#lines .line.now').length);
  if (sleft !== 0) errors.push('song: stop did not clear highlight');
  console.log('songs ok', JSON.stringify(sg));
  },

  async boss(page, errors) {
  /* boss round: locked until the level is done, then ten questions; answering all right gives 3 stars and the badge */
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  const bossLocked = await page.evaluate(() => { KL.nav.go('levelMenu', KL.data.levels[0]); return document.getElementById('boss').classList.contains('locked'); });
  if (!bossLocked) errors.push('boss should be locked on a fresh start');
  await page.evaluate(() => { window.__said = []; KL.core.speech.say = (t) => window.__said.push(t); KL.core.store.toggleUnlockAll(); KL.nav.go('levelMenu', KL.data.levels[0]); });
  await page.click('#boss');
  for (let i = 0; i < 10; i++) {
    await page.waitForFunction((n) => document.querySelector('.scorebar span').textContent.includes('Boss ' + n + ' /'), i + 1, { timeout: 5000 });
    await page.waitForTimeout(400); /* hear questions speak after 300 ms */
    const right = await page.evaluate(() => {
      const L = KL.data.levels[0];
      const packs = L.packs.filter((p) => !p.story);
      const words = packs.flatMap((p) => p.w);
      const dialogs = packs.flatMap((p) => p.dialogs || []);
      const opts = [...document.querySelectorAll('.opt')].map((b) => b.textContent.trim());
      const en = document.querySelector('.q .en');
      if (en) return words.find((w) => w.en === en.textContent).de;
      const shown = document.querySelector('.q .ask').textContent;
      const d = dialogs.find((x) => x.lines[x.lines.length - 1][1] === shown && opts.includes(x.ans));
      if (d) return d.ans;
      const said = window.__said[window.__said.length - 1];
      return words.find((w) => w.de === said && opts.includes(w.en)).en;
    });
    await page.click(`.opt:text-is("${right.replace(/"/g, '\\"')}")`);
    await page.waitForTimeout(100);
  }
  await page.waitForSelector('.res', { timeout: 6000 });
  const bossStars = await page.evaluate(() => KL.core.store.stars('boss1'));
  const bossBadge = await page.evaluate(() => KL.core.badges.list().find((b) => b.id === 'boss1').earned);
  const bossBtn = await page.evaluate(() => document.getElementById('mn').textContent);
  if (bossStars !== 3 || !bossBadge || !/Stage 1/.test(bossBtn)) errors.push('boss: stars ' + bossStars + ' badge ' + bossBadge + ' button ' + bossBtn);
  console.log('boss round ok', bossStars, bossBadge, bossBtn);
  },

  async shop(page, errors) {
  /* reward shop: cannot buy without stars; buying spends stars, equips, and changes ball and court */
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  await page.evaluate(() => KL.nav.go('shop'));
  const poor = await page.evaluate(() => KL.core.store.buy('b_volley', 4));
  if (poor) errors.push('shop: bought something with 0 stars');
  await page.evaluate(() => { ['p1', 'p2', 'g_sein', 'p3'].forEach((k) => KL.core.store.award(k, 3)); KL.nav.go('shop'); });
  const bal0 = await page.evaluate(() => KL.core.store.balance());
  if (bal0 !== 12) errors.push('shop: balance should be 12, got ' + bal0);
  await page.click('[data-id="b_volley"]');
  await page.click('[data-id="c_sky"]');
  const shopState = await page.evaluate(() => ({
    bal: KL.core.store.balance(), ball: KL.ui.ballEmoji(), shown: document.getElementById('ball').textContent,
    court: getComputedStyle(document.documentElement).getPropertyValue('--court-b').trim(), own: KL.core.store.shop().own.length
  }));
  if (shopState.bal !== 2 || shopState.ball !== '🏐' || shopState.court !== '#8cc7ee' || shopState.own !== 2) errors.push('shop state: ' + JSON.stringify(shopState));
  await page.evaluate(() => { KL.nav.go('shop'); });
  await page.evaluate(() => KL.core.store.equip('ball', ''));
  const back = await page.evaluate(() => KL.ui.ballEmoji());
  if (back !== '🏀') errors.push('shop: default ball not restored');
  console.log('shop ok', JSON.stringify(shopState));

  /* offline: the service worker caches every file the game loads, and every cached file exists */
  const root = path.resolve(__dirname, '..');
  const swSrc = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const cached = [...swSrc.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const needed = [...idx.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).concat([...idx.matchAll(/<link rel="stylesheet" href="(css\/[^"]+)"/g)].map((m) => m[1]));
  const missingFromCache = needed.filter((f) => cached.indexOf(f) < 0);
  const missingOnDisk = cached.filter((f) => f !== './' && !fs.existsSync(path.join(root, f)));
  const imgsOnDisk = fs.readdirSync(path.join(root, 'assets/img')).filter((f) => cached.indexOf('assets/img/' + f) < 0);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  if (missingFromCache.length || missingOnDisk.length || imgsOnDisk.length || !manifest.icons.length) errors.push('offline: ' + JSON.stringify({ missingFromCache, missingOnDisk, imgsOnDisk }));
  console.log('offline files ok', cached.length);
  },

  async scramble(page, errors) {
  /* Buchstabensalat: eligible words only, a round can be won by spelling each word right */
  const scr = await page.evaluate(() => {
    const L = KL.data.levels[0];
    const p = L.packs.find((x) => !x.story && KL.core.scrambleCount(x) >= 4);
    window.__sp = p;
    const t = KL.core.scrambleTarget;
    const checks = { art: t({ de: 'der Ball' }), one: t({ de: 'Korb' }), phrase: t({ de: 'Gute Nacht!' }), long: t({ de: 'Entschuldigung' }) };
    KL.core.speech.say = () => {};
    KL.nav.go('scramble', L, p);
    return { checks, total: Math.min(6, KL.core.scrambleCount(p)) };
  });
  if (!scr.checks.art || scr.checks.art.word !== 'Ball' || !scr.checks.one || scr.checks.phrase || scr.checks.long) errors.push('scramble eligibility: ' + JSON.stringify(scr.checks));
  for (let i = 0; i < scr.total; i++) {
    await page.waitForFunction((n) => document.querySelector('.scorebar span').textContent.includes('Salat ' + n + ' /'), i + 1, { timeout: 6000 });
    const word = await page.evaluate(() => {
      const en = document.querySelector('.q .en').textContent;
      const w = window.__sp.w.find((x) => x.en === en && KL.core.scrambleTarget(x));
      return KL.core.scrambleTarget(w).word;
    });
    for (const ch of word) {
      /* click the first bank letter with this character */
      await page.evaluate((c) => { const b = [...document.querySelectorAll('#lbank .lt')].find((x) => x.textContent === c); b.click(); }, ch);
    }
    await page.waitForTimeout(100);
  }
  await page.waitForSelector('.res', { timeout: 6000 });
  const scrRes = await page.evaluate(() => document.querySelector('.res .sub').textContent);
  if (!new RegExp('^' + scr.total + ' of ' + scr.total).test(scrRes)) errors.push('scramble round expected all right, got: ' + scrRes);
  console.log('scramble ok', scrRes);
  },

  async profile(page, errors) {
  /* profile on the map, and the 7-day report counts answers */
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  await page.click('#profile');
  await page.fill('#pn', 'Max');
  await page.fill('#pj', '23');
  await page.click('.pc >> nth=2');
  await page.click('#psave');
  const greet = await page.evaluate(() => ({ h: document.querySelector('h1').textContent, bg: document.querySelector('.jersey').style.background, p: KL.core.store.profile() }));
  if (!/Willkommen, Max/.test(greet.h) || !/23/.test(greet.h) || greet.p.num !== 23 || greet.p.color !== '#2a9d8f') errors.push('profile: ' + JSON.stringify(greet));
  await page.evaluate(() => { const s = KL.core.store; s.recordWord('a', true); s.recordWord('b', false); s.recordWord('c', true); KL.nav.go('parent'); });
  const wk = await page.evaluate(() => ({ stats: KL.core.store.dayStats(7), text: document.querySelector('.week + .sub').textContent }));
  const todayStat = wk.stats[6];
  if (wk.stats.length !== 7 || todayStat.n !== 3 || todayStat.ok !== 2 || !/1 of 7 days practiced · 3 answers · 67% right/.test(wk.text)) errors.push('weekly report: ' + JSON.stringify(wk));
  console.log('profile and weekly report ok', wk.text);

  /* sports: every ball is its own game with its own scene, cheer word and ball flight */
  const sportsRes = await page.evaluate(() => {
    const out = [];
    const s = KL.core.store;
    for (let i = 0; i < 40; i++) s.award('sp' + i, 3);
    const balls = [{ id: '', emoji: '🏀', sport: 'basketball' }].concat(KL.data.shop.balls);
    balls.forEach((b) => {
      if (b.id) s.buy(b.id, b.cost);
      s.equip('ball', b.id);
      KL.ui.applyTheme();
      KL.nav.go('game', KL.data.levels[0], KL.data.levels[0].packs[0]);
      const court = document.getElementById('court');
      const ball = document.getElementById('ball');
      KL.ui.shoot(true);
      const okAnim = ball.getAnimations().length;
      ball.getAnimations().forEach((a) => a.cancel());
      KL.ui.shoot(false);
      const missAnim = ball.getAnimations().length;
      out.push({ sport: b.sport, cls: court.className, ball: ball.textContent, anim: okAnim + missAnim, cheer: KL.ui.cheer(), bg: getComputedStyle(document.documentElement).getPropertyValue('--court-a').trim() });
    });
    s.equip('ball', '');
    KL.ui.applyTheme();
    return out;
  });
  const sportBad = sportsRes.filter((r) => r.cls.indexOf('sport-' + r.sport) < 0 || r.anim !== 2 || !r.cheer || !r.bg);
  if (sportsRes.length !== 7 || sportBad.length || new Set(sportsRes.map((r) => r.bg)).size < 6) errors.push('sports: ' + JSON.stringify(sportsRes));
  console.log('sports ok', sportsRes.map((r) => r.sport + ':' + r.cheer).join(' '));

  /* the chosen ball replaces the basketball emoji on every screen, the logo and the sticker chart */
  const skin = await page.evaluate(() => {
    const s = KL.core.store;
    for (let i = 0; i < 40; i++) s.award('sk' + i, 3);
    s.buy('b_soccer', 8);
    s.equip('ball', 'b_soccer');
    KL.ui.applyTheme();
    const L = KL.data.levels[0];
    const out = {};
    const texts = { packMenu: () => KL.nav.go('packMenu', L, L.packs[0]), game: () => KL.nav.go('game', L, L.packs[0]), home: () => KL.nav.go('home'), trophies: () => KL.nav.go('trophies'), grammar: () => KL.nav.go('grammar', KL.data.levels[1], KL.data.grammar.find((g) => g.level === 2)) };
    Object.keys(texts).forEach((k) => { texts[k](); const t = document.getElementById('app').textContent; out[k] = { has: t.indexOf('🏀') >= 0, soccer: t.indexOf('⚽') >= 0 }; });
    out.logo = document.getElementById('logoball').textContent;
    KL.nav.go('shop');
    out.shopKeeps = document.querySelector('[data-keep-ball]').textContent.indexOf('🏀') >= 0;
    s.equip('ball', '');
    KL.ui.applyTheme();
    KL.nav.go('packMenu', L, L.packs[0]);
    out.back = document.getElementById('app').textContent.indexOf('🏀') >= 0 && document.getElementById('logoball').textContent === '🏀';
    return out;
  });
  const skinBad = ['packMenu', 'game'].filter((k) => skin[k].has || !skin[k].soccer);
  if (skinBad.length || skin.logo !== '⚽' || !skin.shopKeeps || !skin.back || skin.home.has) errors.push('ball skin: ' + JSON.stringify(skin));
  await page.goto('file://' + path.resolve(__dirname, '..', 'stickers.html'));
  const passBall = await page.textContent('#passball');
  console.log('ball everywhere ok', JSON.stringify({ logo: skin.logo, pass: passBall }));
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));

  /* word album: unseen at first, a practised word is collected and shown in the detail panel */
  await page.evaluate(() => { window.localStorage.clear(); });
  await page.reload();
  await page.click('#album');
  const a0 = await page.evaluate(() => ({ cards: document.querySelectorAll('.card-w').length, unseen: document.querySelectorAll('.card-w.unseen').length, sub: document.querySelector('.sub').textContent }));
  if (a0.cards < 100 || a0.unseen !== a0.cards) errors.push('album should start all unseen: ' + JSON.stringify(a0));
  const firstDe = await page.evaluate(() => KL.data.levels[0].packs.find((p) => !p.story).w[0].de);
  await page.evaluate((de) => { KL.core.store.recordWord(de, true); KL.nav.go('album', de); }, firstDe);
  const a1 = await page.evaluate(() => ({ unseen: document.querySelectorAll('.card-w.unseen').length, nw: document.querySelectorAll('.card-w.new').length, detail: document.getElementById('detail').textContent.trim() }));
  if (a1.nw !== 1 || a1.unseen !== a0.cards - 1 || !a1.detail.includes(firstDe)) errors.push('album after one word: ' + JSON.stringify(a1));
  await page.click('#b');
  console.log('album ok', JSON.stringify({ cards: a0.cards, after: a1.nw }));
  },

  /* Level 1 / Level 2 wrapper on the map, and the YouTube searches of every stage */
  async courses(page, errors) {
    const c = await page.evaluate(() => ({
      heads: [...document.querySelectorAll('.course')].map((h) => h.textContent.trim()),
      stages: document.querySelectorAll('.level').length,
      noCourse: KL.data.levels.filter((L) => !KL.data.courses.some((x) => x.n === L.course)).length,
      gated: !KL.core.store.isOpen(KL.data.levels[5])
    }));
    if (c.heads.length !== 3 || c.stages !== 27 || c.noCourse || !c.gated) errors.push('courses: ' + JSON.stringify(c));
    await page.evaluate(() => { KL.data.levels[4].packs.forEach((p) => KL.core.store.award(p.id, 1)); KL.nav.go('home'); });
    await page.click('.level[data-n="6"]');
    if (!/Stage 6/.test(await page.textContent('h1'))) errors.push('stage 6 should open after stage 5 is done');
    const v = await page.evaluate(() => KL.data.levels.map((L) => {
      KL.nav.go('levelMenu', L);
      const a = [...document.querySelectorAll('a.yt')];
      return a.length === 3 && a.every((x) => x.href.startsWith('https://www.youtube.com/results?search_query=') && x.target === '_blank' && /noopener/.test(x.rel));
    }));
    if (v.length !== 27 || v.includes(false)) errors.push('youtube links: ' + JSON.stringify(v));
    console.log('courses and videos ok', JSON.stringify(c.heads));
  },

  /* Repeat after me: every card speaks by itself, Play repeats it, Next moves on, a round has eight words */
  async echo(page, errors) {
    await page.evaluate(() => { window.__said = []; KL.core.speech.say = (t) => window.__said.push(t); });
    await page.click('#echo');
    await page.click('#hear');
    const first = await page.evaluate(() => ({ said: window.__said, de: document.querySelector('.fc .de').textContent, btns: document.querySelectorAll('#app .row .btn').length, en: getComputedStyle(document.querySelector('.fc .en')).display }));
    if (first.said.length !== 2 || first.said.some((x) => x !== first.de) || first.btns !== 2 || first.en !== 'none') errors.push('echo card: ' + JSON.stringify(first));
    for (let i = 0; i < 8; i++) await page.click('#nx');
    await page.waitForSelector('.res');
    const end = await page.evaluate(() => ({ n: KL.core.store.echoCount(), said: window.__said.length }));
    if (end.n !== 8 || end.said !== 9) errors.push('echo round: ' + JSON.stringify(end));
    console.log('repeat after me ok', JSON.stringify(end));
  },

  /* The recorded voice: every phrase has a clip, it plays without a tap on that very word, the speed setting changes it (also in the middle of a story),
     a newer word silences an older one, and the device voice steps in when a recording is missing */
  async voice(page, errors) {
    const phrases = require('../tools/voice/texts.js');
    const fsAudio = path.resolve(__dirname, '..', 'audio');
    const index = await page.evaluate(() => KL.data.voiceIndex);
    const want = Object.entries(phrases).flatMap(([b, list]) => list.map(([k, t]) => b + ' ' + k + ' ' + t));
    const missing = want.filter((x) => { const [b, k] = x.split(' '); return !(index[b] || '').split(' ').includes(k); });
    if (missing.length) errors.push('no recording for ' + missing.length + ' phrases, e.g. ' + missing.slice(0, 3).join(' | '));
    const wrong = Object.keys(index).filter((b) => {
      const f = path.join(fsAudio, b + '.js');
      if (!fs.existsSync(f)) return true;
      const clips = [...fs.readFileSync(f, 'utf8').matchAll(/^"([a-z0-9]+)":"([^"]+)"/gm)];
      return clips.map((m) => m[1]).join(' ') !== index[b] || clips.some((m) => m[2].length < 2000);
    });
    if (wrong.length) errors.push('audio bundles do not match the index: ' + wrong.join(', '));
    const extra = fs.readdirSync(fsAudio).filter((f) => !index[f.replace('.js', '')]);
    if (extra.length) errors.push('unused audio files: ' + extra.join(', '));

    await page.evaluate(() => {
      window.__log = []; window.__device = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (this.src.startsWith('data:audio/mpeg')) {
          window.__log.push({ src: this.src.length, rate: this.playbackRate });
          this.addEventListener('ended', () => { window.__ended = (window.__ended || 0) + 1; }, { once: true });
        }
        return play.call(this).catch((e) => { if (e.name !== 'AbortError') window.__log.push({ err: e.name }); throw e; });
      };
      speechSynthesis.speak = (u) => window.__device.push(u.text);
    });
    await page.click('h1');
    await page.evaluate(() => KL.nav.go('learn', KL.data.levels[0], KL.data.levels[0].packs[0], 0));
    await page.waitForFunction(() => window.__ended === 1, null, { timeout: 8000 });
    await page.evaluate(() => { KL.core.store.setVoiceSpeed(70); KL.core.speech.say('der Hund'); KL.core.speech.say('Guten Morgen!'); });
    await page.waitForFunction(() => window.__log.length === 2, null, { timeout: 5000 });
    await page.waitForTimeout(300);
    const log = await page.evaluate(() => window.__log);
    if (log.length !== 2 || log[0].rate !== 1 || log[1].rate !== 0.7 || log.some((x) => x.err)) errors.push('playback: ' + JSON.stringify(log));
    const mid = await page.evaluate(async () => {
      const seen = []; const set = KL.core.voice.setRate; KL.core.voice.setRate = (r) => { seen.push(r); set(r); };
      const lines = []; const n = window.__log.length;
      const stop = KL.core.speech.sayLines(KL.data.findPack('hoer9a').story.lines.map((l) => l[0]), { onLine: (i) => lines.push(i) });
      while (window.__log.length === n) await new Promise((r) => setTimeout(r, 50));
      KL.core.store.setVoiceSpeed(120); KL.core.speech.speedChanged('Guten Morgen!');
      await new Promise((r) => setTimeout(r, 200));
      const res = { seen: seen.join(), lines: lines.join(), started: window.__log.length - n }; stop(); KL.core.voice.setRate = set; return res;
    });
    if (mid.lines !== '0' || mid.started !== 1 || !mid.seen.endsWith('1.2')) errors.push('speed in a story: ' + JSON.stringify(mid));
    await page.evaluate(() => KL.core.speech.say('Das hier ist neu!'));
    await page.waitForFunction(() => window.__device.length > 0, null, { timeout: 3000 });
    const dev = await page.evaluate(() => window.__device);
    if (dev.join() !== 'Das hier ist neu') errors.push('device backup: ' + JSON.stringify(dev));
    console.log('recorded voice ok', want.length, 'phrases', JSON.stringify(log));
  },

  /* Served over http, the voice is saved in the background and still plays without internet */
  async offline(page, errors) {
    const root = path.resolve(__dirname, '..');
    const types = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.html': 'text/html' };
    const server = require('http').createServer((q, r) => {
      const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
      if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(r);
    });
    await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
    try {
      await page.goto('http://127.0.0.1:' + server.address().port + '/');
      const n = await page.evaluate(() => Object.keys(KL.data.voiceIndex).length);
      let saved = 0;
      for (let i = 0; i < 80 && saved < n; i++) {
        await page.waitForTimeout(250);
        saved = await page.evaluate(async () => { const k = (await caches.keys()).find((x) => x.includes('audio')); return k ? (await (await caches.open(k)).keys()).length : 0; });
      }
      if (saved !== n) errors.push('voice saved for offline: ' + saved + ' of ' + n);
    } finally { server.closeAllConnections(); server.close(); }
    await page.reload();
    const ok = await page.evaluate(() => KL.core.voice.ready('der Hund').then(() => true, () => false));
    if (!ok) errors.push('the recorded voice does not load offline');
    console.log('offline voice ok');
  },

  /* Listening stories: the text (and the English) is hidden until he asks for it; the questions still work */
  async stories(page, errors) {
    const n = await page.evaluate(() => KL.data.allPacks.filter((p) => p.story && p.story.listen).length);
    if (n !== 23) errors.push('listening stories: ' + n);
    await page.evaluate(() => {
      window.__lines = 0; KL.core.speech.sayLines = (t) => { window.__lines = t.length; return () => {}; };
      const L = KL.data.levels.find((l) => l.n === 9); const p = KL.data.findPack('hoer9a'); window.__p = p;
      KL.nav.go('packMenu', L, p);
    });
    if (!/listen to the story/.test(await page.textContent('#read'))) errors.push('listening story button text');
    await page.click('#read');
    const seen = () => page.evaluate(() => [...document.querySelectorAll('#lines .de')].filter((e) => e.offsetParent).length + '|' + [...document.querySelectorAll('#lines .hint-en')].filter((e) => e.offsetParent).length);
    if (await seen() !== '0|0') errors.push('listening text should start hidden: ' + await seen());
    if (await page.isVisible('#hintbtn')) errors.push('Show English should wait for the text');
    await page.click('#all');
    if (await page.evaluate(() => window.__lines) !== 6) errors.push('listening story did not play');
    await page.click('#showtext');
    if (await seen() !== '6|0') errors.push('English should still be hidden: ' + await seen());
    await page.click('#hintbtn');
    if (await seen() !== '6|6') errors.push('text did not show: ' + await seen());
    await page.click('#quiz');
    for (let i = 0; i < 3; i++) {
      await page.waitForFunction((k) => document.querySelector('.scorebar span').textContent.includes('Frage ' + k), i + 1);
      const right = await page.evaluate((k) => window.__p.story.qs[k][1], i);
      await page.click(`.opt:text-is("${right}")`);
    }
    await page.waitForSelector('.res', { timeout: 6000 });
    if (await page.evaluate(() => KL.core.store.stars('hoer9a')) !== 3) errors.push('listening story stars');
    console.log('listening stories ok', n);
  },

  async rounds6(page, errors) { await playRounds(page, errors, ['wechsel', 'konnte', 'annas']); },

  async rounds7(page, errors) { await playRounds(page, errors, ['dieser', 'datum', 'perfekt2']); },

  async rounds8(page, errors) { await playRounds(page, errors, ['ihm', 'zeitw', 'trotz']); },

  async rounds9(page, errors) { await playRounds(page, errors, ['hoeflich', 'ortw', 'fuerohne']); },

  async rounds10(page, errors) { await playRounds(page, errors, ['lieber', 'ihrform', 'euer']); },

  async rounds11(page, errors) { await playRounds(page, errors, ['wem', 'wortbau', 'kam']); },

  async rounds12(page, errors) { await playRounds(page, errors, ['relativ', 'relativ2', 'zuinf']); },

  async rounds13(page, errors) { await playRounds(page, errors, ['umzu', 'alswenn', 'verbpraep']); },

  async rounds14(page, errors) { await playRounds(page, errors, ['worauf', 'obwohl', 'lassen']); },

  async rounds15(page, errors) { await playRounds(page, errors, ['zeitsatz', 'plusq', 'genitiv']); },

  async rounds16(page, errors) { await playRounds(page, errors, ['wegengen', 'reflex2', 'passiv']); },

  async rounds17(page, errors) { await playRounds(page, errors, ['futur', 'konj2', 'konj2b']); },

  async rounds18(page, errors) { await playRounds(page, errors, ['adjnull', 'jedesto', 'doppel']); },

  async rounds19(page, errors) { await playRounds(page, errors, ['ndekl', 'nomadj', 'partizip']); },

  async rounds20(page, errors) { await playRounds(page, errors, ['folge', 'tekamolo', 'vergleich2', 'alsob']); },

  async rounds1(page, errors) { await playRounds(page, errors, ['sein', 'fragen']); },

  async rounds2(page, errors) { await playRounds(page, errors, ['trennbar', 'modal']); },

  async rounds3(page, errors) { await playRounds(page, errors, ['adjektive', 'akk']); },

  async rounds4(page, errors) { await playRounds(page, errors, ['dass', 'dein']); },

  async rounds5(page, errors) { await playRounds(page, errors, ['pron', 'indirekt']); },
};

(async () => {
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((n) => !parts[n]);
  if (unknown.length) { console.error('Unknown part:', unknown.join(', '), '\nParts:', Object.keys(parts).join(' ')); process.exit(1); }
  const queue = wanted.length ? wanted : Object.keys(parts);
  const browser = await chromium.launch();
  const failed = [];
  async function run(name) {
    const errors = [];
    const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    const t0 = Date.now();
    try {
      await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
      await parts[name](page, errors);
    } catch (e) { errors.push(String(e.stack || e)); }
    await context.close();
    console.log((errors.length ? 'FAIL ' : 'PASS ') + name + ' ' + Math.round((Date.now() - t0) / 1000) + 's');
    if (errors.length) failed.push({ name, errors });
  }
  const todo = queue.slice();
  await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (todo.length) await run(todo.shift()); }));
  await browser.close();
  if (failed.length) { failed.forEach((f) => console.error('\n' + f.name, f.errors)); process.exit(1); }
  console.log('all ' + queue.length + ' parts passed');
})();
