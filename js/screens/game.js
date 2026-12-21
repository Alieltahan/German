/* Quiz: every right answer sinks a shot. Randomly "see a picture" or "hear the word". */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const say = KL.core.speech.say;

  KL.screens.game = function (L, p) {
    const order = shuffle(p.w).slice(0, 6);
    const total = order.length;
    let idx = 0;
    let score = 0;

    function ask() {
      const w = order[idx];
      const hear = Math.random() < 0.5;
      const opts = shuffle([w, ...shuffle(p.w.filter((x) => x !== w)).slice(0, 2)]);
      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.review ? 'Parents' : p.title)}
    ${KL.ui.scoreBar(`Shot ${idx + 1} / ${total}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q">${hear
    ? '<div class="ask">Listen and choose! 👂</div><button class="speak" id="sp" aria-label="Hear the word">🔊</button>'
    : `<div class="em">${KL.ui.picture(w)}</div><div class="en">${esc(w.en)}</div><div class="ask">Which German?</div>`}</div>
    ${KL.ui.optionsHtml(opts.map((o) => o.de))}
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => (p.review ? KL.nav.go('parent') : KL.nav.go('packMenu', L, p));
      if (hear) {
        document.getElementById('sp').onclick = () => say(w.de);
        setTimeout(() => say(w.de), 300);
      }
      KL.ui.bindOptions(opts, (o) => o === w, (ok) => {
        if (ok) score++;
        KL.core.store.recordWord(w.de, ok);
        KL.ui.feedback(ok ? KL.ui.good('Korb! 🎉 Super!') : KL.ui.bad('Fast! It is <b>' + esc(w.de) + '</b>'));
        say(w.de);
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < total) ask();
          else KL.nav.go('result', L, p, score, total, ['game', L, p], 'shots scored');
        }, 1700);
      });
    }
    ask();
  };
})(window.KL);
