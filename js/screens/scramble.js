/* Buchstabensalat: put the scrambled letters in the right order to spell the word. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;
  const ARTICLES = ['der', 'die', 'das', 'ein', 'eine'];

  /* a word can be scrambled when it is one word (or article + one word) of 3 to 10 letters */
  function target(w) {
    const parts = w.de.split(' ');
    let article = '';
    let word = w.de;
    if (parts.length === 2 && ARTICLES.indexOf(parts[0]) >= 0) { article = parts[0]; word = parts[1]; }
    else if (parts.length !== 1) return null;
    if (!/^[A-Za-zÄÖÜäöüß]{3,10}$/.test(word)) return null;
    return { article, word };
  }
  KL.core.scrambleTarget = target;

  KL.screens.scramble = function (L, p) {
    const order = shuffle(p.w.filter((w) => target(w))).slice(0, 6);
    const total = order.length;
    let idx = 0;
    let score = 0;

    function ask() {
      const w = order[idx];
      const t = target(w);
      const letters = t.word.split('');
      let bank = shuffle(letters.map((_, i) => i));
      for (let k = 0; k < 10 && bank.every((v, i) => v === i); k++) bank = shuffle(bank);
      let placed = [];
      let done = false;

      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.backLabel || p.title)}
    ${KL.ui.scoreBar(`Salat ${idx + 1} / ${total}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q"><div class="em">${KL.ui.picture(w)}</div><div class="en">${esc(w.en)}</div>
      <div class="ask">Spell it in German${t.article ? ': <b>' + esc(t.article) + '</b> …' : ''}</div></div>
    <div class="letters"><div class="lslots" id="lslots" aria-label="Your word"></div><div class="lbank" id="lbank" aria-label="Letters"></div></div>
    <div class="row"><button class="btn ghost small" id="lclear" type="button">↺ Clear</button></div>
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => KL.nav.go(...(p.back || ['packMenu', L, p]));

      const slots = document.getElementById('lslots');
      const bankEl = document.getElementById('lbank');
      function draw() {
        slots.innerHTML = placed.map((i, pos) => `<button class="lt placed" data-pos="${pos}" type="button">${esc(letters[i])}</button>`).join('')
          || '<span class="slot-hint">Tap the letters</span>';
        bankEl.innerHTML = bank.map((i, pos) => `<button class="lt" data-pos="${pos}" type="button">${esc(letters[i])}</button>`).join('');
        if (done) return;
        bankEl.querySelectorAll('.lt').forEach((b) => {
          b.onclick = () => { placed.push(bank.splice(+b.dataset.pos, 1)[0]); draw(); if (!bank.length) finish(); };
        });
        slots.querySelectorAll('.lt').forEach((b) => {
          b.onclick = () => { bank.push(placed.splice(+b.dataset.pos, 1)[0]); draw(); };
        });
      }
      function finish() {
        done = true;
        const built = placed.map((i) => letters[i]).join('');
        const ok = built === t.word;
        document.querySelectorAll('.letters button, #lclear').forEach((b) => { b.disabled = true; });
        if (ok) score++;
        store.recordWord(w.de, ok);
        KL.ui.feedback(ok ? KL.ui.good(KL.ui.cheer() + ' 🎉 ' + esc(w.de)) : KL.ui.bad('Fast! It is <b>' + esc(w.de) + '</b>'));
        KL.core.speech.say(w.de);
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < total) ask();
          else KL.nav.go('result', L, p, score, total, ['scramble', L, p], 'words spelled right');
        }, ok ? 1700 : 2600);
      }
      document.getElementById('lclear').onclick = () => { if (done) return; bank = bank.concat(placed); placed = []; draw(); };
      draw();
    }
    ask();
  };
  KL.core.scrambleCount = (p) => p.w.filter((w) => target(w)).length;
})(window.KL);
