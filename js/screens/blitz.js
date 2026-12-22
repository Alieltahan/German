/* Blitz: a timed round. Answer as many as you can before the clock runs out. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;
  const TARGET = 10; /* points for three stars */

  KL.screens.blitz = function (L, p, opt) {
    const seconds = (opt && opt.seconds) || 30;
    const deck = [];
    let left = seconds;
    let score = 0;
    let timer = null;
    let w = null;
    let locked = false;

    const next = () => {
      if (!deck.length) deck.push(...shuffle(p.w));
      return deck.pop();
    };
    const end = () => {
      clearInterval(timer);
      const pts = Math.min(score, TARGET);
      store.setBlitz(p.id, score);
      KL.nav.go('result', L, p, pts, TARGET, ['blitz', L, p], 'blitz points (' + score + ' answers right)');
    };

    function ask() {
      w = next();
      locked = false;
      const opts = shuffle([w, ...shuffle(p.w.filter((x) => x !== w && x.de !== w.de)).slice(0, 2)]);
      document.getElementById('bq').innerHTML = `<div class="em">${KL.ui.picture(w)}</div><div class="en">${esc(w.en)}</div>`;
      document.getElementById('bo').innerHTML = KL.ui.optionsHtml(opts.map((o) => o.de));
      KL.ui.bindOptions(opts, (o) => o === w, (ok) => {
        if (locked) return;
        locked = true;
        if (ok) score++;
        store.recordWord(w.de, ok);
        document.getElementById('bs').textContent = KL.ui.ballEmoji() + ' ' + score;
        KL.ui.feedback(ok ? KL.ui.good('✓') : KL.ui.bad('It is <b>' + esc(w.de) + '</b>'));
        setTimeout(() => { if (document.getElementById('bq') && left > 0) ask(); }, ok ? 350 : 1000);
      });
    }

    KL.nav.mount().innerHTML = `${KL.ui.backButton(p.title)}
    ${KL.ui.scoreBar('⏱️ <span id="bt">' + seconds + '</span> s', '<span id="bs">🏀 0</span>')}
    <p class="sub">Pick the German word as fast as you can!</p>
    <div class="q" id="bq"></div><div id="bo"></div>
    <div class="fb" id="fb" role="status"></div>`;
    document.getElementById('b').onclick = () => { clearInterval(timer); KL.nav.go('packMenu', L, p); };
    timer = setInterval(() => {
      if (!document.getElementById('bt')) { clearInterval(timer); return; }
      left--;
      document.getElementById('bt').textContent = Math.max(left, 0);
      if (left <= 0) end();
    }, 1000);
    ask();
  };
})(window.KL);
