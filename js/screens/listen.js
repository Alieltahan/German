/* Hören: hear a German word or sentence, pick what it means. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;
  const say = (t) => KL.core.speech.say(t);

  KL.screens.listen = function (L, p) {
    const order = shuffle(p.w).slice(0, 6);
    const total = order.length;
    let idx = 0;
    let score = 0;

    function ask() {
      const w = order[idx];
      /* two wrong meanings, never the same English text as the right one */
      const wrong = shuffle((p.pool || p.w).filter((x) => x !== w && x.en !== w.en));
      const seen = new Set([w.en]);
      const others = wrong.filter((x) => (seen.has(x.en) ? false : seen.add(x.en))).slice(0, 2);
      const opts = shuffle([w, ...others]);
      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.backLabel || p.title)}
    ${KL.ui.scoreBar(`Hören ${idx + 1} / ${total}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q"><div class="ask">What does it mean? 👂</div>
      <button class="speak" id="sp" aria-label="Hear it again">🔊</button></div>
    ${KL.ui.optionsHtml(opts.map((o) => o.en))}
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => KL.nav.go(...(p.back || ['packMenu', L, p]));
      document.getElementById('sp').onclick = () => say(w.de);
      setTimeout(() => say(w.de), 300);
      KL.ui.bindOptions(opts, (o) => o === w, (ok) => {
        if (ok) score++;
        store.recordWord(w.de, ok);
        KL.ui.feedback(ok ? KL.ui.good('Richtig! 🎉 ' + esc(w.de)) : KL.ui.bad('It means <b>' + esc(w.en) + '</b> (' + esc(w.de) + ')'));
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < total) ask();
          else KL.nav.go('result', L, p, score, total, ['listen', L, p], 'answers right');
        }, ok ? 1700 : 2400);
      });
    }
    ask();
  };
})(window.KL);
